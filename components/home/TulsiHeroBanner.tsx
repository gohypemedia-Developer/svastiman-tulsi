"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";

const HERO_SLIDES = [
  {
    image: "/images/hero_tulsi.jpg",
    alt: "Sacred Tulsi Kanthi Mala",
    title: "Tulsi Kanthi Mala",
    ctaText: "SHOP TULSI",
    href: "/tulsi",
  },
  {
    image: "/images/hero_bracelet.jpg",
    alt: "Natural Healing Gemstone Bracelets",
    title: "Sacred Bracelets",
    ctaText: "SHOP BRACELETS",
    href: "/bracelet",
  },
  {
    image: "/images/hero_mukti.jpg",
    alt: "Rudraksha – The Sacred Beads of Lord Shiva",
    title: "RUDRAKSHA – The Sacred Beads of Lord Shiva",
    ctaText: "SHOP MUKTI",
    ctaText: "SHOP MUKHI",
    href: "/mukti",
  },
];

export function TulsiHeroBanner() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 7000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative w-full h-screen min-h-screen min-h-[100dvh] h-[100dvh] overflow-hidden bg-[#120F0D] select-none">
      {/* Horizontal Sliding Track (Image + Text slide together from right) */}
      <div
        className="flex w-full h-full transition-transform duration-700 ease-in-out"
        style={{ transform: `translateX(-${currentIndex * 100}%)` }}
      >
        {HERO_SLIDES.map((slide, index) => (
          <div
            key={slide.image}
            className="relative min-w-full w-full h-full flex items-center justify-start shrink-0"
          >
            <Image
              src={slide.image}
              alt={slide.alt}
              fill
              priority={index === 0}
              unoptimized
              sizes="100vw"
              className={`object-cover object-center ${index === 1 ? "brightness-[0.85]" : ""
                }`}
            />

            {/* Left-Aligned Editorial Content & Button */}
            <div className="relative z-20 w-full max-w-7xl mx-auto px-6 sm:px-12 lg:px-16 pt-32 sm:pt-44 pb-6 flex flex-col items-start justify-center text-left">
              <h1
                className={`font-serif font-normal tracking-[0.04em] sm:tracking-[0.06em] text-white uppercase leading-[1.12] drop-shadow-[0_4px_24px_rgba(0,0,0,0.85)] mb-6 sm:mb-8 max-w-2xl ${
                  index === 2
                    ? "text-2xl sm:text-4xl md:text-[42px] lg:text-[46px] xl:text-[52px]"
                    : "text-3xl sm:text-5xl md:text-6xl lg:text-[64px] xl:text-[72px]"
                }`}
                style={{ fontFamily: "var(--font-serif), 'Playfair Display', Georgia, serif" }}
              >
                {slide.title}
              </h1>

              <Link
                href={slide.href}
                className="inline-flex items-center justify-center bg-white hover:bg-[#F7F5F0] text-[#122E46] text-[10px] sm:text-xs font-sans font-medium tracking-[0.2em] sm:tracking-[0.25em] uppercase px-7 sm:px-10 py-3 sm:py-3.5 rounded-none shadow-[0_4px_20px_rgba(0,0,0,0.25)] transition-all duration-300 active:scale-[0.98]"
              >
                {slide.ctaText}
              </Link>
            </div>
          </div>
        ))}
      </div>

      {/* Middle-Bottom 3 Dot Indicators */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex items-center gap-3">
        {HERO_SLIDES.map((slide, index) => (
          <button
            key={slide.image}
            type="button"
            onClick={() => setCurrentIndex(index)}
            aria-label={`Go to slide ${index + 1}`}
            className={`w-2.5 h-2.5 rounded-full transition-all duration-300 cursor-pointer ${index === currentIndex
              ? "bg-white scale-110 shadow-[0_0_8px_rgba(0,0,0,0.4)]"
              : "bg-white/50 hover:bg-white/80"
              }`}
          />
        ))}
      </div>
    </section>
  );
}
