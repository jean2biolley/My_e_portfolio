import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "WhatsAppi — Morning Briefing & Evening Catch-Up | Jean de Biolley",
  description:
    "A private, zero-cloud AI executive assistant on WhatsApp delivering automated 7 AM market, schedule & weather briefings and 6 PM reminder catch-ups.",
};

export default function WhatsAppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
