
import type { Metadata, Viewport } from "next";

import "./globals.css";
<<<<<<< HEAD
import "@/features/commerce/cart-feedback.css";
=======
>>>>>>> 6e7ddd93cbc64057bf904c11de995835a6c55005
import { CommerceProvider } from "@/features/commerce/CommerceProvider";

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
    <html lang="en">
      <body><CommerceProvider>{children}</CommerceProvider></body>
    </html>
  );
}
