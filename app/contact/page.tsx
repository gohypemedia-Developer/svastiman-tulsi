"use client";

import React from "react";
import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CartDrawer } from "@/components/cart/CartDrawer";
import { BottomNav } from "@/components/layout/BottomNav";
import { CartProvider } from "@/context/CartContext";

export default function ContactPage() {
  return (
    <CartProvider>
      <div className="min-h-screen flex flex-col bg-[#F2F5F9] text-[#122E46] overflow-x-clip">
        <Navbar />

        <main
          className="flex-1 relative bg-cover bg-center bg-no-repeat bg-scroll md:bg-fixed"
          style={{
            backgroundImage: "url('/images/privacy_bg.jpg')",
          }}
        >
          {/* Subtle light veil so dark navy text remains effortless to read */}
          <div className="absolute inset-0 bg-white/45 pointer-events-none" />

          <article className="relative z-10 max-w-5xl mx-auto px-5 sm:px-10 lg:px-14 pt-12 sm:pt-16 md:pt-20 pb-20 lg:pb-28 space-y-8 text-[#122E46] break-words">
            {/* Title & Metadata */}
            <header className="space-y-3 border-b border-[#122E46]/15 pb-8">
              <h1
                className="font-serif text-4xl sm:text-5xl md:text-[56px] text-[#122E46] font-normal tracking-tight leading-tight"
                style={{ fontFamily: "var(--font-serif), 'Playfair Display', Georgia, serif" }}
              >
                Contact Us
              </h1>
              <p className="text-sm sm:text-base font-sans text-[#122E46]/80 font-medium">
                Svastiman Spiritual Private Limited (brand: Svastiman) &middot; svastiman.com
              </p>
            </header>

            {/* Intro */}
            <div className="space-y-4 text-sm sm:text-[15.5px] font-sans leading-relaxed text-[#122E46]/90">
              <p className="italic text-[#122E46]">
                Every question is welcome here. Whether you are choosing your first mala or need help with an order, we are here to listen and guide you with care.
              </p>
              <p>
                We&apos;d love to hear from you. For order help, product questions, or anything else, reach us any of these ways.
              </p>
            </div>

            {/* Customer support */}
            <section className="space-y-3 text-sm sm:text-[15.5px] font-sans leading-relaxed text-[#122E46]/90">
              <h2 className="text-lg sm:text-xl font-sans font-semibold text-[#122E46]">
                Customer support
              </h2>
              <div className="space-y-1">
                <p>
                  Email:{" "}
                  <a href="mailto:support@svastiman.com" className="underline hover:text-[#B08328]">
                    support@svastiman.com
                  </a>
                </p>
                <p>Phone / WhatsApp: +91 98103 95588</p>
                <p>Hours: 11 am to 6 pm IST, Monday to Saturday (except public holidays)</p>
              </div>
              <p>
                We reply to every message within 24 hours on working days. Messages received after hours or on Sundays and public holidays are answered on the next working day.
              </p>
            </section>

            {/* For faster help with an order */}
            <section className="space-y-3 text-sm sm:text-[15.5px] font-sans leading-relaxed text-[#122E46]/90">
              <h2 className="text-lg sm:text-xl font-sans font-semibold text-[#122E46]">
                For faster help with an order
              </h2>
              <p>Please include:</p>
              <ul className="list-disc pl-5 space-y-2">
                <li>your order number</li>
                <li>the name and phone number used on the order</li>
                <li>a short description of your question</li>
                <li>photos and your unboxing video, if you&apos;re reporting a damaged, wrong or missing item (within 48 hours of delivery)</li>
              </ul>
            </section>

            {/* Grievance Officer */}
            <section className="space-y-3 text-sm sm:text-[15.5px] font-sans leading-relaxed text-[#122E46]/90">
              <h2 className="text-lg sm:text-xl font-sans font-semibold text-[#122E46]">
                Grievance Officer
              </h2>
              <p>
                In line with the Consumer Protection (E-Commerce) Rules, 2020, the Information Technology Act, 2000 and the Digital Personal Data Protection Act, 2023:
              </p>
              <div className="space-y-1">
                <p>Name: Mr. Naveen</p>
                <p>Designation: Customer Support</p>
                <p>
                  Email:{" "}
                  <a href="mailto:support@svastiman.com" className="underline hover:text-[#B08328]">
                    support@svastiman.com
                  </a>
                </p>
                <p>Phone: +91 98103 95588</p>
                <p>Address: D 10/1, Basement, Okhla Industrial Area Phase 2, New Delhi 110020</p>
              </div>
              <p>We acknowledge every complaint within 48 hours and resolve it within one month.</p>
            </section>

            {/* Registered office */}
            <section className="space-y-3 text-sm sm:text-[15.5px] font-sans leading-relaxed text-[#122E46]/90">
              <h2 className="text-lg sm:text-xl font-sans font-semibold text-[#122E46]">
                Registered office
              </h2>
              <div className="space-y-1">
                <p>Svastiman Spiritual Private Limited</p>
                <p>D 10/1, Basement, Okhla Industrial Area Phase 2, New Delhi 110020</p>
                <p>GSTIN: 07ABUCS3725Q1ZD</p>
              </div>
              <p>
                Please note: we don&apos;t take walk-in visits or in-person orders at this address. Please contact us by email or WhatsApp first.
              </p>
            </section>

            {/* Useful policies */}
            <section className="space-y-3 text-sm sm:text-[15.5px] font-sans leading-relaxed text-[#122E46]/90">
              <h2 className="text-lg sm:text-xl font-sans font-semibold text-[#122E46]">
                Useful policies
              </h2>
              <p className="flex flex-wrap items-center gap-x-2 gap-y-1">
                <Link href="/shipping-policy" className="underline hover:text-[#B08328]">
                  Shipping Policy
                </Link>
                <span>&middot;</span>
                <Link href="/return-policy" className="underline hover:text-[#B08328]">
                  Return Policy
                </Link>
                <span>&middot;</span>
                <Link href="/refund-policy" className="underline hover:text-[#B08328]">
                  Refund Policy
                </Link>
                <span>&middot;</span>
                <Link href="/privacy-policy" className="underline hover:text-[#B08328]">
                  Privacy Policy
                </Link>
                <span>&middot;</span>
                <Link href="/terms-of-reverence" className="underline hover:text-[#B08328]">
                  Terms of Service
                </Link>
              </p>
            </section>

            <footer className="pt-4 text-sm sm:text-[15.5px] font-sans text-[#122E46] font-medium">
              <p>With gratitude,</p>
              <p>Team Svastiman</p>
            </footer>
          </article>
        </main>

        <Footer />
        <CartDrawer />
        <BottomNav />
      </div>
    </CartProvider>
  );
}
