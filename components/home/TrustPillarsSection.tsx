"use client";

import React from "react";
import { CheckCircle2, ShieldCheck, Hammer, Gift } from "lucide-react";

const PILLARS = [
  {
    icon: CheckCircle2,
    title: "Lab Certified",
    description: "Every crystal, Tulsi bead, and Rudraksha is verified for purity and authenticity.",
  },
  {
    icon: ShieldCheck,
    title: "Natural Materials",
    description: "Carefully sourced from sacred Vrindavan groves and trusted Himalayan origins.",
  },
  {
    icon: Hammer,
    title: "Handcrafted",
    description: "Thoughtfully strung and finished with traditional care and precision.",
  },
  {
    icon: Gift,
    title: "Sacred Packaging",
    description: "Secure delivery with elegant, protective, and reverent packaging.",
  },
];

export function TrustPillarsSection() {
  return (
    <section className="w-full bg-white py-12 sm:py-16 px-4 sm:px-8 lg:px-14 border-b border-[#E8DEC8]/60">
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10">
        {PILLARS.map((pillar) => {
          const Icon = pillar.icon;
          return (
            <div
              key={pillar.title}
              className="flex flex-col items-center text-center px-2"
            >
              <div className="mb-3.5 text-[#B08328]">
                <Icon className="w-7 h-7 stroke-[1.6]" />
              </div>
              <h3
                className="font-serif text-lg sm:text-xl text-[#122E46] font-normal tracking-wide mb-2"
                style={{ fontFamily: "var(--font-serif), 'Playfair Display', Georgia, serif" }}
              >
                {pillar.title}
              </h3>
              <p className="text-xs sm:text-[13px] text-stone-500 font-sans leading-relaxed max-w-[260px]">
                {pillar.description}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
