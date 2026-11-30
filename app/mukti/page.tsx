"use client";

import React, { useEffect } from "react";
import { CartProvider } from "@/context/CartContext";
import { Navbar } from "@/components/layout/Navbar";
import { MuktiHeroBanner } from "@/components/mukti/MuktiHeroBanner";
import { MuktiBestSellersSection } from "@/components/mukti/MuktiBestSellersSection";
import { MuktiDiscoverProductsSection } from "@/components/mukti/MuktiDiscoverProductsSection";
import { MuktiFaqAndProvenance } from "@/components/mukti/MuktiFaqAndProvenance";
import { CustomerTestimonialsSection } from "@/components/common/CustomerTestimonialsSection";
import { Footer } from "@/components/layout/Footer";
import { CartDrawer } from "@/components/cart/CartDrawer";
import { BottomNav } from "@/components/layout/BottomNav";
import { scrollToTarget } from "@/lib/scroll";

export default function MuktiPage() {
  useEffect(() => {
    // Smooth scroll to target hash on load or on hashchange via Lenis
    const scrollToHash = () => {
      if (typeof window !== "undefined" && window.location.hash) {
        scrollToTarget(window.location.hash, { offset: -88, duration: 1.2 });
      }
    };

    if (typeof window !== "undefined" && window.location.hash) {
      setTimeout(scrollToHash, 200);
      setTimeout(scrollToHash, 600);
    }
    window.addEventListener("hashchange", scrollToHash);

    return () => {
      window.removeEventListener("hashchange", scrollToHash);
    };
  }, []);

  return (
    <CartProvider>
      <div className="relative min-h-screen bg-[#F7F5F0] text-[#0C161D]">
        {/* Main Content Wrapper */}
        <div className="relative z-10 bg-[#F7F5F0] overflow-x-clip">
          {/* SECTION A: Header Navbar */}
          <Navbar />

          {/* Main Content Sections */}
          <main className="flex-1 space-y-0">
            {/* 1st Section: Mukti Hero Banner */}
            <MuktiHeroBanner />

            {/* 2nd Section: Lookbook Cards + Best Seller Products Grid */}
            <MuktiBestSellersSection />

            {/* 3rd Section: Discover Our Products Grid */}
            <MuktiDiscoverProductsSection />

            {/* 4th Section: FAQ, Four Pillars & Editorial Banner (Rooted in Source. Honored by Hand.) */}
            <MuktiFaqAndProvenance />

            {/* 5th Section: Dedicated Mukti Rudraksha Customer Testimonials */}
            <CustomerTestimonialsSection category="mukti" />
          </main>

          {/* Footer */}
          <Footer />

          {/* Global Cart Slideout Drawer */}
          <CartDrawer />

          {/* Mobile Bottom Floating Navigation */}
          <BottomNav />
        </div>
      </div>
    </CartProvider>
  );
}
