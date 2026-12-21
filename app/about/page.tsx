"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CartDrawer } from "@/components/cart/CartDrawer";
import { BottomNav } from "@/components/layout/BottomNav";
import { CartProvider } from "@/context/CartContext";

const HERO_WORDS = [
  "We",
  "Don't",
  "Sell",
  "Spirituality.",
  "We",
  "Help",
  "You",
  "Understand",
  "It.",
];

const TRADITIONS = [
  {
    title: "TULSI",
    image: "/images/about_tulsi.jpg",
    alt: "Authentic Vrindavan Tulsi wooden mala beads",
    href: "/tulsi",
  },
  {
    title: "RUDRAKSHA",
    image: "/images/about_rudraksha.jpg",
    alt: "Detailed macro photograph of authentic Rudraksha bead",
    href: "/mukti",
  },
  {
    title: "CRYSTALS",
    image: "/images/about_crystals.jpg",
    alt: "Natural gemstone crystals and crystal bracelet",
    href: "/bracelet",
  },
];

function useInView(threshold = 0.2) {
  const ref = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);

  return { ref, visible };
}

export default function AboutPage() {
  const [loaded, setLoaded] = useState(false);
  const [scrollY, setScrollY] = useState(0);

  const story = useInView(0.2);
  const traditions = useInView(0.15);
  const purpose = useInView(0.2);
  const statement = useInView(0.25);

  useEffect(() => {
    const timer = setTimeout(() => setLoaded(true), 80);
    const handleScroll = () => setScrollY(window.scrollY);

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      clearTimeout(timer);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <CartProvider>
      <div className="min-h-screen flex flex-col bg-[#F7F5F0] text-[#122E46] motion-reduce:transition-none">
        <Navbar />

        <main className="flex-1">
          {/* 1. HERO SECTION — Cinematic Reveal */}
          <section className="relative w-full h-[88vh] min-h-[540px] flex items-center justify-start overflow-hidden bg-[#F7F5F0]">
            <div
              className="absolute inset-0 will-change-transform motion-reduce:transform-none"
              style={{
                transform: `translate3d(0, ${Math.min(scrollY * 0.16, 110)}px, 0) scale(${loaded ? 1.07 : 1
                  })`,
                transition: "transform 9s cubic-bezier(0.22, 1, 0.36, 1)",
              }}
            >
              <Image
                src="/images/about_hero.jpg"
                alt="Tulsi leaves, Rudraksha beads and natural crystals on warm beige surface"
                fill
                priority
                unoptimized
                sizes="100vw"
                className="object-cover object-center"
              />
            </div>

            {/* Subtle top gradient so white navbar text is clearly visible */}
            <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-black/55 via-black/25 to-transparent z-10 pointer-events-none" />

            <div className="relative z-20 w-full px-6 sm:px-12 lg:px-16">
              <h1
                className="font-serif text-2xl sm:text-4xl md:text-5xl lg:text-[54px] text-[#122E46] font-normal leading-[1.15] max-w-2xl mb-5 flex flex-wrap gap-x-2.5 gap-y-1"
                style={{ fontFamily: "var(--font-serif), 'Playfair Display', Georgia, serif" }}
              >
                {HERO_WORDS.map((word, index) => (
                  <span
                    key={`${word}-${index}`}
                    className={`inline-block transition-all duration-700 ease-out motion-reduce:transition-none ${loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
                      }`}
                    style={{ transitionDelay: `${index * 85}ms` }}
                  >
                    {word}
                  </span>
                ))}
              </h1>

              <p
                className={`text-sm sm:text-base md:text-lg text-[#122E46]/85 font-sans font-normal leading-relaxed max-w-lg transition-all duration-1000 ease-out motion-reduce:transition-none ${loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-3"
                  }`}
                style={{ transitionDelay: "820ms" }}
              >
                Because spirituality was never meant to be sold. It was meant to be experienced.
              </p>
            </div>
          </section>

          {/* 2. OUR STORY SECTION — Editorial Image Reveal */}
          <section
            ref={story.ref}
            id="story"
            className="py-14 sm:py-20 lg:py-24 px-6 sm:px-12 lg:px-16 bg-[#F7F5F0]"
          >
            <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-16 items-center">
              <div className="md:col-span-5 flex justify-center md:justify-start">
                <div
                  className="relative aspect-square w-full max-w-[380px] overflow-hidden bg-[#FAF8F5] border border-[#E8E2D5] shadow-xs transition-[clip-path] duration-1000 ease-out motion-reduce:transition-none"
                  style={{
                    clipPath: story.visible ? "inset(0% 0% 0% 0%)" : "inset(100% 0% 0% 0%)",
                  }}
                >
                  <Image
                    src="/images/about_story.jpg"
                    alt="Authentic Rudraksha and Tulsi mala beads on natural linen"
                    fill
                    unoptimized
                    sizes="(max-width: 768px) 380px, 420px"
                    className={`object-cover object-center transition-transform duration-1000 ease-out ${story.visible ? "scale-100" : "scale-110"
                      }`}
                  />
                </div>
              </div>

              <div className="md:col-span-7 space-y-5">
                <h2
                  className={`font-serif text-2xl sm:text-3xl lg:text-4xl font-normal text-[#122E46] leading-tight transition-all duration-700 ease-out ${story.visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
                    }`}
                  style={{ fontFamily: "var(--font-serif), 'Playfair Display', Georgia, serif" }}
                >
                  A Story Rooted <span className="italic">in Tradition.</span>
                </h2>

                <div
                  className={`space-y-4 text-sm sm:text-base md:text-lg text-stone-600 font-sans leading-relaxed transition-all duration-700 ease-out ${story.visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"
                    }`}
                  style={{ transitionDelay: "200ms" }}
                >
                  <p>
                    Svastiman was born from a simple thought: sacred things deserve understanding,
                    respect and authenticity.
                  </p>
                  <p>
                    In a world where everything is becoming a trend, we believe some traditions
                    should remain rooted in their original meaning.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* 3. THE TRADITIONS SECTION */}
          <section
            ref={traditions.ref}
            className="py-10 sm:py-14 px-6 sm:px-12 lg:px-16 bg-white border-t border-[#E8E2D5]"
          >
            <div className="max-w-5xl mx-auto">
              <div
                className={`text-center max-w-2xl mx-auto mb-8 sm:mb-10 transition-all duration-700 ease-out ${traditions.visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
                  }`}
              >
                <h2
                  className="font-serif text-2xl sm:text-3xl lg:text-4xl font-normal text-[#122E46] tracking-tight"
                  style={{ fontFamily: "var(--font-serif), 'Playfair Display', Georgia, serif" }}
                >
                  Every Element Carries a Story.
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8">
                {TRADITIONS.map((item, idx) => (
                  <Link
                    key={item.title}
                    href={item.href}
                    className={`group block transition-all duration-700 ease-out ${traditions.visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
                      }`}
                    style={{ transitionDelay: `${idx * 150}ms` }}
                  >
                    <div className="relative aspect-square w-full rounded-[1px] overflow-hidden bg-[#FAF8F5] shadow-sm mb-3">
                      <Image
                        src={item.image}
                        alt={item.alt}
                        fill
                        unoptimized
                        sizes="(max-width: 640px) 100vw, 33vw"
                        className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                    </div>
                    <h3
                      className="font-serif text-sm sm:text-base tracking-[0.18em] text-[#122E46] group-hover:text-[#7A6242] transition-colors font-medium"
                      style={{ fontFamily: "var(--font-serif), 'Playfair Display', Georgia, serif" }}
                    >
                      {item.title}
                    </h3>
                  </Link>
                ))}
              </div>
            </div>
          </section>

          {/* 4. OUR PURPOSE SECTION */}
          <section
            ref={purpose.ref}
            className="relative w-full min-h-[420px] sm:min-h-[500px] flex items-center justify-center overflow-hidden bg-[#122E46]"
          >
            <Image
              src="/images/about_purpose.jpg"
              alt="Peaceful Vrindavan-inspired Tulsi setting"
              fill
              unoptimized
              sizes="100vw"
              className="object-cover object-center"
            />
            <div className="absolute inset-0 bg-black/45 z-10 pointer-events-none" />

            <div
              className={`relative z-20 max-w-3xl mx-auto px-6 sm:px-10 text-center text-white transition-all duration-1000 ease-out ${purpose.visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
                }`}
            >
              <h2
                className="font-serif text-2xl sm:text-4xl lg:text-5xl font-normal leading-tight mb-4 drop-shadow-[0_4px_16px_rgba(0,0,0,0.6)]"
                style={{ fontFamily: "var(--font-serif), 'Playfair Display', Georgia, serif" }}
              >
                Bringing Traditions Closer to Everyday Life.
              </h2>
              <p className="text-sm sm:text-base md:text-lg text-white/95 font-sans leading-relaxed max-w-2xl mx-auto drop-shadow-[0_2px_10px_rgba(0,0,0,0.7)]">
                We are here to bring these traditions closer to everyday life through carefully
                selected products, meaningful knowledge and thoughtful guidance.
              </p>
            </div>
          </section>

          {/* 5. FINAL BRAND STATEMENT */}
          <section
            ref={statement.ref}
            className="py-7 sm:py-9 px-6 sm:px-12 bg-[#122E46] text-white text-center"
          >
            <div
              className={`max-w-3xl mx-auto transition-all duration-1000 ease-out ${statement.visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
                }`}
            >
              <p
                className="font-serif text-lg sm:text-xl lg:text-2xl text-white italic font-normal leading-snug"
                style={{ fontFamily: "var(--font-serif), 'Playfair Display', Georgia, serif" }}
              >
                &ldquo;Not Just Something You Wear. Something You Understand.&rdquo;
              </p>
            </div>
          </section>
        </main>

        <Footer />
        <CartDrawer />
        <BottomNav />
      </div>
    </CartProvider>
  );
}
