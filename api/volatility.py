from http.server import BaseHTTPRequestHandler
from urllib.parse import urlparse, parse_qs
from datetime import datetime, timezone
import json
import math
import numpy as np
import pandas as pd
import yfinance as yf


def norm_cdf(x: float) -> float:
    """Standard normal cumulative distribution function using math.erf."""
    return (1.0 + math.erf(x / math.sqrt(2.0))) / 2.0


def calculate_bs_vega(S: float, K: np.ndarray, T: float, sigma: np.ndarray, r: float = 0.045) -> np.ndarray:
    """
    Calculate Black-Scholes Vega (dollar change per 1% change in Implied Volatility).
    Vega = (S * N'(d1) * sqrt(T)) / 100
    where d1 = (ln(S / K) + (r + 0.5 * sigma^2) * T) / (sigma * sqrt(T))
    """
    T_safe = max(float(T), 1e-6)
    sigma_safe = np.maximum(sigma, 1e-6)
    sqrt_T = np.sqrt(T_safe)
    d1 = (np.log(S / K) + (r + 0.5 * sigma_safe ** 2) * T_safe) / (sigma_safe * sqrt_T)
    n_prime_d1 = (1.0 / np.sqrt(2.0 * np.pi)) * np.exp(-0.5 * d1 ** 2)
    vega = (S * n_prime_d1 * sqrt_T) / 100.0
    return vega


def calculate_bs_greeks(
    S: float, K: float, T: float, sigma: float, option_type: str = "call", r: float = 0.045
) -> dict:
    """
    Calculate Black-Scholes Greeks (Delta, Gamma, Theta, Vega) for a single option.
    """
    T_safe = max(float(T), 1e-6)
    sigma_safe = max(float(sigma), 1e-6)
    sqrt_T = math.sqrt(T_safe)

    d1 = (math.log(S / K) + (r + 0.5 * sigma_safe ** 2) * T_safe) / (sigma_safe * sqrt_T)
    d2 = d1 - sigma_safe * sqrt_T

    n_prime_d1 = (1.0 / math.sqrt(2.0 * math.pi)) * math.exp(-0.5 * d1 ** 2)

    gamma = n_prime_d1 / (S * sigma_safe * sqrt_T)
    vega = (S * n_prime_d1 * sqrt_T) / 100.0

    if option_type == "put":
        delta = norm_cdf(d1) - 1.0
        theta = (
            -(S * sigma_safe * n_prime_d1) / (2.0 * sqrt_T)
            + r * K * math.exp(-r * T_safe) * norm_cdf(-d2)
        ) / 365.0
    else:
        delta = norm_cdf(d1)
        theta = (
            -(S * sigma_safe * n_prime_d1) / (2.0 * sqrt_T)
            - r * K * math.exp(-r * T_safe) * norm_cdf(d2)
        ) / 365.0

    return {
        "delta": round(float(delta), 6),
        "gamma": round(float(gamma), 6),
        "theta": round(float(theta), 6),
        "vega": round(float(vega), 6),
    }


def bs_option_price(S: float, K: float, T: float, sigma: float, option_type: str = "call", r: float = 0.045) -> float:
    """Black-Scholes option price for a call or put."""
    T_safe = max(float(T), 1e-6)
    sigma_safe = max(float(sigma), 1e-6)
    sqrt_T = math.sqrt(T_safe)
    d1 = (math.log(S / K) + (r + 0.5 * sigma_safe ** 2) * T_safe) / (sigma_safe * sqrt_T)
    d2 = d1 - sigma_safe * sqrt_T
    if option_type == "put":
        return K * math.exp(-r * T_safe) * norm_cdf(-d2) - S * norm_cdf(-d1)
    return S * norm_cdf(d1) - K * math.exp(-r * T_safe) * norm_cdf(d2)


def implied_vol_from_price(
    target_price: float, S: float, K: float, T: float, option_type: str = "call", r: float = 0.045
) -> float:
    """Invert Black-Scholes via bisection to recover IV from lastPrice when markets are closed."""
    if target_price <= 0 or T <= 0 or S <= 0 or K <= 0:
        return float("nan")
    disc_K = K * math.exp(-r * T)
    intrinsic = max(0.0, S - disc_K) if option_type == "call" else max(0.0, disc_K - S)
    if target_price <= intrinsic + 0.01:
        return float("nan")
    lo, hi = 0.01, 2.0
    if bs_option_price(S, K, T, lo, option_type, r) > target_price:
        return float("nan")
    if bs_option_price(S, K, T, hi, option_type, r) < target_price:
        return float("nan")
    for _ in range(36):
        mid = 0.5 * (lo + hi)
        if bs_option_price(S, K, T, mid, option_type, r) > target_price:
            hi = mid
        else:
            lo = mid
    return 0.5 * (lo + hi)


def build_volatility_payload(ticker_symbol: str, option_type: str = "call") -> dict:
    ticker_clean = ticker_symbol.strip().upper()
    if not ticker_clean:
        raise ValueError("Ticker parameter is required.")

    opt_type_clean = option_type.strip().lower() if option_type else "call"
    if opt_type_clean not in ("call", "put"):
        opt_type_clean = "call"

    stock = yf.Ticker(ticker_clean)

    # 1. Fetch 1 year of daily historical data
    hist = stock.history(period="1y", interval="1d")
    if hist is None or hist.empty or "Close" not in hist.columns:
        raise ValueError(f"No historical price data found for ticker '{ticker_clean}'.")

    close_prices = hist["Close"].dropna()
    if len(close_prices) < 2:
        raise ValueError(f"Insufficient historical data for ticker '{ticker_clean}'.")

    last_price = float(close_prices.iloc[-1])

    # Daily log returns
    log_returns = np.log(close_prices / close_prices.shift(1)).dropna()
    historical_vol = float(log_returns.std(ddof=1) * np.sqrt(252))
    expected_return = float(log_returns.mean() * 252)

    # 2. Fetch option chains for the next 5-10 expirations
    expirations = getattr(stock, "options", None)
    if not expirations:
        raise ValueError(f"No listed options chains available for '{ticker_clean}'.")

    selected_expirations = list(expirations[:14])
    now_utc = datetime.now(timezone.utc)

    curves = []
    all_filtered_strikes = []
    smile_data = {}
    atm_greeks = None

    for exp_str in selected_expirations:
        if len(curves) >= 10:
            break
        try:
            exp_dt = datetime.strptime(exp_str, "%Y-%m-%d").replace(
                hour=21, minute=0, second=0, tzinfo=timezone.utc
            )
            time_to_maturity = (exp_dt - now_utc).total_seconds() / (365.25 * 86400.0)
            # Skip ultra-short (< 5 days) expirations where 0DTE illiquidity distorts the surface
            if time_to_maturity < (5.0 / 365.25):
                continue

            opt = stock.option_chain(exp_str)
            options_df = opt.puts if opt_type_clean == "put" else opt.calls
            if options_df is None or options_df.empty:
                continue

            cols = ["strike", "impliedVolatility"]
            for extra_col in ("lastPrice", "bid", "ask"):
                if extra_col in options_df.columns:
                    cols.append(extra_col)
            df = options_df[cols].dropna(subset=["strike", "impliedVolatility"]).copy()

            # Filter out strikes too far from the spot price (+/- 20% around spot)
            df = df[(df["strike"] >= last_price * 0.80) & (df["strike"] <= last_price * 1.20)]

            # When US options markets are closed, Yahoo Finance zeroes out bid/ask and
            # replaces impliedVolatility with off-hours placeholders (0.00001, 0.0625, 0.125, 0.25, 0.5).
            # Recover true empirical IV from the last traded option price (lastPrice).
            if "lastPrice" in df.columns and "bid" in df.columns and "ask" in df.columns:
                recovered_ivs = []
                for _, row in df.iterrows():
                    bid_val = float(row["bid"]) if pd.notna(row["bid"]) else 0.0
                    ask_val = float(row["ask"]) if pd.notna(row["ask"]) else 0.0
                    last_opt_price = float(row["lastPrice"]) if pd.notna(row["lastPrice"]) else 0.0
                    yf_iv = float(row["impliedVolatility"])
                    if (bid_val <= 0.0 and ask_val <= 0.0) or yf_iv < 0.05:
                        if last_opt_price < 0.05:
                            recovered_ivs.append(float("nan"))
                        else:
                            calc_iv = implied_vol_from_price(
                                last_opt_price,
                                last_price,
                                float(row["strike"]),
                                time_to_maturity,
                                opt_type_clean,
                                r=0.045,
                            )
                            recovered_ivs.append(calc_iv)
                    else:
                        recovered_ivs.append(yf_iv)
                df["impliedVolatility"] = recovered_ivs
                df = df.dropna(subset=["impliedVolatility"])

            # Filter out penny/illiquid options (IV < 5% or > 120%)
            df = df[(df["impliedVolatility"] >= 0.05) & (df["impliedVolatility"] <= 1.20)]

            if len(df) < 3:
                continue

            df = df.groupby("strike", as_index=False)["impliedVolatility"].mean().sort_values("strike")
            strikes = df["strike"].to_numpy(dtype=float)
            ivs = df["impliedVolatility"].to_numpy(dtype=float)

            # Identify the ATM option for the nearest available expiration date
            if atm_greeks is None:
                atm_idx = int(np.argmin(np.abs(strikes - last_price)))
                atm_strike = float(strikes[atm_idx])
                atm_iv = float(ivs[atm_idx])
                greeks = calculate_bs_greeks(
                    S=last_price,
                    K=atm_strike,
                    T=time_to_maturity,
                    sigma=atm_iv,
                    option_type=opt_type_clean,
                    r=0.045,
                )
                atm_greeks = {
                    "strike": round(atm_strike, 2),
                    "expiration": exp_str,
                    "delta": greeks["delta"],
                    "gamma": greeks["gamma"],
                    "theta": greeks["theta"],
                    "vega": greeks["vega"],
                }

            curves.append((float(round(time_to_maturity, 4)), strikes, ivs))
            all_filtered_strikes.extend(strikes.tolist())
            smile_data[exp_str] = {
                "strikes": [round(float(s), 2) for s in strikes],
                "impliedVolatilities": [round(float(iv), 6) for iv in ivs],
            }
        except Exception:
            continue

    if len(curves) < 2 or len(all_filtered_strikes) < 3:
        raise ValueError(
            f"Insufficient clean option chain data for '{ticker_clean}' after filtering."
        )

    # Construct a regular 2D grid for Plotly's 3D Surface Plot:
    # x: 1D array of Strike prices
    # y: 1D array of Maturities (Years)
    # z: 2D array (len(y) x len(x)) of Implied Volatilities
    min_strike = float(np.percentile(all_filtered_strikes, 15))
    max_strike = float(np.percentile(all_filtered_strikes, 85))
    if max_strike <= min_strike:
        min_strike = float(min(all_filtered_strikes))
        max_strike = float(max(all_filtered_strikes))

    num_strikes = 40
    x_grid = np.linspace(min_strike, max_strike, num_strikes)
    y_grid = []
    z_grid = []
    z_vega_grid = []

    for maturity, strikes, ivs in curves:
        interpolated_iv = np.interp(x_grid, strikes, ivs)
        vega_row = calculate_bs_vega(last_price, x_grid, maturity, interpolated_iv, r=0.045)
        y_grid.append(maturity)
        z_grid.append([round(float(val), 6) for val in interpolated_iv])
        z_vega_grid.append([round(float(val), 6) for val in vega_row])

    x_list = [round(float(val), 2) for val in x_grid]

    surface_data = {
        "x": x_list,
        "y": y_grid,
        "z": z_grid,
        "z_vega": z_vega_grid,
    }

    return {
        "ticker": ticker_clean,
        "optionType": opt_type_clean,
        "lastPrice": round(last_price, 2),
        "historicalVol": round(historical_vol, 6),
        "expectedReturn": round(expected_return, 6),
        "surface": surface_data,
        "smileData": smile_data,
        "atmGreeks": atm_greeks,
        "x": x_list,
        "y": y_grid,
        "z": z_grid,
        "z_vega": z_vega_grid,
    }


class handler(BaseHTTPRequestHandler):
    def do_GET(self):
        parsed_url = urlparse(self.path)
        query_params = parse_qs(parsed_url.query)
        ticker = query_params.get("ticker", [""])[0]
        option_type = query_params.get("optionType", ["call"])[0]

        if not ticker or not ticker.strip():
            self._send_json(400, {"error": "Missing required 'ticker' query parameter."})
            return

        try:
            payload = build_volatility_payload(ticker, option_type)
            self._send_json(200, payload)
        except ValueError as ve:
            self._send_json(400, {"error": str(ve)})
        except Exception as exc:
            self._send_json(
                500,
                {"error": f"Failed to fetch volatility data for '{ticker.upper()}': {str(exc)}"},
            )

    def _send_json(self, status_code: int, data: dict):
        body = json.dumps(data).encode("utf-8")
        self.send_response(status_code)
        self.send_header("Content-Type", "application/json")
        self.send_header("Access-Control-Allow-Origin", "*")
        self.send_header("Cache-Control", "s-maxage=300, stale-while-revalidate=600")
        self.end_headers()
        self.wfile.write(body)

