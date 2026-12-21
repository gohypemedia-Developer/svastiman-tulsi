"use client";

import React from "react";
import Image from "next/image";
import { scrollToTarget } from "@/lib/scroll";

export function MuktiHeroBanner() {
  const scrollToProduct = () => {
    const el = document.getElementById("mukti-best-sellers") || document.getElementById("discover-our-products");
    if (el) {
      scrollToTarget(el, { offset: -88, duration: 1.2 });
    }
  };

  return (
    <section className="relative w-full h-screen min-h-screen min-h-[100dvh] h-[100dvh] flex items-center justify-center overflow-hidden bg-[#FAF8F5] select-none">
      {/* Background Hero Image - Full Page Bleed with High-End Vignette */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/mukti/mukti_hero_rudraksha_shiva.jpg"
          alt="Consecrated Nepali Rudraksha Mala Bracelet with Lord Shiva and Sacred Temple Light"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center sm:object-[center_48%] transition-transform duration-1000 ease-out"
        />
        {/* Soft edge vignettes: Top shadow for transparent navbar legibility, clear center, balanced bottom */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/20 to-black/45 z-10 pointer-events-none" />
      </div>

      {/* Centered Editorial Content matching suastiman.vercel.app Hierarchy */}
      <div className="relative z-20 w-full max-w-4xl 3xl:max-w-5xl 4k:max-w-6xl mx-auto px-4 sm:px-8 4k:px-12 text-center flex flex-col items-center justify-center pt-16 sm:pt-20 4k:pt-24 pb-6">
        {/* Centered Serif Headline mirroring Tulsi Kanthi Mala */}
        <h1
          className="font-serif text-2xl sm:text-3xl md:text-[38px] lg:text-[44px] xl:text-[48px] 3xl:text-[56px] 4k:text-[64px] font-normal tracking-[0.05em] sm:tracking-[0.07em] 4k:tracking-[0.09em] text-white uppercase text-center leading-[1.16] sm:leading-[1.12] drop-shadow-[0_4px_24px_rgba(0,0,0,0.85)] mb-3 sm:mb-4 4k:mb-6 max-w-4xl 4k:max-w-5xl"
          style={{ fontFamily: "var(--font-serif), 'Playfair Display', Georgia, serif" }}
        >
          RUDRAKSHA – The Sacred Beads of Lord Shiva
        </h1>

        {/* Subtitle Paragraph */}
        <p className="text-xs sm:text-sm md:text-base 3xl:text-xl 4k:text-2xl text-white/95 font-sans font-normal tracking-wide leading-relaxed max-w-xl 3xl:max-w-3xl 4k:max-w-4xl mx-auto mb-7 sm:mb-8 3xl:mb-10 4k:mb-12 drop-shadow-[0_2px_12px_rgba(0,0,0,0.9)]">
          Sacred beads of devotion, inner peace, and spiritual discipline.
        </p>

        {/* Solid White Button with Navy Text matching uploaded reference */}
        <div>
          <button
            onClick={scrollToProduct}
            className="inline-flex items-center justify-center bg-white hover:bg-[#F7F5F0] text-[#122E46] text-[10px] sm:text-xs 3xl:text-base 4k:text-lg font-sans font-medium tracking-[0.2em] sm:tracking-[0.25em] 4k:tracking-[0.28em] uppercase px-7 sm:px-10 3xl:px-14 4k:px-16 py-3 sm:py-3.5 3xl:py-4.5 4k:py-5 rounded-none shadow-[0_4px_20px_rgba(0,0,0,0.25)] transition-all duration-300 cursor-pointer active:scale-[0.98]"
            aria-label="Shop Mukti Consecrated Artifacts Now"
          >
            SHOP NOW
          </button>
        </div>
      </div>
    </section>
  );
}
