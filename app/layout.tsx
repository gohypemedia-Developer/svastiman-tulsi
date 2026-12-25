import type { Metadata } from "next";
import { Playfair_Display, Montserrat } from "next/font/google";
import "lenis/dist/lenis.css";
import "./globals.css";
import { cn } from "@/lib/utils";

const serifFont = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
});

const sansFont = Montserrat({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "https://svastiman-tulsi.vercel.app")
).replace(/\/$/, "");

const OG_TITLE =
  "Svastimān | House of Sacred Indian Materials and Traditional Knowledge";
const OG_DESCRIPTION =
  "Svastimān is a house of authentic Indian sacred materials, unheated earth gemstones, wild Himalayan Rudraksha, and Vrindavan Tulsi wood. Rooted in source, honored by hand.";
const OG_IMAGE_URL = `${SITE_URL}/images/og-preview.jpg`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: OG_TITLE,
  description: OG_DESCRIPTION,
  keywords: [
    "Svastiman",
    "House of Sacred Materials",
    "Nepali Rudraksha",
    "Vrindavan Tulsi Wood",
    "Untreated Gemstones",
    "Before it was a mala it was a fruit",
    "Authentic Indian Heritage",
    "Sacred Malas",
  ],
  openGraph: {
    title: OG_TITLE,
    description: OG_DESCRIPTION,
    url: SITE_URL,
    siteName: "Svastimān",
    type: "website",
    locale: "en_IN",
    images: [
      {
        url: OG_IMAGE_URL,
        secureUrl: OG_IMAGE_URL,
        width: 1200,
        height: 630,
        alt: OG_TITLE,
        type: "image/jpeg",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: OG_TITLE,
    description: OG_DESCRIPTION,
    images: [OG_IMAGE_URL],
  },
};

import { CartProvider } from "@/context/CartContext";
import { SmoothScrollProvider } from "@/components/providers/SmoothScrollProvider";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={cn("antialiased bg-[#F9F8F5]", serifFont.variable, sansFont.variable)}>
      <body suppressHydrationWarning className="min-h-screen flex flex-col font-sans selection:bg-[#132F47] selection:text-[#ECEADE]">
        <SmoothScrollProvider>
          <CartProvider>
            {children}
          </CartProvider>
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
