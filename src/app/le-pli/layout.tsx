import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Le Pli — Your Daily Morning Dispatch | Jean de Biolley",
  description:
    "A private, local-first Mac & Windows chief-of-staff assistant delivering a personalized 7:00 AM morning dispatch and 6:00 PM catch-up to your own WhatsApp.",
};

export default function LePliLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
