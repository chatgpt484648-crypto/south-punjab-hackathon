import type { Metadata } from "next";
import { Fraunces, Inter } from "next/font/google";
import "./globals.css";
import { event } from "@/config/event";

const display = Fraunces({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-display",
  display: "swap",
});

const sans = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: `${event.edition} | Register Now`,
  description: `${event.subline} ${event.dates} at ${event.venue}. Entry fee ${event.currency} ${event.fee.toLocaleString()}.`,
  metadataBase: new URL("https://southpunjabhackathon.pk"),
  openGraph: {
    title: event.edition,
    description: event.subline,
    type: "website",
  },
  icons: { icon: "/favicon.svg" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable}`}>
      <body className="font-sans">{children}</body>
    </html>
  );
}
