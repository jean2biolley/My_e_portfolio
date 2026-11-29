"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  Copy,
  EyeOff,
  HardDrive,
  Lock,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

// Direct Early-Bird Desktop App Installer URLs & Open-Source Repo:
const WINDOWS_DOWNLOAD_URL =
  "https://github.com/jean2biolley/le-pli-releases/releases/latest/download/Le-Pli-Setup.exe";
const MACOS_DOWNLOAD_URL =
  "https://github.com/jean2biolley/le-pli-releases/releases/latest/download/Le-Pli-mac.dmg";
const GITHUB_REPO_URL = "https://github.com/jean2biolley/le-pli";

const CLI_INSTALL_SNIPPET = `git clone https://github.com/jean2biolley/le-pli.git
cd le-pli && npm install && npm run setup`;

type PersonaKey = "archie" | "emma" | "arthur";
type ArchieAddress = "Sir" | "Ma'am" | "First Name";

const SCREENSHOTS = [
  {
    src: "https://github.com/user-attachments/assets/82a6432e-26c2-4207-ac03-01db541b9f91",
    caption: "07:00 — Weather & Daily Schedule",
    alt: "Le Pli 07:00 Morning Dispatch showing travel-aware weather and daily Google Calendar schedule",
  },
  {
    src: "https://github.com/user-attachments/assets/4a2c57f8-63cb-4568-9231-f0d25727de15",
    caption: "Birthdays & Style-Matched Triage",
    alt: "Le Pli birthdays reminder and style-matched unread message triage",
  },
  {
    src: "https://github.com/user-attachments/assets/d9923950-b47c-439f-b8df-a15e72091b88",
    caption: "Group Mentions & Smart Drafts",
    alt: "Le Pli group mentions and one-line smart reply drafts",
  },
];

export default function LePliProjectPage() {
  const [copied, setCopied] = useState(false);
  const [persona, setPersona] = useState<PersonaKey>("archie");
  const [archieAddress, setArchieAddress] = useState<ArchieAddress>("Sir");

  const resolvedHonorific =
    archieAddress === "First Name" ? "Jean" : archieAddress;

  const handleCopyCli = async () => {
    try {
      await navigator.clipboard.writeText(CLI_INSTALL_SNIPPET);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col font-sans">
      <Navbar />

      <main className="flex-grow pt-28 pb-16">
        {/* --- 1. HERO SECTION --- */}
        <section className="max-w-6xl mx-auto px-6 pt-6 pb-20 md:pt-12 md:pb-28">
          <div className="mb-10">
            <Link
              href="/#experience"
              className="inline-flex items-center gap-2 text-sm font-medium text-foreground/70 hover:text-accent transition-colors"
            >
              <ArrowLeft size={16} /> Back to Portfolio
            </Link>
          </div>

          <div className="max-w-4xl space-y-6">
            <p className="text-accent uppercase tracking-[0.2em] font-semibold text-xs md:text-sm">
              PRIVATE LOCAL-FIRST CHIEF OF STAFF
            </p>

            <h1 className="text-4xl sm:text-5xl md:text-6xl font-serif font-medium leading-[1.12] text-foreground">
              Le Pli — Your Daily Morning Dispatch
            </h1>

            <p className="text-foreground/75 leading-relaxed text-lg md:text-xl max-w-3xl">
              Named after the French expression for both a sealed private letter
              (&ldquo;un pli&rdquo;) and a daily habit (&ldquo;prendre le
              pli&rdquo;) — a tiny Mac &amp; Windows menu-bar app that texts
              your own &ldquo;Message Yourself&rdquo; chat on WhatsApp at 7:00
              AM and 6:00 PM with zero external servers and zero read receipts.
            </p>

            <div className="pt-4 flex flex-wrap items-center gap-4">
              <a
                href="#download"
                className="inline-flex items-center justify-center gap-2 px-7 py-4 bg-accent text-white font-medium hover:bg-accent-hover transition-all duration-300 shadow-sm hover:shadow-md rounded-sm"
              >
                Download Free Early-Bird App <ArrowRight size={18} />
              </a>
              <a
                href={GITHUB_REPO_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-7 py-4 bg-white border-2 border-border text-foreground font-medium hover:border-foreground transition-all duration-300 rounded-sm"
              >
                Open-Source CLI on GitHub <ArrowUpRight size={18} />
              </a>
            </div>
          </div>
        </section>

        {/* --- 2. LIVE PRODUCT PREVIEW (3 PHONE SCREENSHOTS) --- */}
        <section className="bg-muted/30 py-20 md:py-28 border-y border-border/60">
          <div className="max-w-6xl mx-auto px-6">
            <div className="mb-14">
              <p className="text-foreground/50 uppercase tracking-[0.2em] font-semibold text-xs mb-3">
                IN YOUR &ldquo;MESSAGE YOURSELF&rdquo; CHAT
              </p>
              <h2 className="text-3xl md:text-4xl font-serif font-medium text-foreground mb-4">
                Live Product Preview
              </h2>
              <div className="h-0.5 w-16 bg-accent opacity-50" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {SCREENSHOTS.map((shot) => (
                <figure
                  key={shot.caption}
                  className="group bg-white p-5 border border-foreground/10 hover:border-foreground/30 transition-all duration-500 shadow-sm hover:shadow-xl rounded-sm flex flex-col justify-between"
                >
                  <div className="relative w-full aspect-[9/18] overflow-hidden rounded-sm border border-border/70 bg-muted/50 flex items-center justify-center">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={shot.src}
                      alt={shot.alt}
                      loading="lazy"
                      className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.02]"
                    />
                  </div>
                  <figcaption className="mt-4 pt-3 border-t border-border/50 text-xs uppercase tracking-wider font-semibold text-foreground/70 text-center">
                    {shot.caption}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* --- 3. HOW IT WORKS (2-COLUMN EDITORIAL CARDS) --- */}
        <section className="py-24 md:py-32 bg-background border-b border-border/50">
          <div className="max-w-6xl mx-auto px-6">
            <div className="mb-16">
              <p className="text-accent uppercase tracking-[0.2em] font-semibold text-xs mb-3">
                DAILY CADENCE
              </p>
              <h2 className="text-3xl md:text-4xl font-serif font-medium text-foreground mb-4">
                How It Works
              </h2>
              <div className="h-0.5 w-16 bg-accent opacity-50" />
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              {/* Card 1: 07:00 AM Morning Briefing */}
              <div className="group bg-white p-8 md:p-10 border border-foreground/10 hover:border-foreground/30 transition-all duration-500 shadow-sm hover:shadow-xl rounded-sm flex flex-col justify-between relative overflow-hidden">
                <div className="absolute top-0 left-0 w-1 h-0 bg-accent transition-all duration-500 group-hover:h-full" />
                <div>
                  <h3 className="text-accent text-sm font-semibold tracking-wider uppercase mb-2">
                    07:00 AM
                  </h3>
                  <h4 className="text-2xl font-serif font-medium mb-6 text-foreground group-hover:translate-x-1 transition-transform">
                    Morning Briefing
                  </h4>
                  <ul className="space-y-4 text-foreground/75 text-base">
                    <li className="flex items-start">
                      <span className="mr-3 text-accent mt-1 opacity-70">❖</span>
                      <span>
                        Travel-aware weather &amp; outfit note (auto-detects
                        whichever city you wake up in)
                      </span>
                    </li>
                    <li className="flex items-start">
                      <span className="mr-3 text-accent mt-1 opacity-70">❖</span>
                      <span>
                        Today&apos;s Google Calendar schedule with times &amp;
                        locations
                      </span>
                    </li>
                    <li className="flex items-start">
                      <span className="mr-3 text-accent mt-1 opacity-70">❖</span>
                      <span>
                        Live market moves (
                        <code className="text-xs font-mono bg-muted px-1.5 py-0.5 rounded-sm text-foreground">
                          S&amp;P 500
                        </code>
                        ,{" "}
                        <code className="text-xs font-mono bg-muted px-1.5 py-0.5 rounded-sm text-foreground">
                          Nasdaq
                        </code>
                        ,{" "}
                        <code className="text-xs font-mono bg-muted px-1.5 py-0.5 rounded-sm text-foreground">
                          Euro Stoxx 50
                        </code>
                        ,{" "}
                        <code className="text-xs font-mono bg-muted px-1.5 py-0.5 rounded-sm text-foreground">
                          EUR/USD
                        </code>
                        ,{" "}
                        <code className="text-xs font-mono bg-muted px-1.5 py-0.5 rounded-sm text-foreground">
                          Gold
                        </code>
                        ,{" "}
                        <code className="text-xs font-mono bg-muted px-1.5 py-0.5 rounded-sm text-foreground">
                          BTC
                        </code>
                        ) + 3 macro/finance news bullets from FT, CNBC &amp;
                        MarketWatch
                      </span>
                    </li>
                    <li className="flex items-start">
                      <span className="mr-3 text-accent mt-1 opacity-70">❖</span>
                      <span>
                        Today&apos;s birthdays (Google Calendar +{" "}
                        <code className="text-xs font-mono bg-muted px-1.5 py-0.5 rounded-sm text-foreground">
                          .ics
                        </code>
                        ) with personalized wishes
                      </span>
                    </li>
                    <li className="flex items-start">
                      <span className="mr-3 text-accent mt-1 opacity-70">❖</span>
                      <span>
                        Unread chat &amp; <strong>voice-note audio</strong>{" "}
                        triage cross-checked against your next 7 days of
                        calendar availability, with 1-line reply drafts in your
                        own language &amp; texting style
                      </span>
                    </li>
                  </ul>
                </div>
              </div>

              {/* Card 2: 06:00 PM Evening Catch-Up */}
              <div className="group bg-white p-8 md:p-10 border border-foreground/10 hover:border-foreground/30 transition-all duration-500 shadow-sm hover:shadow-xl rounded-sm flex flex-col justify-between relative overflow-hidden">
                <div className="absolute top-0 right-0 w-0 h-1 bg-foreground transition-all duration-500 group-hover:w-full" />
                <div>
                  <h3 className="text-foreground/60 text-sm font-semibold tracking-wider uppercase mb-2">
                    06:00 PM
                  </h3>
                  <h4 className="text-2xl font-serif font-medium mb-6 text-foreground group-hover:translate-x-1 transition-transform">
                    Evening Catch-Up
                  </h4>
                  <ul className="space-y-4 text-foreground/75 text-base">
                    <li className="flex items-start">
                      <span className="mr-3 text-accent mt-1 opacity-70">❖</span>
                      <span>
                        Collects any quick notes, links, or voice memos you sent
                        to your own{" "}
                        <strong>&ldquo;Message Yourself&rdquo;</strong> chat
                        during the day into a clean reminder list
                      </span>
                    </li>
                    <li className="flex items-start">
                      <span className="mr-3 text-accent mt-1 opacity-70">❖</span>
                      <span>
                        Surfaces strictly new daytime messages that genuinely
                        require a reply (
                        <code className="text-xs font-mono bg-muted px-1.5 py-0.5 rounded-sm text-foreground">
                          HIGH
                        </code>{" "}
                        urgency)
                      </span>
                    </li>
                    <li className="flex items-start">
                      <span className="mr-3 text-accent mt-1 opacity-70">❖</span>
                      <span>
                        Stays completely silent if your evening list is empty
                      </span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* --- 4. PRIVACY & SAFETY GUARANTEES (3 CRISP PILLARS) --- */}
        <section className="py-24 md:py-32 bg-muted/30 border-b border-border/60">
          <div className="max-w-6xl mx-auto px-6">
            <div className="mb-16">
              <p className="text-accent uppercase tracking-[0.2em] font-semibold text-xs mb-3">
                ARCHITECTURE BY DESIGN
              </p>
              <h2 className="text-3xl md:text-4xl font-serif font-medium text-foreground mb-4">
                Privacy &amp; Safety Guarantees
              </h2>
              <div className="h-0.5 w-16 bg-accent opacity-50" />
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              <div className="bg-white p-8 border border-foreground/10 rounded-sm shadow-sm relative overflow-hidden">
                <div className="absolute top-0 left-0 w-1 h-full bg-accent" />
                <div className="w-10 h-10 rounded-sm bg-muted flex items-center justify-center text-accent mb-5 border border-border/70">
                  <HardDrive size={20} />
                </div>
                <h3 className="text-xl font-serif font-medium text-foreground mb-3">
                  100% Local-First
                </h3>
                <p className="text-foreground/75 text-sm leading-relaxed">
                  Your WhatsApp session, chat history, and voice notes stay on
                  your own machine — zero external servers.
                </p>
              </div>

              <div className="bg-white p-8 border border-foreground/10 rounded-sm shadow-sm relative overflow-hidden">
                <div className="absolute top-0 left-0 w-1 h-full bg-accent" />
                <div className="w-10 h-10 rounded-sm bg-muted flex items-center justify-center text-accent mb-5 border border-border/70">
                  <Lock size={20} />
                </div>
                <h3 className="text-xl font-serif font-medium text-foreground mb-3">
                  Self-Chat Only
                </h3>
                <p className="text-foreground/75 text-sm leading-relaxed">
                  Hard-coded to message exclusively your own WhatsApp JID; it
                  can never message another contact or group.
                </p>
              </div>

              <div className="bg-white p-8 border border-foreground/10 rounded-sm shadow-sm relative overflow-hidden">
                <div className="absolute top-0 left-0 w-1 h-full bg-accent" />
                <div className="w-10 h-10 rounded-sm bg-muted flex items-center justify-center text-accent mb-5 border border-border/70">
                  <EyeOff size={20} />
                </div>
                <h3 className="text-xl font-serif font-medium text-foreground mb-3">
                  Zero Read Receipts
                </h3>
                <p className="text-foreground/75 text-sm leading-relaxed">
                  Never sends blue ticks, never marks voice notes as played, and
                  never announces &ldquo;Online&rdquo; presence.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* --- 5. INTERACTIVE PERSONA SWITCHER ("CHOOSE WHO WRITES YOUR DISPATCH") --- */}
        <section className="py-24 md:py-32 bg-background border-b border-border/50">
          <div className="max-w-6xl mx-auto px-6">
            <div className="max-w-3xl mb-12">
              <p className="text-accent uppercase tracking-[0.2em] font-semibold text-xs mb-3">
                THREE DISTINCT PERSONALITIES
              </p>
              <h2 className="text-3xl md:text-4xl font-serif font-medium text-foreground mb-4">
                Meet Your Chief of Staff
              </h2>
              <div className="h-0.5 w-16 bg-accent opacity-50 mb-5" />
              <p className="text-foreground/70 leading-relaxed text-base">
                Personas shape the voice of your briefing only — suggested
                copy-paste replies to your contacts always stay strictly in your
                own real texting voice and language.
              </p>
            </div>

            {/* 3-Tab Persona Toggle */}
            <div className="flex flex-col gap-4 mb-8">
              <div
                className="inline-flex flex-wrap gap-2 bg-muted/50 p-1.5 border border-border rounded-sm self-start"
                role="tablist"
                aria-label="Select Chief of Staff Persona"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={persona === "archie"}
                  onClick={() => setPersona("archie")}
                  className={`px-5 py-3 text-sm font-medium rounded-sm transition-all duration-200 ${persona === "archie"
                      ? "bg-accent text-white shadow-sm"
                      : "bg-transparent text-foreground/75 hover:text-accent hover:bg-white/60"
                    }`}
                >
                  🎩 Archie · Formal Butler
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={persona === "emma"}
                  onClick={() => setPersona("emma")}
                  className={`px-5 py-3 text-sm font-medium rounded-sm transition-all duration-200 ${persona === "emma"
                      ? "bg-accent text-white shadow-sm"
                      : "bg-transparent text-foreground/75 hover:text-accent hover:bg-white/60"
                    }`}
                >
                  ⚡ Emma · Direct &amp; Motivational
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={persona === "arthur"}
                  onClick={() => setPersona("arthur")}
                  className={`px-5 py-3 text-sm font-medium rounded-sm transition-all duration-200 ${persona === "arthur"
                      ? "bg-accent text-white shadow-sm"
                      : "bg-transparent text-foreground/75 hover:text-accent hover:bg-white/60"
                    }`}
                >
                  📋 Arthur · Keep It Simple
                </button>
              </div>

              {/* Archie Honorific Sub-Toggle */}
              {persona === "archie" && (
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <span className="uppercase tracking-widest font-semibold text-foreground/50 mr-1">
                    Preferred form of address:
                  </span>
                  {(["Sir", "Ma'am", "First Name"] as ArchieAddress[]).map(
                    (opt) => (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => setArchieAddress(opt)}
                        className={`px-3.5 py-1.5 rounded-sm border font-medium transition-all duration-200 ${archieAddress === opt
                            ? "bg-foreground text-white border-foreground shadow-sm"
                            : "bg-white text-foreground/70 border-border hover:border-accent hover:text-accent"
                          }`}
                      >
                        {opt === "First Name" ? "First Name (Jean)" : opt}
                      </button>
                    )
                  )}
                </div>
              )}
            </div>

            {/* Realistic Self-Chat Message Bubble Preview */}
            <div className="max-w-3xl bg-[#EFEAE2] border border-foreground/15 rounded-sm shadow-md overflow-hidden">
              {/* Chat Top Bar */}
              <div className="bg-[#F7F5F3] border-b border-black/10 px-5 py-3.5 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-accent text-white font-serif font-bold text-xs flex items-center justify-center">
                    JdB
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-foreground leading-tight">
                      Message Yourself (You)
                    </p>
                    <p className="text-[11px] text-foreground/55">
                      Local-only self-chat · Zero cloud relay
                    </p>
                  </div>
                </div>
                <span className="text-[11px] font-mono uppercase tracking-wider px-2.5 py-1 bg-white border border-border rounded-sm text-accent font-semibold">
                  {persona === "archie"
                    ? `Archie · ${resolvedHonorific}`
                    : persona === "emma"
                      ? "Emma"
                      : "Arthur"}
                </span>
              </div>

              {/* Message Area */}
              <div className="p-5 sm:p-8">
                <div className="bg-[#D9FDD3] text-[#111B21] rounded-lg rounded-tr-none p-5 sm:p-6 shadow-sm border border-black/5 space-y-3 text-[14.5px] sm:text-[15px] leading-relaxed">
                  {persona === "archie" && (
                    <>
                      <div>
                        <p className="font-bold tracking-wide">
                          🎩 LE PLI · ARCHIE
                        </p>
                        <p className="italic text-[#111B21]/70 text-sm">
                          Monday 30 November
                        </p>
                      </div>
                      <p>
                        Good morning, {resolvedHonorific}. Three commitments
                        before noon, beginning with your 09:30 call — I have
                        taken the liberty of arranging your morning dispatch.
                      </p>
                      <p className="text-[#111B21]/35 font-mono text-xs select-none">
                        ━━━━━━━━━━━━━━━
                      </p>
                      <p>
                        🌤️ <strong>Weather &amp; Note (Lisbon):</strong> A mild
                        17°C with morning mist clearing by 10:00; you may safely
                        leave the umbrella in the stand, {resolvedHonorific}.
                      </p>
                      <p>
                        📈 <strong>Markets &amp; Finance:</strong>{" "}
                        <strong>S&amp;P 500</strong> 7,183 (+0.62%) ·{" "}
                        <strong>Euro Stoxx 50</strong> 6,059 (+0.74%) ·{" "}
                        <strong>Gold</strong> 3,691 (+1.10%)
                      </p>
                      <p>
                        🔴 <strong>Needs Reply Today:</strong> •{" "}
                        <strong>Sebastiano</strong> —{" "}
                        <em className="text-[#111B21]/85">
                          Sebastiano kindly proposed dinner at 19:00; however,
                          you are detained in Intrapreneurship until 20:00.
                        </em>
                      </p>
                      <p className="bg-white/70 border-l-2 border-accent px-3 py-2 rounded-sm text-sm">
                        💬 Trop chaud ! J&apos;ai cours jusqu&apos;à 20h, ça te
                        va juste après ?
                      </p>
                      <p className="text-[#111B21]/35 font-mono text-xs select-none">
                        ━━━━━━━━━━━━━━━
                      </p>
                      <p className="italic text-[#111B21]/80">
                        Do have a most productive day, {resolvedHonorific}. —
                        Archie 🎩
                      </p>
                    </>
                  )}

                  {persona === "emma" && (
                    <>
                      <div>
                        <p className="font-bold tracking-wide">
                          ⚡ LE PLI · EMMA
                        </p>
                        <p className="italic text-[#111B21]/70 text-sm">
                          Monday 30 November
                        </p>
                      </div>
                      <p>
                        Bonjour. Clear 90-minute block before your 09:30 call —
                        tackle your hardest priority before opening your inbox.
                      </p>
                      <p className="text-[#111B21]/35 font-mono text-xs select-none">
                        ━━━━━━━━━━━━━━━
                      </p>
                      <p>
                        🌤️ <strong>Weather &amp; Note (Lisbon):</strong> Crisp
                        17°C and sunny by mid-morning — light jacket, zero rain
                        risk.
                      </p>
                      <p>
                        📈 <strong>Markets &amp; Finance:</strong>{" "}
                        <strong>S&amp;P 500</strong> 7,183 (+0.62%) ·{" "}
                        <strong>Euro Stoxx 50</strong> 6,059 (+0.74%) ·{" "}
                        <strong>Gold</strong> 3,691 (+1.10%)
                      </p>
                      <p>
                        🔴 <strong>Needs Reply Today:</strong> •{" "}
                        <strong>Sebastiano</strong> —{" "}
                        <em className="text-[#111B21]/85">
                          Dinner invite for 19:00 conflicts with
                          Intrapreneurship (ends 20:00); push to 20:15.
                        </em>
                      </p>
                      <p className="bg-white/70 border-l-2 border-accent px-3 py-2 rounded-sm text-sm">
                        💬 Trop chaud ! J&apos;ai cours jusqu&apos;à 20h, ça te
                        va juste après ?
                      </p>
                      <p className="text-[#111B21]/35 font-mono text-xs select-none">
                        ━━━━━━━━━━━━━━━
                      </p>
                      <p className="italic text-[#111B21]/80">
                        Protect your morning focus block and win the day. Allez.
                        ⚡
                      </p>
                    </>
                  )}

                  {persona === "arthur" && (
                    <>
                      <div>
                        <p className="font-bold tracking-wide">
                          ☀️ LE PLI — MORNING DISPATCH · ARTHUR
                        </p>
                        <p className="italic text-[#111B21]/70 text-sm">
                          Monday 30 November
                        </p>
                      </div>
                      <p className="text-[#111B21]/35 font-mono text-xs select-none">
                        ━━━━━━━━━━━━━━━
                      </p>
                      <p>
                        🌤️ <strong>Weather &amp; Note (Lisbon):</strong> Partly
                        cloudy, 11–17°C, 5% precip.
                      </p>
                      <p>
                        📈 <strong>Markets &amp; Finance:</strong>{" "}
                        <strong>S&amp;P 500</strong> 7,183 (+0.62%) ·{" "}
                        <strong>Euro Stoxx 50</strong> 6,059 (+0.74%) ·{" "}
                        <strong>Gold</strong> 3,691 (+1.10%)
                      </p>
                      <p>
                        🔴 <strong>Needs Reply Today:</strong> •{" "}
                        <strong>Sebastiano</strong> —{" "}
                        <em className="text-[#111B21]/85">
                          Proposed dinner at 19:00; calendar conflict until
                          20:00.
                        </em>
                      </p>
                      <p className="bg-white/70 border-l-2 border-accent px-3 py-2 rounded-sm text-sm">
                        💬 Trop chaud ! J&apos;ai cours jusqu&apos;à 20h, ça te
                        va juste après ?
                      </p>
                    </>
                  )}

                  <div className="pt-1 text-right text-[11px] text-[#111B21]/50 font-mono">
                    07:00
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* --- 6. GET LE PLI — TWO EDITIONS (#download) --- */}
        <section
          id="download"
          className="scroll-mt-24 py-24 md:py-32 bg-muted/20"
        >
          <div className="max-w-6xl mx-auto px-6">
            <div className="mb-16">
              <p className="text-accent uppercase tracking-[0.2em] font-semibold text-xs mb-3">
                CHOOSE YOUR EDITION
              </p>
              <h2 className="text-3xl md:text-4xl font-serif font-medium text-foreground mb-4">
                Get Le Pli
              </h2>
              <div className="h-0.5 w-16 bg-accent opacity-50" />
            </div>

            <div className="grid md:grid-cols-2 gap-8 items-stretch">
              {/* Left Card — Open Source Developer CLI */}
              <div className="bg-white p-8 md:p-10 border border-foreground/10 hover:border-foreground/30 transition-all duration-500 shadow-sm hover:shadow-xl rounded-sm flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-3 flex-wrap mb-2">
                    <span className="text-foreground/60 text-xs font-semibold tracking-widest uppercase">
                      OPEN SOURCE
                    </span>
                    <span className="text-xs font-mono px-3 py-1 bg-muted border border-border rounded-sm text-foreground/75">
                      Free · MIT License
                    </span>
                  </div>

                  <h3 className="text-2xl font-serif font-medium text-foreground mb-6">
                    Developer CLI
                  </h3>

                  <ul className="space-y-4 text-foreground/75 text-base mb-8">
                    <li className="flex items-start">
                      <span className="mr-3 text-accent mt-1 opacity-70">❖</span>
                      <span>Best for technical users with Node.js 20+</span>
                    </li>
                    <li className="flex items-start">
                      <span className="mr-3 text-accent mt-1 opacity-70">❖</span>
                      <span>
                        Interactive 2-minute terminal setup (
                        <code className="text-xs font-mono bg-muted px-1.5 py-0.5 rounded-sm text-foreground">
                          npm run setup
                        </code>
                        ) for Windows, macOS &amp; Linux
                      </span>
                    </li>
                  </ul>

                  {/* Copyable Terminal Block */}
                  <div className="bg-foreground text-white rounded-sm p-4 mb-8 border border-foreground relative">
                    <div className="flex items-center justify-between pb-2.5 mb-2.5 border-b border-white/10">
                      <span className="text-[11px] font-mono uppercase tracking-widest text-white/50">
                        Terminal
                      </span>
                      <button
                        type="button"
                        onClick={handleCopyCli}
                        className="inline-flex items-center gap-1.5 text-xs font-mono text-white/75 hover:text-white transition-colors"
                        aria-label="Copy CLI setup commands"
                      >
                        {copied ? (
                          <>
                            <Check size={14} className="text-emerald-400" />
                            Copied
                          </>
                        ) : (
                          <>
                            <Copy size={14} />
                            Copy
                          </>
                        )}
                      </button>
                    </div>
                    <pre className="text-xs sm:text-sm font-mono text-white/90 overflow-x-auto leading-relaxed">
                      <code>{CLI_INSTALL_SNIPPET}</code>
                    </pre>
                  </div>
                </div>

                <div>
                  <a
                    href={GITHUB_REPO_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-4 px-6 bg-transparent border-2 border-foreground/20 text-foreground font-medium hover:border-foreground transition-all duration-300 rounded-sm inline-flex justify-center items-center gap-2"
                  >
                    View Source on GitHub <ArrowUpRight size={18} />
                  </a>
                </div>
              </div>

              {/* Right Card — Plug & Play Le Pli Desktop App (Featured Early-Bird Card) */}
              <div className="bg-white p-8 md:p-10 border-2 border-accent/60 hover:border-accent transition-all duration-500 shadow-md hover:shadow-xl rounded-sm flex flex-col justify-between relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-1 bg-accent" />
                <div>
                  <div className="flex items-center justify-between gap-3 flex-wrap mb-2">
                    <span className="text-accent text-xs font-semibold tracking-widest uppercase">
                      PLUG &amp; PLAY
                    </span>
                    <span className="text-xs font-mono px-3 py-1 bg-accent/10 border border-accent/30 rounded-sm text-accent font-semibold">
                      Free — Early Birds
                    </span>
                  </div>

                  <h3 className="text-2xl font-serif font-medium text-foreground mb-4">
                    Le Pli Desktop App
                  </h3>

                  <p className="text-foreground/75 text-base leading-relaxed mb-6">
                    Custom app for easy installation; On windows, after launching, you will get a warning "Microsoft Defender SmartScreen protected your PC"; just click on "More Info", then "Run anyway". I didn't pay the 20 euros to avoid this.
                  </p>

                  <ul className="space-y-3.5 text-foreground/75 text-sm mb-8">
                    <li className="flex items-start">
                      <span className="mr-3 text-accent mt-0.5 opacity-70">
                        ❖
                      </span>
                      <span>
                        1-click{" "}
                        <span className="font-bold">QR code pairing</span>—no manual API keys in code.
                      </span>
                    </li>
                    <li className="flex items-start">
                      <span className="mr-3 text-accent mt-0.5 opacity-70">
                        ❖
                      </span>
                      <span>
                        No external servers; WhatsApp Business API backend runs
                        locally on your machine.
                      </span>
                    </li>
                    <li className="flex items-start">
                      <span className="mr-3 text-accent mt-0.5 opacity-70">
                        ❖
                      </span>
                      <span>
                        5 interface languages (EN/FR/ES/PT/DE); all Persona
                        tone-engines included.
                      </span>
                    </li>
                    <li className="flex items-start">
                      <span className="mr-3 text-accent mt-0.5 opacity-70">
                        ❖
                      </span>
                      <span>
                        Privacy-first: No read receipts, no message
                        replication, no cloud storage of your conversations.
                      </span>
                    </li>
                  </ul>

                  <div className="flex gap-3">
                    <a
                      href={WINDOWS_DOWNLOAD_URL}
                      className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-accent text-white font-semibold hover:bg-accent-hover transition-all duration-300 rounded-sm flex-1"
                    >
                      <Download size={18} /> Windows (64-bit)
                    </a>
                    <a
                      href={MACOS_DOWNLOAD_URL}
                      className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-white border-2 border-foreground/20 text-foreground font-semibold hover:border-foreground transition-all duration-300 rounded-sm flex-1"
                    >
                      <Download size={18} /> macOS
                    </a>
                  </div>
                </div>

                <div className="mt-10 pt-8 border-t border-border/50">
                  <p className="text-xs text-foreground/50 font-mono uppercase tracking-wider">
                    Technical Requirements
                  </p>
                  <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs text-foreground/75">
                    <div>
                      <span className="block text-foreground/50 text-[10px] uppercase tracking-wider mb-1">
                        Hardware
                      </span>
                      Intel / AMD x64 or ARM64
                    </div>
                    <div>
                      <span className="block text-foreground/50 text-[10px] uppercase tracking-wider mb-1">
                        Software
                      </span>
                      <span className="inline-flex items-center gap-1">
                        Windows 10+ or macOS 11+
                        <Lock size={10} />
                      </span>
                    </div>
                    <div>
                      <span className="block text-foreground/50 text-[10px] uppercase tracking-wider mb-1">
                        Prerequisites
                      </span>
                      <span className="inline-flex items-center gap-1">
                        WhatsApp Desktop App
                        <Lock size={10} />
                      </span>
                    </div>
                    <div>
                      <span className="block text-foreground/50 text-[10px] uppercase tracking-wider mb-1">
                        License
                      </span>
                      Open-source MIT License
                    </div>
                  </div>
                </div>
              </div>
            </p>

            <ul className="space-y-3.5 text-foreground/75 text-sm mb-8">
              <li className="flex items-start">
                <span className="mr-3 text-accent mt-0.5 opacity-70">
                  ❖
                </span>
                <span>
                  1-click{" "}
                  <code className="text-xs font-mono bg-muted px-1.5 py-0.5 rounded-sm text-foreground">
                    .exe
                  </code>{" "}
                  (Windows) &amp;{" "}
                  <code className="text-xs font-mono bg-muted px-1.5 py-0.5 rounded-sm text-foreground">
                    .dmg
                  </code>{" "}
                  (macOS) installer — no terminal or Node.js required
                </span>
              </li>
              <li className="flex items-start">
                <span className="mr-3 text-accent mt-0.5 opacity-70">
                  ❖
                </span>
                <span>
                  Visual dashboard for Calendar, Markets watchlist,
                  personas, and briefing hours
                </span>
              </li>
              <li className="flex items-start">
                <span className="mr-3 text-accent mt-0.5 opacity-70">
                  ❖
                </span>
                <span>
                  Built-in live WhatsApp QR scanner &amp; silent menu-bar
                  / system-tray runner
                </span>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <a
              href={WINDOWS_DOWNLOAD_URL}
              className="w-full py-4 px-6 bg-accent text-white font-medium hover:bg-accent-hover transition-all duration-300 rounded-sm inline-flex justify-center items-center gap-2 shadow-sm hover:shadow-md"
            >
              Download for Windows (.exe) <ArrowRight size={18} />
            </a>
            <a
              href={MACOS_DOWNLOAD_URL}
              className="w-full py-4 px-6 bg-foreground text-white font-medium hover:bg-foreground/85 transition-all duration-300 rounded-sm inline-flex justify-center items-center gap-2 shadow-sm"
            >
              Download for macOS (.dmg) <ArrowRight size={18} />
            </a>
            <p className="pt-2 text-xs text-foreground/55 leading-relaxed">
              macOS tip: on first launch, Right-click{" "}
              <code className="font-mono text-[11px] bg-muted px-1 py-0.5 rounded-sm text-foreground/80">
                Le Pli.app
              </code>{" "}
              → Open. Requires a free Google AI Studio Gemini key (guided
              inside the app).
            </p>
          </div>
        </div>
    </div>

            {/* Trademark Disclaimer */ }
  <p className="mt-16 pt-8 border-t border-border/60 text-center text-xs text-foreground/45 leading-relaxed">
    Le Pli is an independent project and is not affiliated with,
    endorsed by, or sponsored by WhatsApp LLC or Meta Platforms, Inc.
  </p>
          </div >
        </section >
      </main >

    <Footer />
    </div >
  );
}
