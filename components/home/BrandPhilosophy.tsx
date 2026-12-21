"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";

export function BrandPhilosophy() {
  const storyRef = useRef<HTMLElement>(null);
  const [storyVisible, setStoryVisible] = useState(false);

  useEffect(() => {
    const el = storyRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStoryVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const storyWords = ["The", "Story", "of", "Svastiman"];

  return (
    <div className="w-full bg-[#FAF8F5] text-[#122E46] select-none">

      {/* ========================================================================= */}
      {/* SECTION 2: A STORY ROOTED IN HERITAGE (2-COLUMN EDITORIAL)                 */}
      {/* ========================================================================= */}
      <section ref={storyRef} id="story" className="py-10 sm:py-12 lg:py-14">
        <div className="max-w-[1240px] 3xl:max-w-[1720px] 4k:max-w-[2200px] mx-auto px-4 sm:px-6 lg:px-8 3xl:px-14 4k:px-16">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 lg:gap-16 3xl:gap-20 4k:gap-24 items-center">

            {/* Left Column: Portrait Model Wear Photo with Clip-Path Reveal */}
            <div className="md:col-span-5 flex justify-center md:justify-start">
              <div
                className="relative aspect-square w-full max-w-[300px] sm:max-w-[340px] md:max-w-[360px] overflow-hidden bg-[#FAF8F5] border border-[#E8E2D5] shadow-xs transition-[clip-path,transform] duration-1000 ease-out"
                style={{
                  clipPath: storyVisible ? "inset(0% 0% 0% 0%)" : "inset(100% 0% 0% 0%)",
                }}
              >
                <Image
                  src="/images/about_story.jpg"
                  alt="The Story of Svastiman"
                  fill
                  unoptimized
                  sizes="(max-width: 768px) 360px, 450px"
                  className={`object-cover object-center transition-transform duration-1000 ease-out ${
                    storyVisible ? "scale-100" : "scale-110"
                  }`}
                />
              </div>
            </div>

            {/* Right Column: Story Narrative with Staggered Heading & Slide-Up Text */}
            <div className="md:col-span-7 space-y-4 sm:space-y-5 3xl:space-y-8 4k:space-y-10">
              <div>
                <h2
                  className="font-serif text-2xl sm:text-3xl lg:text-4xl xl:text-[42px] 3xl:text-5xl 4k:text-[60px] font-normal text-[#122E46] leading-tight 4k:leading-[1.18] tracking-tight flex flex-wrap gap-x-2.5"
                  style={{ fontFamily: "var(--font-serif), 'Playfair Display', Georgia, serif" }}
                >
                  {storyWords.map((word, idx) => (
                    <span
                      key={word}
                      className={`inline-block transition-all duration-700 ease-out ${
                        word === "Svastiman" ? "italic font-normal" : ""
                      } ${storyVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
                      style={{ transitionDelay: `${idx * 100}ms` }}
                    >
                      {word}
                    </span>
                  ))}
                </h2>
              </div>

              <div
                className={`space-y-4 sm:space-y-5 text-sm sm:text-base md:text-lg 3xl:text-xl text-stone-600 font-sans leading-relaxed transition-all duration-700 ease-out ${
                  storyVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"
                }`}
                style={{ transitionDelay: "350ms" }}
              >
                <p>
                  Svastiman was born from a simple thought: sacred things deserve understanding, respect and authenticity.
                </p>
                <p>
                  In a world where everything is becoming a trend, we believe some traditions should remain rooted in their original meaning.
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* SECTION 3: EVERY ELEMENT CARRIES A STORY                                  */}
      {/* ========================================================================= */}
      <section className="py-12 sm:py-16 border-t border-[#E8E2D5] bg-white">
        <div className="max-w-[1100px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8 sm:mb-10">
            <h2
              className="font-serif text-2xl sm:text-3xl lg:text-4xl font-normal text-[#122E46] tracking-tight mb-2"
              style={{ fontFamily: "var(--font-serif), 'Playfair Display', Georgia, serif" }}
            >
              Every Element Carries a Story
            </h2>
            <p className="text-xs sm:text-sm md:text-base text-stone-600 font-sans">
              From sacred traditions to the natural beauty of crystals.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 sm:gap-6">
            {[
              { title: "Tulsi", image: "/images/about_tulsi.jpg", href: "/tulsi" },
              { title: "Rudraksha", image: "/images/about_rudraksha.jpg", href: "/mukti" },
              { title: "Crystals", image: "/images/about_crystals.jpg", href: "/bracelet" },
            ].map((item) => (
              <Link key={item.title} href={item.href} className="group block">
                <div className="relative aspect-[3/4] w-full rounded-xl overflow-hidden bg-[#FAF8F5] shadow-sm mb-3">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    unoptimized
                    sizes="(max-width: 640px) 100vw, 33vw"
                    className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <h3
                  className="font-serif text-base sm:text-lg text-[#122E46] group-hover:text-[#7A6242] transition-colors font-medium"
                  style={{ fontFamily: "var(--font-serif), 'Playfair Display', Georgia, serif" }}
                >
                  {item.title}
                </h3>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* SECTION 3: WHERE ANCIENT WISDOM MEETS MODERN LIVING                       */}
      {/* ========================================================================= */}
      <section className="py-12 sm:py-16 lg:py-20 3xl:py-24 4k:py-32 border-t border-[#E8E2D5] bg-[#F7F5F0]">
        <div className="max-w-[1240px] 3xl:max-w-[1720px] 4k:max-w-[2200px] mx-auto px-4 sm:px-6 lg:px-8 3xl:px-14 4k:px-16">

          {/* Section Header */}
          <div className="mb-6 sm:mb-10 3xl:mb-14 4k:mb-16">
            <h2
              className="font-serif text-2xl sm:text-3xl lg:text-4xl xl:text-[42px] 3xl:text-5xl 4k:text-[60px] font-normal text-[#122E46] leading-tight 4k:leading-[1.18] tracking-tight"
              style={{ fontFamily: "var(--font-serif), 'Playfair Display', Georgia, serif" }}
            >
              Where Ancient Wisdom <span className="italic font-normal">Meets Modern Living.</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 lg:gap-16 3xl:gap-20 4k:gap-24 items-center">

            {/* Left Column: 3 Pillars */}
            <div className="md:col-span-7 space-y-4 sm:space-y-6 3xl:space-y-8 4k:space-y-10">

              {/* Pillar 1 */}
              <div className="space-y-1 3xl:space-y-2.5 4k:space-y-3 pb-4 3xl:pb-6 4k:pb-8 border-b border-[#E8E2D5]">
                <h3 className="font-serif text-base sm:text-lg 3xl:text-2xl 4k:text-[26px] font-medium text-[#122E46]">
                  Botanical Purity
                </h3>
                <p className="text-xs sm:text-[13px] 3xl:text-base 4k:text-[19px] text-stone-600 font-sans leading-relaxed 3xl:leading-[1.75] 4k:leading-[1.8]">
                  100% naturally seasoned Vrindavan Tulsi heartwood without synthetic varnishes, chemical lacquers, or non-traditional processing. Tested for natural wood density.
                </p>
              </div>

              {/* Pillar 2 */}
              <div className="space-y-1 3xl:space-y-2.5 4k:space-y-3 pb-4 3xl:pb-6 4k:pb-8 border-b border-[#E8E2D5]">
                <h3 className="font-serif text-base sm:text-lg 3xl:text-2xl 4k:text-[26px] font-medium text-[#122E46]">
                  Generational Craft
                </h3>
                <p className="text-xs sm:text-[13px] 3xl:text-base 4k:text-[19px] text-stone-600 font-sans leading-relaxed 3xl:leading-[1.75] 4k:leading-[1.8]">
                  Crafted by master Braj artisans whose families have sanctified sacred beads for centuries with traditional brass clasps and devotional cotton thread.
                </p>
              </div>

              {/* Pillar 3 */}
              <div className="space-y-1 3xl:space-y-2.5 4k:space-y-3">
                <h3 className="font-serif text-base sm:text-lg 3xl:text-2xl 4k:text-[26px] font-medium text-[#122E46]">
                  Timeless Presence
                </h3>
                <p className="text-xs sm:text-[13px] 3xl:text-base 4k:text-[19px] text-stone-600 font-sans leading-relaxed 3xl:leading-[1.75] 4k:leading-[1.8]">
                  Created with weight and balance designed for effortless daily wear, serving as a quiet reminder of bhakti throughout modern day-to-day life.
                </p>
              </div>

            </div>

            {/* Right Column: Close-up Medallion Image */}
            <div className="md:col-span-5 flex justify-center md:justify-end">
              <div className="relative aspect-square w-full max-w-[280px] sm:max-w-[320px] md:max-w-full overflow-hidden bg-[#FAF8F5] border border-[#E8E2D5] shadow-xs">
                <Image
                  src="/images/editorial/editorial_3_medallion.jpg"
                  alt="Artisan engraved Radha Krishna sacred medallion"
                  fill
                  sizes="(max-width: 768px) 320px, 450px"
                  className="object-cover object-center"
                />
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* ========================================================================= */}
      {/* SECTION 4: MADE WITH MEANING, CRAFTED WITH CARE (3 PROCESS CARDS)         */}
      {/* ========================================================================= */}
      <section className="py-12 sm:py-16 lg:py-20 3xl:py-24 4k:py-32 border-t border-[#E8E2D5]">
        <div className="max-w-[1240px] 3xl:max-w-[1720px] 4k:max-w-[2200px] mx-auto px-4 sm:px-6 lg:px-8 3xl:px-14 4k:px-16">

          {/* Header Row */}
          <div className="mb-6 sm:mb-10 3xl:mb-14 4k:mb-16">
            <h2
              className="font-serif text-2xl sm:text-3xl lg:text-4xl xl:text-[42px] 3xl:text-5xl 4k:text-[60px] font-normal text-[#122E46] leading-tight 4k:leading-[1.18] tracking-tight"
              style={{ fontFamily: "var(--font-serif), 'Playfair Display', Georgia, serif" }}
            >
              Made with Meaning. <span className="italic font-normal">Crafted with Care.</span>
            </h2>
          </div>

          {/* 3 Process Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 lg:gap-8 3xl:gap-10 4k:gap-14">

            {/* Card 1 */}
            <div className="group flex flex-col space-y-2.5 3xl:space-y-4 4k:space-y-5">
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#FAF8F5] border border-[#E8E2D5]">
                <Image
                  src="/images/editorial/editorial_4_knot.jpg"
                  alt="Hand knotting and traditional brass barrel lock"
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover object-center group-hover:scale-105 transition-transform duration-500 ease-out"
                />
              </div>
              <div>
                <h3 className="font-serif text-base sm:text-[17px] 3xl:text-2xl 4k:text-[26px] font-medium text-[#122E46]">
                  Hand-Knotting &amp; Threading
                </h3>
                <p className="text-xs 3xl:text-base 4k:text-[18px] text-stone-600 font-sans leading-relaxed 3xl:leading-[1.65] 4k:leading-[1.7] mt-0.5 3xl:mt-1.5 4k:mt-2">
                  Generational knots and master brass screw barrel clasp.
                </p>
              </div>
            </div>

            {/* Card 2 */}
            <div className="group flex flex-col space-y-2.5 3xl:space-y-4 4k:space-y-5">
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#FAF8F5] border border-[#E8E2D5]">
                <Image
                  src="/images/editorial/editorial_2_beads.jpg"
                  alt="Naturally seasoned 2.5mm beige Tulsi beads"
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover object-center group-hover:scale-105 transition-transform duration-500 ease-out"
                />
              </div>
              <div>
                <h3 className="font-serif text-base sm:text-[17px] 3xl:text-2xl 4k:text-[26px] font-medium text-[#122E46]">
                  Naturally Seasoned Heartwood
                </h3>
                <p className="text-xs 3xl:text-base 4k:text-[18px] text-stone-600 font-sans leading-relaxed 3xl:leading-[1.65] 4k:leading-[1.7] mt-0.5 3xl:mt-1.5 4k:mt-2">
                  Smooth cylindrical beads cured in cold-pressed sandalwood oil.
                </p>
              </div>
            </div>

            {/* Card 3 */}
            <div className="group flex flex-col space-y-2.5 3xl:space-y-4 4k:space-y-5 sm:col-span-2 md:col-span-1">
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#FAF8F5] border border-[#E8E2D5]">
                <Image
                  src="/images/editorial/editorial_5_japa_mala.jpg"
                  alt="Sanctified 108 beads Vrindavan Tulsi Japa Mala"
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover object-center group-hover:scale-105 transition-transform duration-500 ease-out"
                />
              </div>
              <div>
                <h3 className="font-serif text-base sm:text-[17px] 3xl:text-2xl 4k:text-[26px] font-medium text-[#122E46]">
                  Sacred Consecration
                </h3>
                <p className="text-xs 3xl:text-base 4k:text-[18px] text-stone-600 font-sans leading-relaxed 3xl:leading-[1.65] 4k:leading-[1.7] mt-0.5 3xl:mt-1.5 4k:mt-2">
                  Sanctified in Braj Dham with physical authenticity certificate.
                </p>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* ========================================================================= */}
      {/* SECTION 5: THE FOUR PILLARS OF REVERENCE                                  */}
      {/* ========================================================================= */}
      <section className="py-12 sm:py-16 lg:py-20 3xl:py-24 4k:py-32 border-t border-[#E8E2D5] bg-[#F7F5F0]">
        <div className="max-w-[1240px] 3xl:max-w-[1720px] 4k:max-w-[2200px] mx-auto px-4 sm:px-6 lg:px-8 3xl:px-14 4k:px-16">

          {/* Header Row */}
          <div className="mb-6 sm:mb-10 3xl:mb-14 4k:mb-16">
            <h2
              className="font-serif text-2xl sm:text-3xl lg:text-4xl xl:text-[42px] 3xl:text-5xl 4k:text-[60px] font-normal text-[#122E46] leading-tight 4k:leading-[1.18] tracking-tight"
              style={{ fontFamily: "var(--font-serif), 'Playfair Display', Georgia, serif" }}
            >
              The Four Pillars <span className="italic font-normal">of Reverence.</span>
            </h2>
          </div>

          {/* 4 Pillars Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 3xl:gap-10 4k:gap-14 pt-6 3xl:pt-8 4k:pt-10 border-t border-[#E8E2D5]">

            {/* Pillar I */}
            <div className="space-y-1 3xl:space-y-2.5 4k:space-y-3">
              <span className="font-serif text-sm 3xl:text-lg 4k:text-2xl font-semibold text-[#7A6242] block">
                I
              </span>
              <h3 className="font-serif text-base sm:text-[17px] 3xl:text-2xl 4k:text-[26px] text-[#122E46] font-medium">
                Authenticity
              </h3>
              <p className="text-xs 3xl:text-base 4k:text-[18px] text-stone-600 font-sans leading-relaxed 3xl:leading-[1.65] 4k:leading-[1.7]">
                100% natural holy wood. Physical lab deed for origin and internal density.
              </p>
            </div>

            {/* Pillar II */}
            <div className="space-y-1 3xl:space-y-2.5 4k:space-y-3">
              <span className="font-serif text-sm 3xl:text-lg 4k:text-2xl font-semibold text-[#7A6242] block">
                II
              </span>
              <h3 className="font-serif text-base sm:text-[17px] 3xl:text-2xl 4k:text-[26px] text-[#122E46] font-medium">
                Quality
              </h3>
              <p className="text-xs 3xl:text-base 4k:text-[18px] text-stone-600 font-sans leading-relaxed 3xl:leading-[1.65] 4k:leading-[1.7]">
                Precision brass fittings, master thread knotting, zero artificial chemicals.
              </p>
            </div>

            {/* Pillar III */}
            <div className="space-y-1 3xl:space-y-2.5 4k:space-y-3">
              <span className="font-serif text-sm 3xl:text-lg 4k:text-2xl font-semibold text-[#7A6242] block">
                III
              </span>
              <h3 className="font-serif text-base sm:text-[17px] 3xl:text-2xl 4k:text-[26px] text-[#122E46] font-medium">
                Heritage
              </h3>
              <p className="text-xs 3xl:text-base 4k:text-[18px] text-stone-600 font-sans leading-relaxed 3xl:leading-[1.65] 4k:leading-[1.7]">
                Generational Braj artisans preserving centuries of devotional craftsmanship.
              </p>
            </div>

            {/* Pillar IV */}
            <div className="space-y-1 3xl:space-y-2.5 4k:space-y-3">
              <span className="font-serif text-sm 3xl:text-lg 4k:text-2xl font-semibold text-[#7A6242] block">
                IV
              </span>
              <h3 className="font-serif text-base sm:text-[17px] 3xl:text-2xl 4k:text-[26px] text-[#122E46] font-medium">
                Reverence
              </h3>
              <p className="text-xs 3xl:text-base 4k:text-[18px] text-stone-600 font-sans leading-relaxed 3xl:leading-[1.65] 4k:leading-[1.7]">
                Made for devotional wear, reminding the seeker of bhakti in everyday moments.
              </p>
            </div>

          </div>

        </div>
      </section>

      {/* ========================================================================= */}
      {/* SECTION 6: STATEMENT QUOTE CALLOUT BANNER (Dark Obsidian Navy Finish)     */}
      {/* ========================================================================= */}
      <section className="py-12 sm:py-16 lg:py-20 3xl:py-28 4k:py-36 bg-[#0D1C27] text-white text-center relative overflow-hidden">
        {/* Subtle radial ambient highlight */}
        <div className="absolute inset-0 bg-[radial-gradient(#C5A880_1px,transparent_1px)] [background-size:32px_32px] opacity-10 pointer-events-none" />

        <div className="relative z-10 max-w-[1240px] 3xl:max-w-[1720px] 4k:max-w-[2200px] mx-auto px-4 sm:px-6 lg:px-8 3xl:px-14 4k:px-16 space-y-5 sm:space-y-6 3xl:space-y-8 4k:space-y-10">
          <blockquote
            className="font-serif text-lg sm:text-2xl md:text-[28px] lg:text-[32px] 3xl:text-[40px] 4k:text-[50px] font-normal leading-relaxed 4k:leading-[1.45] text-white max-w-2xl 3xl:max-w-4xl 4k:max-w-6xl mx-auto"
            style={{ fontFamily: "var(--font-serif), 'Playfair Display', Georgia, serif" }}
          >
            &ldquo;Sacred materials do not belong only in antiquity. When crafted with reverence, they become our anchor in the modern world.&rdquo;
          </blockquote>

          <div className="pt-2 3xl:pt-4 4k:pt-6">
            <Link
              href="/products"
              className="inline-block px-7 py-3 3xl:px-10 3xl:py-4.5 4k:px-12 4k:py-5 bg-white hover:bg-[#FAF8F5] text-[#122E46] hover:text-black text-[11px] 3xl:text-sm 4k:text-base font-mono tracking-[0.22em] uppercase transition-all duration-300 shadow-md"
            >
              EXPLORE THE COLLECTION
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}
