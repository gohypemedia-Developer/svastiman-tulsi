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

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://svastiman.com"),
  title: "Svastimān | House of Sacred Indian Materials and Traditional Knowledge",
  description:
    "Svastimān is a house of authentic Indian sacred materials, unheated earth gemstones, wild Himalayan Rudraksha, and Vrindavan Tulsi wood. Rooted in source, honored by hand.",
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
