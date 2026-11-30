"use client";

import React from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CartDrawer } from "@/components/cart/CartDrawer";
import { BottomNav } from "@/components/layout/BottomNav";
import { CartProvider } from "@/context/CartContext";
import { BraceletBrandPhilosophy } from "@/components/bracelet/BraceletBrandPhilosophy";
import { CustomerTestimonialsSection } from "@/components/common/CustomerTestimonialsSection";

export default function BraceletAboutPage() {
  return (
    <CartProvider>
      <div className="min-h-screen flex flex-col bg-[#FAF8F5] text-[#111111]">
        <Navbar />

        {/* Dedicated Sacred Bracelet Brand Philosophy */}
        <main className="flex-1">
          <BraceletBrandPhilosophy />
          <CustomerTestimonialsSection category="bracelet" />
        </main>

        <Footer />
        <CartDrawer />
        <BottomNav />
      </div>
    </CartProvider>
  );
}
