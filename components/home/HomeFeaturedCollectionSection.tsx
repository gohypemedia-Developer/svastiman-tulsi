"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";

const FEATURED_ITEMS = [
  {
    id: "tulsi-kanthi",
    title: "Tulsi Kanthi Mala",
    description: "Authentic Vrindavan Tulsi wood for daily devotion.",
    image: "/images/new_tulsi.jpg",
    href: "/tulsi",
  },
  {
    id: "mukti-rudraksha",
    title: "Mukhi Rudraksha",
    description: "Consecrated Rudraksha beads for inner peace.",
    image: "/images/new_mukti.jpg",
    href: "/mukti",
  },
  {
    id: "amazonite-bracelet",
    title: "Amazonite Crystals",
    description: "Stone of courage, calm clarity, and balance.",
    image: "/images/new_amazonite.jpg",
    href: "/bracelet/b-46",
  },
  {
    id: "chakra-bracelet",
    title: "7 Chakra Energy",
    description: "Seven natural gemstones to harmonize your energy.",
    image: "/images/new_7chakra.jpg",
    href: "/bracelet",
  },
  {
    id: "tulsi-japa",
    title: "108 Japa Mala",
    description: "Traditional 108-bead mala for mantra meditation.",
    image: "/images/new_tulsi_japa.jpg",
    href: "/tulsi",
  },
  {
    id: "nepali-rudraksha",
    title: "Nepali Rudraksha",
    description: "Himalayan Rudraksha with sacred silver craft.",
    image: "/images/new_1mukhi.jpg",
    href: "/mukti",
  },
];

export function HomeFeaturedCollectionSection() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <section className="w-full bg-[#F7F5F0] py-12 sm:py-16 px-4 sm:px-6 lg:px-8 border-b border-[#E8DEC8]/60">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-8 sm:mb-12">
          <h2
            className="font-serif text-2xl sm:text-3xl md:text-4xl text-[#122E46] font-normal tracking-wide"
            style={{ fontFamily: "var(--font-serif), 'Playfair Display', Georgia, serif" }}
          >
            Featured Collection
          </h2>
        </div>

        {/* Expanding Accordion Cards */}
        <div
          className="flex flex-row overflow-x-auto md:overflow-visible snap-x snap-mandatory md:snap-none [scrollbar-width:none] [&::-webkit-scrollbar]:hidden gap-3 sm:gap-3.5 pb-2 md:pb-0 h-auto md:h-[440px] lg:h-[480px]"
          onMouseLeave={() => setHoveredIndex(null)}
        >
          {FEATURED_ITEMS.map((item, idx) => {
            const isExpanded = hoveredIndex === idx;
            return (
              <Link
                key={item.id}
                href={item.href}
                onMouseEnter={() => setHoveredIndex(idx)}
                className={`relative shrink-0 w-[75vw] sm:w-[48vw] md:w-auto snap-start rounded-xl overflow-hidden bg-[#122E46] transition-all duration-500 ease-out min-h-[280px] md:min-h-0 flex flex-col justify-end p-4 sm:p-5 ${isExpanded ? "md:flex-[2.6]" : "md:flex-1"
                  }`}
              >
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  unoptimized
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover object-center transition-transform duration-700 ease-out"
                />

                {/* Bottom-only subtle gradient for crisp text legibility */}
                <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-black/85 via-black/45 to-transparent z-10 pointer-events-none" />

                {/* Bottom Title */}
                <h3
                  className="relative z-20 font-serif text-sm sm:text-base lg:text-lg text-white font-medium tracking-wide drop-shadow-sm"
                  style={{ fontFamily: "var(--font-serif), 'Playfair Display', Georgia, serif" }}
                >
                  {item.title}
                </h3>

                {/* Bottom Description (Reveals on Hover) */}
                <p
                  className={`relative z-20 text-xs sm:text-sm text-white/95 font-sans leading-relaxed transition-all duration-500 ${isExpanded
                    ? "opacity-100 translate-y-0 max-h-24 mt-1.5"
                    : "opacity-0 translate-y-2 max-h-0 overflow-hidden"
                    }`}
                >
                  {item.description}
                </p>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
