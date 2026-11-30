"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Star, ShieldCheck } from "lucide-react";
import {
  TestimonialItem,
  getTestimonialsByCategory,
} from "@/lib/testimonials-data";

interface CustomerTestimonialsSectionProps {
  category?: "tulsi" | "mukti" | "bracelet";
  title?: string;
  className?: string;
}

export function CustomerTestimonialsSection({
  category = "tulsi",
  title = "WHAT OUR CUSTOMERS SAY",
  className = "",
}: CustomerTestimonialsSectionProps) {
  const testimonials: TestimonialItem[] = getTestimonialsByCategory(category);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const checkScroll = () => {
    if (!scrollContainerRef.current) return;
    const { scrollLeft, scrollWidth, clientWidth } = scrollContainerRef.current;
    setCanScrollLeft(scrollLeft > 10);
    setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 10);
  };

  const handleScroll = (direction: "left" | "right") => {
    if (!scrollContainerRef.current) return;
    const firstCard = scrollContainerRef.current.firstElementChild as HTMLElement;
    const cardWidth = firstCard ? firstCard.offsetWidth + 24 : 340;
    const scrollAmount = direction === "left" ? -cardWidth : cardWidth;
    scrollContainerRef.current.scrollBy({
      left: scrollAmount,
      behavior: "smooth",
    });
  };

  return (
    <section
      id="customer-testimonials"
      className={`w-full py-12 sm:py-16 lg:py-20 3xl:py-24 4k:py-32 bg-[#FAF8F5] text-[#111111] relative select-none border-t border-[#E8E2D5]/80 ${className}`}
    >
      <div className="max-w-[1360px] 3xl:max-w-[1720px] 4k:max-w-[2200px] mx-auto px-4 sm:px-6 lg:px-10 3xl:px-14 4k:px-16">
        {/* ========================================================================= */}
        {/* HEADER: WHAT OUR CUSTOMERS SAY (Clean Luxury Style matching Image 2 & 3)  */}
        {/* ========================================================================= */}
        <div className="text-center mb-8 sm:mb-12 lg:mb-14 3xl:mb-16 4k:mb-20">
          <h2
            className="text-2xl sm:text-3xl lg:text-[34px] 3xl:text-4xl 4k:text-5xl font-normal text-[#122E46] tracking-[0.16em] sm:tracking-[0.2em] 4k:tracking-[0.24em] uppercase leading-tight"
            style={{ fontFamily: "var(--font-serif), 'Playfair Display', Georgia, serif" }}
          >
            {title}
          </h2>
        </div>

        {/* ========================================================================= */}
        {/* CAROUSEL ON MOBILE/TABLET / FULL-WIDTH 5-COLUMN GRID ON 2560PX & 4K       */}
        {/* ========================================================================= */}
        <div className="relative group/carousel">
          {/* Left Navigation Arrow Button (Visible on screens where cards scroll) */}
          <button
            type="button"
            onClick={() => handleScroll("left")}
            disabled={!canScrollLeft}
            aria-label="Previous testimonial"
            className={`2xl:hidden absolute left-0 sm:-left-3 lg:-left-5 top-1/2 -translate-y-1/2 z-20 w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-white text-[#122E46] border border-[#E8E2D5] shadow-md flex items-center justify-center transition-all duration-300 active:scale-95 cursor-pointer ${canScrollLeft
              ? "opacity-90 hover:opacity-100 hover:bg-[#122E46] hover:text-white hover:border-[#122E46] hover:scale-105"
              : "opacity-30 cursor-not-allowed pointer-events-none"
              }`}
          >
            <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5 stroke-[2.2]" />
          </button>

          {/* Right Navigation Arrow Button (Visible on screens where cards scroll) */}
          <button
            type="button"
            onClick={() => handleScroll("right")}
            disabled={!canScrollRight}
            aria-label="Next testimonial"
            className={`2xl:hidden absolute right-0 sm:-right-3 lg:-right-5 top-1/2 -translate-y-1/2 z-20 w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-white text-[#122E46] border border-[#E8E2D5] shadow-md flex items-center justify-center transition-all duration-300 active:scale-95 cursor-pointer ${canScrollRight
              ? "opacity-90 hover:opacity-100 hover:bg-[#122E46] hover:text-white hover:border-[#122E46] hover:scale-105"
              : "opacity-30 cursor-not-allowed pointer-events-none"
              }`}
          >
            <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5 stroke-[2.2]" />
          </button>

          {/* Testimonial Cards: Carousel on Mobile/Tablet -> 5-Column Grid on 2560px & 4K */}
          <div
            ref={scrollContainerRef}
            onScroll={checkScroll}
            className="flex 2xl:grid 2xl:grid-cols-5 overflow-x-auto 2xl:overflow-visible snap-x snap-mandatory 2xl:snap-none gap-4 sm:gap-5 lg:gap-6 3xl:gap-7 4k:gap-8 no-scrollbar scroll-smooth w-full px-1 py-3 4k:py-4"
          >
            {testimonials.map((item) => (
              <div
                key={item.id}
                className="snap-center shrink-0 w-[82vw] max-w-[290px] sm:w-[310px] lg:w-[330px] 2xl:w-auto 2xl:max-w-none 2xl:shrink bg-white text-[#111111] rounded-2xl sm:rounded-[22px] 3xl:rounded-[26px] 4k:rounded-[30px] p-5 sm:p-6 3xl:p-7 4k:p-8 flex flex-col justify-between items-center text-center border border-[#E8E2D5] shadow-xs hover:shadow-lg hover:border-[#C5A880] hover:-translate-y-1 transition-all duration-300"
              >
                <div className="w-full flex flex-col items-center">
                  {/* Customer Portrait Avatar */}
                  <div className="relative w-14 h-14 sm:w-16 sm:h-16 3xl:w-18 3xl:h-18 4k:w-20 4k:h-20 rounded-full overflow-hidden mx-auto shadow-xs ring-2 ring-[#E8E2D5] bg-stone-100">
                    <Image
                      src={item.avatar}
                      alt={item.name}
                      fill
                      sizes="(max-width: 1920px) 72px, 96px"
                      className="object-cover object-center"
                    />
                  </div>

                  {/* Customer Name */}
                  <h3 className="text-sm sm:text-base 3xl:text-lg 4k:text-xl font-semibold text-[#111111] mt-3 4k:mt-4 tracking-tight font-sans">
                    {item.name}
                  </h3>

                  {/* Purchased Product Reference */}
                  <p className="text-[11px] sm:text-xs 3xl:text-sm 4k:text-base text-stone-500 font-normal mt-0.5 4k:mt-1 line-clamp-1 w-full">
                    {item.product}
                  </p>

                  {/* Star Rating (5 Gold Stars) */}
                  <div className="flex items-center justify-center gap-1 my-2 4k:my-3">
                    {[...Array(item.rating)].map((_, i) => (
                      <Star
                        key={i}
                        className="w-3.5 h-3.5 sm:w-4 sm:h-4 3xl:w-4.5 3xl:h-4.5 4k:w-5 4k:h-5 text-[#D4A359] fill-[#D4A359]"
                      />
                    ))}
                  </div>

                  {/* Review Text in Quotes */}
                  <p className="text-xs sm:text-[13px] 3xl:text-sm 4k:text-base text-stone-600 leading-relaxed 4k:leading-[1.75] font-normal text-center mt-1.5 4k:mt-2 italic line-clamp-5 4k:line-clamp-6">
                    &ldquo; {item.review} &rdquo;
                  </p>
                </div>

                {/* Bottom Trust Badge */}
                <div className="mt-3.5 3xl:mt-5 4k:mt-6 pt-3 4k:pt-4 border-t border-stone-100 w-full flex items-center justify-center gap-1.5 text-[10px] sm:text-[11px] 3xl:text-xs 4k:text-sm text-stone-400 font-mono tracking-wider uppercase">
                  <ShieldCheck className="w-3 h-3 4k:w-4 4k:h-4 text-emerald-600" />
                  <span>{item.location}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
