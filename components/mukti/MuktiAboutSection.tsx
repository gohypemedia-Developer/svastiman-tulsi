"use client";

import React from "react";
import Image from "next/image";

interface MuktiAboutSectionProps {
  onAcquireClick?: () => void;
}

export function MuktiAboutSection({ onAcquireClick }: MuktiAboutSectionProps) {
  const handleShopClick = () => {
    if (onAcquireClick) {
      onAcquireClick();
      return;
    }
    const el = document.getElementById("mukti-best-sellers");
    if (el) {
      const top = el.getBoundingClientRect().top + window.pageYOffset - 85;
      window.scrollTo({ top, behavior: "smooth" });
    }
  };

  return (
    <div id="about" className="w-full bg-[#FAF8F5] select-none scroll-mt-20">

      {/* ========================================================================= */}
      {/* PART 1: A STORY ROOTED IN HIMALAYAN HERITAGE (2-COLUMN EDITORIAL)         */}
      {/* ========================================================================= */}
      <section id="authenticity" className="py-14 sm:py-20 lg:py-24 3xl:py-28 4k:py-36 border-t border-[#E8E2D5]">
        <div className="max-w-[1240px] 3xl:max-w-[1720px] 4k:max-w-[2200px] mx-auto px-4 sm:px-6 lg:px-8 3xl:px-14 4k:px-16">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 lg:gap-16 3xl:gap-20 4k:gap-24 items-center">

            {/* Left Column: Portrait Model Wear Photo */}
            <div className="md:col-span-5 flex justify-center md:justify-start">
              <div className="relative aspect-[3/4] w-full max-w-[320px] sm:max-w-[360px] md:max-w-full overflow-hidden bg-[#FAF8F5] border border-[#E8E2D5] shadow-xs">
                <Image
                  src="/images/mukti/category_rudraksha.jpg"
                  alt="Devotee wearing genuine consecrated Himalayan Nepali Rudraksha Mala in temple courtyard"
                  fill
                  sizes="(max-width: 768px) 360px, 450px"
                  className="object-cover object-center"
                />
              </div>
            </div>

            {/* Right Column: Story Narrative & Monograph Quote */}
            <div className="md:col-span-7 space-y-4 sm:space-y-5 3xl:space-y-8 4k:space-y-10">
              <div>
                <span className="text-[11px] sm:text-xs 3xl:text-sm 4k:text-base font-mono uppercase tracking-[0.22em] text-[#7A6242] font-semibold block mb-2">
                  ABOUT SVASTIMĀN MUKTI
                </span>
                <h2
                  className="font-serif text-2xl sm:text-3xl lg:text-4xl xl:text-[42px] 3xl:text-5xl 4k:text-[60px] font-normal text-[#122E46] leading-tight 4k:leading-[1.18] tracking-tight"
                  style={{ fontFamily: "var(--font-serif), 'Playfair Display', Georgia, serif" }}
                >
                  A Story Rooted <span className="italic font-normal">in Himalayan Heritage.</span>
                </h2>
              </div>

              <div className="space-y-3 sm:space-y-4 3xl:space-y-5 4k:space-y-6 text-xs sm:text-[13px] 3xl:text-lg 4k:text-[22px] text-stone-600 font-sans leading-relaxed 3xl:leading-[1.75] 4k:leading-[1.8]">
                <p>
                  Mukti arose from a sacred calling: to return the primordial science of high-altitude Rudraksha to spiritual seekers living in an overstimulated, fragmented modern world.
                </p>
                <p>
                  Sourced exclusively from the misty, untouched slopes of Eastern Nepal (2,400m+), each seed matures under Himalayan clouds before being gathered by generational foresters, cleansed in alpine glacial streams, and hand-strung with unbroken Brahmagranthi sacred knots.
                </p>
              </div>

              {/* Monograph Quote Callout Box */}
              <div className="p-4 sm:p-5 3xl:p-6 4k:p-8 bg-[#F5F2EB]/70 border border-[#E2DEC9] rounded-none">
                <p
                  className="font-serif text-xs sm:text-sm 3xl:text-lg 4k:text-[22px] text-[#122E46] italic font-normal leading-relaxed 3xl:leading-[1.7] 4k:leading-[1.75]"
                  style={{ fontFamily: "var(--font-serif), 'Playfair Display', Georgia, serif" }}
                >
                  &ldquo;Rudraksha is not a mere bead—it is the tear of Rudra, dissolving restlessness and establishing immovable peace (Chitta Shuddhi).&rdquo;
                </p>
              </div>

              {/* Two Key Metrics */}
              <div className="grid grid-cols-2 gap-4 sm:gap-8 3xl:gap-12 4k:gap-16 pt-2 3xl:pt-4 4k:pt-6 border-t border-[#E8E2D5]">
                <div>
                  <span
                    className="block font-serif text-xl sm:text-2xl 3xl:text-4xl 4k:text-5xl text-[#122E46] font-normal 4k:mb-2"
                    style={{ fontFamily: "var(--font-serif), 'Playfair Display', Georgia, serif" }}
                  >
                    100%
                  </span>
                  <span className="text-[11px] sm:text-xs 3xl:text-base 4k:text-lg text-stone-600 font-sans 4k:leading-normal">
                    Wild Eastern Nepal Alpine Harvest
                  </span>
                </div>

                <div>
                  <span
                    className="block font-serif text-xl sm:text-2xl 3xl:text-4xl 4k:text-5xl text-[#122E46] font-normal 4k:mb-2"
                    style={{ fontFamily: "var(--font-serif), 'Playfair Display', Georgia, serif" }}
                  >
                    0%
                  </span>
                  <span className="text-[11px] sm:text-xs 3xl:text-base 4k:text-lg text-stone-600 font-sans 4k:leading-normal">
                    Chemical Dye, Wax or Synthetic Glaze
                  </span>
                </div>
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* PART 2: WHERE ANCIENT WISDOM MEETS MODERN LIVING                          */}
      {/* ========================================================================= */}
      <section className="py-14 sm:py-20 lg:py-24 3xl:py-28 4k:py-36 border-t border-[#E8E2D5] bg-[#F7F5F0]">
        <div className="max-w-[1240px] 3xl:max-w-[1720px] 4k:max-w-[2200px] mx-auto px-4 sm:px-6 lg:px-8 3xl:px-14 4k:px-16">

          {/* Section Header */}
          <div className="mb-6 sm:mb-10 3xl:mb-14 4k:mb-16">
            <h2
              className="font-serif text-2xl sm:text-3xl lg:text-4xl xl:text-[42px] 3xl:text-5xl 4k:text-[60px] font-normal text-[#122E46] leading-tight 4k:leading-[1.18] tracking-tight"
              style={{ fontFamily: "var(--font-serif), 'Playfair Display', Georgia, serif" }}
            >
              Where Ancient Stillness <span className="italic font-normal">Meets Modern Life.</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 lg:gap-16 3xl:gap-20 4k:gap-24 items-center">

            {/* Left Column: 3 Pillars */}
            <div className="md:col-span-7 space-y-4 sm:space-y-6 3xl:space-y-8 4k:space-y-10">

              {/* Pillar 1 */}
              <div className="space-y-1 3xl:space-y-2.5 4k:space-y-3 pb-4 3xl:pb-6 4k:pb-8 border-b border-[#E8E2D5]">
                <h3 className="font-serif text-base sm:text-lg 3xl:text-2xl 4k:text-[26px] font-medium text-[#122E46]">
                  Alpine Botanical Purity
                </h3>
                <p className="text-xs sm:text-[13px] 3xl:text-base 4k:text-[19px] text-stone-600 font-sans leading-relaxed 3xl:leading-[1.75] 4k:leading-[1.8]">
                  Gathered only after natural tree detachment. Cleaned solely with natural plant bristles and cured in cold-pressed sesame oil. Zero toxic lead or chemical dyes.
                </p>
              </div>

              {/* Pillar 2 */}
              <div className="space-y-1 3xl:space-y-2.5 4k:space-y-3 pb-4 3xl:pb-6 4k:pb-8 border-b border-[#E8E2D5]">
                <h3 className="font-serif text-base sm:text-lg 3xl:text-2xl 4k:text-[26px] font-medium text-[#122E46]">
                  Unbroken Brahmagranthi Craft
                </h3>
                <p className="text-xs sm:text-[13px] 3xl:text-base 4k:text-[19px] text-stone-600 font-sans leading-relaxed 3xl:leading-[1.75] 4k:leading-[1.8]">
                  Strung by generational Brahmin artisans using sacred triple-twisted silk thread. Each bead is cushioned with an individual Brahmagranthi knot to prevent seed abrasion.
                </p>
              </div>

              {/* Pillar 3 */}
              <div className="space-y-1 3xl:space-y-2.5 4k:space-y-3">
                <h3 className="font-serif text-base sm:text-lg 3xl:text-2xl 4k:text-[26px] font-medium text-[#122E46]">
                  Electromagnetic Cocoon
                </h3>
                <p className="text-xs sm:text-[13px] 3xl:text-base 4k:text-[19px] text-stone-600 font-sans leading-relaxed 3xl:leading-[1.75] 4k:leading-[1.8]">
                  Scientifically proven dielectric capacitance that grounds fluctuating bio-electric nervous energy, stabilizing blood pressure and dissolving cognitive fatigue.
                </p>
              </div>

            </div>

            {/* Right Column: Close-up Silver Talisman Image */}
            <div className="md:col-span-5 flex justify-center md:justify-end">
              <div className="relative aspect-square w-full max-w-[280px] sm:max-w-[320px] md:max-w-full overflow-hidden bg-[#FAF8F5] border border-[#E8E2D5] shadow-xs">
                <Image
                  src="/images/mukti/category_silver_talismans.jpg"
                  alt="Authentic 925 sterling silver Shiva medallion with Nepali Rudraksha beads"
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
      {/* PART 3: MADE WITH MEANING, CRAFTED WITH CARE (3 PROCESS CARDS)            */}
      {/* ========================================================================= */}
      <section className="py-14 sm:py-20 lg:py-24 3xl:py-28 4k:py-36 border-t border-[#E8E2D5]">
        <div className="max-w-[1240px] 3xl:max-w-[1720px] 4k:max-w-[2200px] mx-auto px-4 sm:px-6 lg:px-8 3xl:px-14 4k:px-16">

          {/* Header Row */}
          <div className="mb-6 sm:mb-10 3xl:mb-14 4k:mb-16">
            <h2
              className="font-serif text-2xl sm:text-3xl lg:text-4xl xl:text-[42px] 3xl:text-5xl 4k:text-[60px] font-normal text-[#122E46] leading-tight 4k:leading-[1.18] tracking-tight"
              style={{ fontFamily: "var(--font-serif), 'Playfair Display', Georgia, serif" }}
            >
              Made with Meaning. <span className="italic font-normal">Consecrated with Care.</span>
            </h2>
          </div>

          {/* 3 Process Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 lg:gap-8 3xl:gap-10 4k:gap-14">

            {/* Card 1 */}
            <div className="group flex flex-col space-y-2.5 3xl:space-y-4 4k:space-y-5">
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#FAF8F5] border border-[#E8E2D5]">
                <Image
                  src="/images/mukti/card_rudraksha_om_bracelet.jpg"
                  alt="Braided Sacred Knotting with antique Om medallion"
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover object-center group-hover:scale-105 transition-transform duration-500 ease-out"
                />
              </div>
              <div>
                <h3 className="font-serif text-base sm:text-[17px] 3xl:text-2xl 4k:text-[26px] font-medium text-[#122E46]">
                  Sacred Knotting &amp; Capping
                </h3>
                <p className="text-xs 3xl:text-base 4k:text-[18px] text-stone-600 font-sans leading-relaxed 3xl:leading-[1.65] 4k:leading-[1.7] mt-0.5 3xl:mt-1.5 4k:mt-2">
                  Hand-braided in pure silk with custom 925 sterling silver caps and authentic lockets.
                </p>
              </div>
            </div>

            {/* Card 2 */}
            <div className="group flex flex-col space-y-2.5 3xl:space-y-4 4k:space-y-5">
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#FAF8F5] border border-[#E8E2D5]">
                <Image
                  src="/images/mukti/1_mukhi_nepali_rudraksha.jpg"
                  alt="Digital X-Ray radiography certification of natural seed locules"
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover object-center group-hover:scale-105 transition-transform duration-500 ease-out"
                />
              </div>
              <div>
                <h3 className="font-serif text-base sm:text-[17px] 3xl:text-2xl 4k:text-[26px] font-medium text-[#122E46]">
                  Digital Radiography Testing
                </h3>
                <p className="text-xs 3xl:text-base 4k:text-[18px] text-stone-600 font-sans leading-relaxed 3xl:leading-[1.65] 4k:leading-[1.7] mt-0.5 3xl:mt-1.5 4k:mt-2">
                  Each rare mukhi seed is examined under X-Ray to confirm unbroken internal locules.
                </p>
              </div>
            </div>

            {/* Card 3 */}
            <div className="group flex flex-col space-y-2.5 3xl:space-y-4 4k:space-y-5 sm:col-span-2 md:col-span-1">
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#FAF8F5] border border-[#E8E2D5]">
                <Image
                  src="/images/mukti/category_sacred_mahamalas.jpg"
                  alt="Vedic Prana Pratishtha 108 Rudraksha Mahamala"
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover object-center group-hover:scale-105 transition-transform duration-500 ease-out"
                />
              </div>
              <div>
                <h3 className="font-serif text-base sm:text-[17px] 3xl:text-2xl 4k:text-[26px] font-medium text-[#122E46]">
                  Vedic Prana Pratishtha
                </h3>
                <p className="text-xs 3xl:text-base 4k:text-[18px] text-stone-600 font-sans leading-relaxed 3xl:leading-[1.65] 4k:leading-[1.7] mt-0.5 3xl:mt-1.5 4k:mt-2">
                  Consecrated with Mahamrityunjaya chants, infused with high-frequency living prana.
                </p>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* ========================================================================= */}
      {/* PART 4: EDITORIAL BANNER: ROOTED IN SOURCE (Matching suastiman)           */}
      {/* ========================================================================= */}
      <section className="w-full py-10 sm:py-20 3xl:py-24 4k:py-32 bg-[#FAF8F5]">
        <div className="max-w-[1240px] 3xl:max-w-[1720px] 4k:max-w-[2200px] mx-auto px-4 sm:px-6 lg:px-8 3xl:px-14 4k:px-16">
          <div
            onClick={handleShopClick}
            className="group relative overflow-hidden bg-stone-900 text-[#FAF8F5] min-h-[360px] sm:min-h-[440px] 3xl:min-h-[500px] 4k:min-h-[580px] flex items-center justify-end border border-[#E8E2D5] cursor-pointer"
          >
            <Image
              src="/images/mukti/category_rudraksha.jpg"
              alt="Devotee wearing genuine consecrated Himalayan Nepali Rudraksha Mala in sacred courtyard"
              fill
              className="object-cover object-left sm:object-[22%_35%] group-hover:scale-105 transition-transform duration-700 ease-out"
              sizes="(max-width: 1024px) 100vw, 1240px"
            />
            {/* Directional vignette preserving collarbone wear on left, contrast on right */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/60 to-black/30 sm:bg-gradient-to-r sm:from-black/25 sm:via-black/50 sm:to-black/85 z-1 pointer-events-none" />

            {/* Bottom Left "COLLECTION" Tag */}
            <div className="absolute top-4 sm:top-auto sm:bottom-8 left-5 sm:left-10 z-10 text-[10px] sm:text-[11px] font-mono uppercase tracking-[0.28em] text-white/80 select-none">
              MUKTI COLLECTION
            </div>

            {/* Right Aligned Editorial Content */}
            <div className="relative z-10 p-5 sm:p-10 lg:p-14 3xl:p-16 4k:p-20 max-w-md sm:max-w-lg lg:max-w-xl 3xl:max-w-2xl 4k:max-w-3xl space-y-3 sm:space-y-4 4k:space-y-6 text-left mr-0 sm:mr-4 lg:mr-8 4k:mr-12 mt-12 sm:mt-0">
              <h3
                className="text-2xl sm:text-3xl lg:text-4xl 3xl:text-5xl 4k:text-6xl font-normal leading-tight text-white tracking-tight"
                style={{ fontFamily: "var(--font-serif), 'Playfair Display', Georgia, serif" }}
              >
                Rooted in Source.
                <br />
                Honored by Hand.
              </h3>
              <p className="text-xs sm:text-sm 3xl:text-lg 4k:text-[22px] text-stone-200/90 font-sans leading-relaxed 4k:leading-[1.75]">
                Handcrafted genuine Himalayan Nepali Rudraksha, preserving sacred purity and daily devotional grace.
              </p>
              <div className="pt-2 sm:pt-3">
                <span className="inline-block border border-white text-white text-[11px] sm:text-xs 3xl:text-sm 4k:text-base font-mono tracking-[0.24em] uppercase px-6 sm:px-8 3xl:px-10 4k:px-12 py-2.5 sm:py-3 3xl:py-3.5 4k:py-4.5 transition-all duration-300 group-hover:bg-white group-hover:text-black">
                  SHOP NOW
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
