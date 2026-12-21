import type { Metadata } from "next";
import { DM_Sans, Manrope } from "next/font/google";
import "./globals.css";
import { event } from "@/config/event";

const sans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const heading = Manrope({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-heading",
  display: "swap",
});

export const metadata: Metadata = {
  title: `${event.name} | Build something that matters`,
  description: `Join ${event.name} on ${event.dates} in ${event.city}. Bring your ideas, collaborate with fellow builders, and register as an individual or a team.`,
  metadataBase: new URL("https://muzaffargarhhackathon.pk"),
  openGraph: {
    title: event.name,
    description: `${event.headline} Join us on ${event.dates}.`,
    type: "website",
    images: ["/hero-scene.jpg"],
  },
  twitter: { card: "summary_large_image" },
  icons: { icon: "/favicon.svg" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${heading.variable}`}>
      <head>
        <script
          // mark JS as available before paint so reveal elements start hidden without a flash
          dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }}
        />
      </head>
      <body className="font-sans">{children}</body>
    </html>
  );
}
