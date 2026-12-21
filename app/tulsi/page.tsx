"use client";

import React from "react";
import { CartProvider } from "@/context/CartContext";
import { Navbar } from "@/components/layout/Navbar";
import { TulsiPageHero } from "@/components/tulsi/TulsiPageHero";
import { TulsiBestSellersSection } from "@/components/home/TulsiBestSellersSection";
import { DiscoverOurProductsSection } from "@/components/home/DiscoverOurProductsSection";
import { TulsiFaqAndProvenance } from "@/components/home/TulsiFaqAndProvenance";
import { CustomerTestimonialsSection } from "@/components/common/CustomerTestimonialsSection";
import { Footer } from "@/components/layout/Footer";
import { CartDrawer } from "@/components/cart/CartDrawer";
import { BottomNav } from "@/components/layout/BottomNav";

export default function TulsiPage() {
  return (
    <CartProvider>
      <div className="relative min-h-screen bg-[#F7F5F0] text-[#0C161D]">
        <div className="relative z-10 bg-[#F7F5F0] overflow-x-clip">
          <Navbar />

          <main className="flex-1 space-y-0">
            <TulsiPageHero />
            <TulsiBestSellersSection />
            <DiscoverOurProductsSection />
            <TulsiFaqAndProvenance />
          </main>

          <Footer />
          <CartDrawer />
          <BottomNav />
        </div>
      </div>
    </CartProvider>
  );
}
