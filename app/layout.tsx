import type { Metadata } from "next";
import { Inter, Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Blockmind ARK — Decentralised Intelligence. Centralised Impact.",
  description:
    "We architect next-generation AI, Blockchain, and Cybersecurity solutions that transform industries, secure digital assets, and future-proof your competitive advantage.",
  keywords: [
    "AI",
    "Machine Learning",
    "Blockchain",
    "Smart Contracts",
    "DeFi",
    "Cybersecurity",
    "Web3",
    "Technology Consultancy",
  ],
  openGraph: {
    title: "Blockmind ARK — Decentralised Intelligence. Centralised Impact.",
    description:
      "Premium AI, Blockchain & Cybersecurity solutions for the next generation of enterprises.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Blockmind ARK",
    description:
      "Architecting the decentralized future with intelligence, security, and precision.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
