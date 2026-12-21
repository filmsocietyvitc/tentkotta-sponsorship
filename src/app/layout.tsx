import type { Metadata } from "next";
import {
  Rozha_One,
  Playfair_Display,
  Oswald,
  IBM_Plex_Sans,
  IBM_Plex_Mono,
} from "next/font/google";
import "./globals.css";

const rozha = Rozha_One({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-rozha",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800", "900"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
  display: "swap",
});

const oswald = Oswald({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-oswald",
  display: "swap",
});

const ibmSans = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-ibm-sans",
  display: "swap",
});

const ibmMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-ibm-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "TENTKOTTA '27 — VIT Talkies × Vibrance 2027 | Sponsorship Proposal",
  description:
    "A celebration of Indian cinema returning to VIT Chennai's Vibrance 2027. Official sponsorship proposal deck for Tentkotta '27 by VIT Talkies.",
  openGraph: {
    title: "TENTKOTTA '27 — The Magic of Cinema Returns",
    description:
      "VIT Talkies × Vibrance 2027 · VIT Chennai. Explore the experience and partner with us.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${rozha.variable} ${playfair.variable} ${oswald.variable} ${ibmSans.variable} ${ibmMono.variable}`}
    >
      <body className="font-sans bg-cream text-charcoal antialiased selection:bg-mustard selection:text-charcoal">
        {/* Global subtle analog 35mm grain overlay */}
        <div
          aria-hidden="true"
          className="film-grain pointer-events-none fixed inset-0 z-[90]"
        />
        {children}
      </body>
    </html>
  );
}
