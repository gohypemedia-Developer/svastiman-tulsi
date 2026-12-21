"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";

export function HomeMidBannerSection() {
  return (
    <section className="relative w-full h-[460px] sm:h-[540px] lg:h-[620px] overflow-hidden bg-[#122E46] flex items-center">
      <Image
        src="/images/home_mid_banner.jpg"
        alt="Svastimān Sacred Rudraksha Collection"
        fill
        unoptimized
        sizes="100vw"
        className="object-cover object-center"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-black/65 via-black/30 to-transparent z-10 pointer-events-none" />

      <div className="relative z-20 w-full max-w-7xl mx-auto px-6 sm:px-12 lg:px-16">
        <h2
          className="font-serif text-2xl sm:text-4xl lg:text-5xl text-white font-normal leading-tight max-w-xl mb-3 drop-shadow-md"
          style={{ fontFamily: "var(--font-serif), 'Playfair Display', Georgia, serif" }}
        >
          Sacred Traditions, Crafted with Devotion.
        </h2>
        <p className="text-xs sm:text-sm md:text-base text-white/90 font-sans leading-relaxed max-w-md mb-6">
          Authentic Rudraksha, Tulsi, and natural crystals.
        </p>
        <Link
          href="/#shop-by-collection"
          className="inline-flex items-center justify-center bg-white hover:bg-[#F7F5F0] text-[#122E46] text-[10px] sm:text-xs font-sans font-medium tracking-[0.2em] uppercase px-7 sm:px-9 py-3 rounded-none shadow-md transition-colors"
        >
          EXPLORE COLLECTION
        </Link>
      </div>
    </section>
  );
}
