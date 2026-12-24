"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Star, ArrowLeft, ArrowRight } from "lucide-react";

const TESTIMONIALS = [
  {
    id: 1,
    badge: "TULSI KANTHI MALA",
    quote:
      "The natural Vrindavan Tulsi beads feel so pure and lightweight. Wearing it daily brings a quiet sense of devotion and calm to my morning routine.",
    name: "Aarav Mehta",
    location: "Mumbai, Maharashtra",
  },
  {
    id: 2,
    badge: "MUKTI RUDRAKSHA",
    badge: "MUKHI RUDRAKSHA",
    quote:
      "Authentic Himalayan Rudraksha with lab certification included. The craftsmanship and packaging reflect genuine respect for sacred tradition.",
    name: "Rhea Chawla",
    location: "Gurugram, Haryana",
  },
  {
    id: 3,
    badge: "AMAZONITE BRACELET",
    quote:
      "Beautiful natural icy-turquoise luster with zero artificial dye. It fits comfortably and feels grounding throughout the day.",
    name: "Dr. Neha Kapoor",
    location: "Hyderabad, Telangana",
  },
  {
    id: 4,
    badge: "108 JAPA MALA",
    quote:
      "The 108-bead Tulsi Japa Mala is smoothly finished and ideal for daily mantra meditation. Truly grateful for the authenticity.",
    name: "Kavita Krishnamurthy",
    location: "Bengaluru, Karnataka",
  },
];

export function HomeTestimonialsSection() {
  const [activeDot, setActiveDot] = useState(0);
  const [scrollOffset, setScrollOffset] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const sliderRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      const center = rect.top + rect.height / 2;
      const viewportCenter = window.innerHeight / 2;
      const normalized = Math.max(-1, Math.min(1, (center - viewportCenter) / window.innerHeight));
      setScrollOffset(normalized);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const slideBy = (direction: "left" | "right") => {
    if (!sliderRef.current) return;
    const step = sliderRef.current.clientWidth * 0.8;
    sliderRef.current.scrollBy({
      left: direction === "right" ? step : -step,
      behavior: "smooth",
    });
    setActiveDot((prev) =>
      direction === "right"
        ? (prev + 1) % TESTIMONIALS.length
        : (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length
    );
  };

  return (
    <section
      ref={sectionRef}
      className="relative w-full py-16 sm:py-20 px-4 sm:px-8 lg:px-14 overflow-hidden bg-[#F7F5F0]"
    >
      {/* Background Image with Soft Light Overlay */}
      <Image
        src="/images/about_purpose.jpg"
        alt="Sacred Svastimān Background"
        fill
        unoptimized
        sizes="100vw"
        className="object-cover object-center"
      />
      <div className="absolute inset-0 bg-[#F7F5F0]/75 backdrop-blur-[2px] z-10 pointer-events-none" />

      <div className="relative z-20 max-w-7xl mx-auto">
        {/* Top Row: Rating Summary + Arrows */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-10 sm:mb-12">
          <div className="flex items-center gap-4">
            <span
              className="font-serif text-4xl sm:text-5xl font-bold text-[#122E46] leading-none"
              style={{ fontFamily: "var(--font-serif), 'Playfair Display', Georgia, serif" }}
            >
              4.9
            </span>
            <p className="text-xs sm:text-sm text-[#122E46]/85 font-sans max-w-[230px] leading-snug">
              average from 1,200+ verified reviews of our sacred malas &amp; bracelets.
            </p>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => slideBy("left")}
              aria-label="Previous review"
              className="w-9 h-9 rounded-full bg-white text-[#122E46] hover:bg-[#122E46] hover:text-white shadow-sm flex items-center justify-center transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => slideBy("right")}
              aria-label="Next review"
              className="w-9 h-9 rounded-full bg-white text-[#122E46] hover:bg-[#122E46] hover:text-white shadow-sm flex items-center justify-center transition-colors cursor-pointer"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Horizontal Sliding Review Cards */}
        <div
          ref={sliderRef}
          className="flex gap-5 sm:gap-6 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-4 cursor-grab active:cursor-grabbing [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
        >
          {TESTIMONIALS.map((item, idx) => {
            const yShift = idx % 3 === 1 ? scrollOffset * 28 : scrollOffset * -8;
            return (
              <div
                key={item.id}
                className="shrink-0 w-[85%] sm:w-[48%] lg:w-[calc(33.333%-16px)] snap-start bg-white rounded-2xl p-6 sm:p-7 shadow-[0_10px_30px_rgba(18,46,70,0.08)] flex flex-col justify-between min-h-[240px] transition-transform duration-300 ease-out hover:shadow-[0_16px_36px_rgba(18,46,70,0.12)]"
                style={{ transform: `translate3d(0, ${yShift}px, 0)` }}
              >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <div className="flex items-center gap-0.5 text-[#B08328]">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-current" />
                    ))}
                  </div>
                  <span className="text-[10px] font-sans font-semibold tracking-wider uppercase text-[#122E46] bg-[#F7F5F0] border border-[#E8DEC8] px-2.5 py-0.5 rounded-full">
                    {item.badge}
                  </span>
                </div>

                <p className="text-xs sm:text-sm text-stone-600 font-sans leading-relaxed mb-6">
                  &ldquo;{item.quote}&rdquo;
                </p>
              </div>

              <div className="pt-4 border-t border-[#E8DEC8]/70">
                <p className="text-sm font-semibold text-[#122E46] font-sans">
                  {item.name}
                </p>
                <p className="text-xs text-stone-500 font-sans">
                  {item.location}
                </p>
              </div>
            </div>
            );
          })}
        </div>

        {/* Bottom Dot Indicators */}
        <div className="flex items-center justify-center gap-2 mt-6">
          {TESTIMONIALS.map((t, idx) => (
            <button
              key={t.id}
              type="button"
              onClick={() => {
                setActiveDot(idx);
                if (sliderRef.current) {
                  sliderRef.current.scrollTo({
                    left: idx * (sliderRef.current.clientWidth * 0.34),
                    behavior: "smooth",
                  });
                }
              }}
              aria-label={`Go to testimonial ${idx + 1}`}
              className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                activeDot === idx ? "w-6 bg-[#122E46]" : "w-2 bg-[#122E46]/30"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
