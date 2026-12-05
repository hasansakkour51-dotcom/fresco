import type { Metadata, Viewport } from "next";
import { Space_Grotesk, Inter } from "next/font/google";

import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const siteTitle = "FRESCO — Pure by Nature. Bold by Flavor.";
const siteDescription =
  "Discover FRESCO, a vibrant collection of premium cold-pressed juice blends inspired by real ingredients and bold natural flavors.";

export const metadata: Metadata = {
  title: {
    default: siteTitle,
    template: "%s | FRESCO",
  },
  description: siteDescription,
  applicationName: "FRESCO",
  keywords: [
    "FRESCO",
    "cold-pressed juice",
    "natural juice",
    "pomegranate juice",
    "citrus juice",
    "green juice blend",
    "premium juice",
  ],
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: siteTitle,
    description: siteDescription,
    siteName: "FRESCO",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary",
    title: siteTitle,
    description: siteDescription,
  },
};

export const viewport: Viewport = {
  themeColor: "#180d19",
  colorScheme: "light",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
