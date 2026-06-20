import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], display: "swap" });

const SITE_URL = "https://adepa.ng";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Adepa — AI Customer Loyalty Engine for Nigerian Retail",
    template: "%s | Adepa",
  },
  description:
    "Adepa is Nigeria's first AI-powered loyalty engine for independent retail stores. Know your customers, retain your best buyers, and grow revenue with smart WhatsApp campaigns.",
  keywords: [
    "customer loyalty Nigeria",
    "retail CRM Nigeria",
    "WhatsApp marketing retail",
    "POS analytics Nigeria",
    "customer retention",
    "Nigerian retail tech",
  ],
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: "Adepa",
    title: "Adepa — AI Customer Loyalty Engine for Nigerian Retail",
    description:
      "Know every customer, retain your Champions, grow your revenue. Built for Nigerian independent retail.",
    images: [{ url: "/og-image.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Adepa — AI Customer Loyalty Engine",
    description:
      "Know every customer, retain your Champions, grow your revenue.",
  },
  robots: { index: true, follow: true },
  alternates: { canonical: SITE_URL },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.className}>
      <body>{children}</body>
    </html>
  );
}
