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

// Configure your Polar, Lemon Squeezy, or direct installer checkout URL here:
const DESKTOP_DOWNLOAD_URL: string = "#";

const CLI_INSTALL_SNIPPET = `git clone https://github.com/jean2biolley/whatsappi.git
cd whatsappi && npm install && npm run setup`;

const SCREENSHOTS = [
  {
    src: "https://github.com/user-attachments/assets/82a6432e-26c2-4207-ac03-01db541b9f91",
    caption: "07:00 — Weather & Daily Schedule",
    alt: "WhatsAppi 07:00 Morning Briefing showing travel-aware weather and daily Google Calendar schedule",
  },
  {
    src: "https://github.com/user-attachments/assets/4a2c57f8-63cb-4568-9231-f0d25727de15",
    caption: "Birthdays & Style-Matched Triage",
    alt: "WhatsAppi birthdays reminder and style-matched unread message triage",
  },
  {
    src: "https://github.com/user-attachments/assets/d9923950-b47c-439f-b8df-a15e72091b88",
    caption: "Group Mentions & Smart Drafts",
    alt: "WhatsAppi group mentions and one-line smart reply drafts",
  },
];

export default function WhatsAppProjectPage() {
  const [copied, setCopied] = useState(false);

  const hasDesktopDownload =
    Boolean(DESKTOP_DOWNLOAD_URL) && DESKTOP_DOWNLOAD_URL.trim() !== "#";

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

      <main className="flex-grow pt-28 pb-20">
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
              LOCAL-FIRST WHATSAPP AI ASSISTANT
            </p>

            <h1 className="text-4xl sm:text-5xl md:text-6xl font-serif font-medium leading-[1.12] text-foreground">
              WhatsAppi — Morning Briefing &amp; Evening Catch-Up
            </h1>

            <p className="text-foreground/75 leading-relaxed text-lg md:text-xl max-w-3xl">
              A private, zero-cloud assistant that runs locally on your computer
              twice a day and messages strictly your own &ldquo;Message
              Yourself&rdquo; chat on WhatsApp — combining live macro/market
              moves, travel-aware weather, Google Calendar conflict checks, and
              multimodal voice-note triage.
            </p>

            <div className="pt-4 flex flex-wrap items-center gap-4">
              <a
                href="#download"
                className="inline-flex items-center justify-center gap-2 px-7 py-4 bg-accent text-white font-medium hover:bg-accent-hover transition-all duration-300 shadow-sm hover:shadow-md rounded-sm"
              >
                Download Desktop App <ArrowRight size={18} />
              </a>
              <a
                href="https://github.com/jean2biolley/whatsappi"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-7 py-4 bg-white border-2 border-border text-foreground font-medium hover:border-foreground transition-all duration-300 rounded-sm"
              >
                Free CLI on GitHub <ArrowUpRight size={18} />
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
                        to your own <strong>&ldquo;Message Yourself&rdquo;</strong>{" "}
                        chat during the day into a clean reminder list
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

        {/* --- 5. GET WHATSAPPI — TWO EDITIONS (#download) --- */}
        <section id="download" className="scroll-mt-24 py-24 md:py-32 bg-background">
          <div className="max-w-6xl mx-auto px-6">
            <div className="mb-16">
              <p className="text-accent uppercase tracking-[0.2em] font-semibold text-xs mb-3">
                CHOOSE YOUR SETUP
              </p>
              <h2 className="text-3xl md:text-4xl font-serif font-medium text-foreground mb-4">
                Get WhatsAppi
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
                    href="https://github.com/jean2biolley/whatsappi"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-4 px-6 bg-transparent border-2 border-foreground/20 text-foreground font-medium hover:border-foreground transition-all duration-300 rounded-sm inline-flex justify-center items-center gap-2"
                  >
                    View Source on GitHub <ArrowUpRight size={18} />
                  </a>
                </div>
              </div>

              {/* Right Card — Plug & Play Mac & Windows App (Subtly Highlighted) */}
              <div className="bg-white p-8 md:p-10 border-2 border-accent/60 hover:border-accent transition-all duration-500 shadow-md hover:shadow-xl rounded-sm flex flex-col justify-between relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-1 bg-accent" />
                <div>
                  <div className="flex items-center justify-between gap-3 flex-wrap mb-2">
                    <span className="text-accent text-xs font-semibold tracking-widest uppercase">
                      PLUG &amp; PLAY
                    </span>
                    <span className="text-xs font-mono px-3 py-1 bg-accent/10 border border-accent/30 rounded-sm text-accent font-semibold">
                      Paid Edition
                    </span>
                  </div>

                  <h3 className="text-2xl font-serif font-medium text-foreground mb-6">
                    Mac &amp; Windows App
                  </h3>

                  <ul className="space-y-4 text-foreground/75 text-base mb-8">
                    <li className="flex items-start">
                      <span className="mr-3 text-accent mt-1 opacity-70">❖</span>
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
                      <span className="mr-3 text-accent mt-1 opacity-70">❖</span>
                      <span>
                        Visual dashboard for Calendar, Markets watchlist, and
                        briefing hours
                      </span>
                    </li>
                    <li className="flex items-start">
                      <span className="mr-3 text-accent mt-1 opacity-70">❖</span>
                      <span>
                        Built-in live WhatsApp QR scanner &amp; silent menu-bar
                        / system-tray runner
                      </span>
                    </li>
                  </ul>
                </div>

                <div>
                  {hasDesktopDownload ? (
                    <a
                      href={DESKTOP_DOWNLOAD_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full py-4 px-6 bg-accent text-white font-medium hover:bg-accent-hover transition-all duration-300 rounded-sm inline-flex justify-center items-center gap-2 shadow-sm hover:shadow-md"
                    >
                      Get Desktop App <ArrowRight size={18} />
                    </a>
                  ) : (
                    <Link
                      href="/#contact"
                      className="w-full py-4 px-6 bg-accent text-white font-medium hover:bg-accent-hover transition-all duration-300 rounded-sm inline-flex justify-center items-center gap-2 shadow-sm hover:shadow-md text-center"
                    >
                      Coming Soon — Request Access via Contact{" "}
                      <ArrowRight size={18} />
                    </Link>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
