"use client";

import React from "react";
import { CartProvider } from "@/context/CartContext";
import { Navbar } from "@/components/layout/Navbar";
import { TulsiHeroBanner } from "@/components/home/TulsiHeroBanner";
import { ShopByCollectionSection } from "@/components/home/ShopByCollectionSection";
import { HomeNewArrivalsSection } from "@/components/home/HomeNewArrivalsSection";
import { HomeMidBannerSection } from "@/components/home/HomeMidBannerSection";
import { TrustPillarsSection } from "@/components/home/TrustPillarsSection";
import { HomeBestSellersSection } from "@/components/home/HomeBestSellersSection";
import { HomeFeaturedCollectionSection } from "@/components/home/HomeFeaturedCollectionSection";
import { HomeTestimonialsSection } from "@/components/home/HomeTestimonialsSection";
import { Footer } from "@/components/layout/Footer";
import { CartDrawer } from "@/components/cart/CartDrawer";
import { BottomNav } from "@/components/layout/BottomNav";
import { scrollToTarget } from "@/lib/scroll";

export default function Home() {
  React.useEffect(() => {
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

          {/* Main Content: Hero Banner + Shop by Collection */}
          <main className="flex-1 space-y-0">
            {/* SECTION B: Hero Banner */}
            <TulsiHeroBanner />
            <ShopByCollectionSection />
            <HomeNewArrivalsSection />
            <HomeMidBannerSection />
            <HomeBestSellersSection />
            <HomeFeaturedCollectionSection />
            <TrustPillarsSection />
            <HomeTestimonialsSection />
          </main>

          {/* SECTION E: Footer */}
          <Footer />

          {/* Global Cart Slideout Drawer */}
          <CartDrawer />

          {/* Mobile Sticky Bottom Navigation */}
          <BottomNav />
        </div>
      </div>
    </CartProvider>
  );
}
