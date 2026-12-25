"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ShieldCheck,
  CheckCircle2,
  Hammer,
  Truck,
  Heart,
  Plus,
  ArrowRight,
  Sparkles,
  Sun,
  Compass,
  ChevronDown,
} from "lucide-react";
import { CartProvider, useCart } from "@/context/CartContext";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CartDrawer } from "@/components/cart/CartDrawer";
import { BottomNav } from "@/components/layout/BottomNav";
import { MUKTI_CATALOG } from "@/lib/mukti-catalog";
import { ProductInfoAccordions } from "@/components/products/ProductInfoAccordions";
import { CustomerTestimonialsSection } from "@/components/common/CustomerTestimonialsSection";

const RUDRAKSHA_PRODUCTS = Object.values(MUKTI_CATALOG);

const TRUST_FEATURES = [
  {
    icon: ShieldCheck,
    title: "X-Ray Lab Certified",
    desc: "Digital radiography verified natural chambers",
  },
  {
    icon: CheckCircle2,
    title: "Himalayan Origin",
    desc: "Ethically sourced from Eastern Nepal groves",
  },
  {
    icon: Hammer,
    title: "Hand-Knotted Craft",
    desc: "Traditional Brahmagranthi ties & 925 silver",
  },
  {
    icon: Truck,
    title: "Insured Delivery",
    desc: "Free safe shipping across India",
  },
];

function NewRudrakshaContent() {
  const { addToCart, openCart, toggleWishlist, isInWishlist } = useCart();
  const [showAllProducts, setShowAllProducts] = useState(false);
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F5F0] text-[#122E46] overflow-x-clip">
      <Navbar />

      <main className="flex-1">
        {/* 1. PREMIUM HERO BANNER */}
        <section className="relative w-full min-h-[460px] sm:min-h-[calc(100vh-72px)] flex items-center overflow-hidden bg-[#0B1E33]">
          <Image
            src="/images/new_rudraksha_hero.jpg"
            alt="Rudraksha – The Sacred Beads of Lord Shiva"
            fill
            priority
            unoptimized
            sizes="100vw"
            className="object-cover object-center"
          />

          <div className="relative z-10 w-full px-5 sm:pl-14 sm:pr-8 lg:pl-20 lg:pr-12 pt-24 pb-12 sm:pt-36 sm:pb-16">
            <div className="max-w-2xl space-y-4 sm:space-y-5 text-left">
              <h1
                className="font-serif text-2xl sm:text-4xl lg:text-[46px] font-normal leading-[1.15] tracking-wide text-white uppercase"
                style={{ fontFamily: "var(--font-serif), 'Playfair Display', Georgia, serif" }}
              >
                RUDRAKSHA &ndash; THE SACRED
                <br />
                BEADS OF LORD SHIVA
              </h1>
              <p className="text-sm sm:text-base text-white/95 font-sans leading-relaxed max-w-md">
                Sacred beads of devotion, inner peace, and spiritual discipline.
              </p>

              <div className="pt-2">
                <a
                  href="#rudraksha-products"
                  className="inline-flex items-center justify-center bg-white hover:bg-[#F7F5F0] text-[#122E46] text-xs font-sans font-medium tracking-[0.2em] uppercase px-7 sm:px-8 py-3 sm:py-3.5 transition-colors"
                >
                  SHOP NOW
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* PRODUCTS SECTION */}
        <section id="rudraksha-products" className="w-full bg-[#FAF8F5] py-12 sm:py-16 px-4 sm:px-8 lg:px-14 border-b border-[#E8DEC8]/70">
          <div className="max-w-7xl mx-auto">
            <h2
              className="font-serif text-2xl sm:text-3xl md:text-4xl text-[#122E46] text-left font-normal tracking-wide mb-5"
              style={{ fontFamily: "var(--font-serif), 'Playfair Display', Georgia, serif" }}
            >
              Rudraksha Products
            </h2>

            <div className="flex flex-wrap items-center gap-2 sm:gap-3 mb-8 sm:mb-10">
              {["All", "Mukhi Rudraksha", "Consecrated Mahamala", "Rudraksha Bracelet"].map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    setActiveCategory(cat);
                    setShowAllProducts(false);
                  }}
                  className={`px-5 py-2 rounded-full text-xs sm:text-sm font-sans tracking-wide border transition-all duration-200 cursor-pointer ${activeCategory === cat
                    ? "bg-[#122E46] text-white border-[#122E46] shadow-sm"
                    : "bg-white text-[#122E46] border-[#C5A880]/60 hover:border-[#122E46] hover:bg-[#FAF8F5]"
                    }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
              {[
                ...RUDRAKSHA_PRODUCTS.map((item) => ({
                  id: item.sku,
                  name: item.name,
                  price: item.price,
                  originalPrice: item.originalPrice,
                  image: item.image,
                  href: `/mukti/${item.sku.toLowerCase().replace("mkt", "mkt-")}`,
                  category: item.name.toLowerCase().includes("mala")
                    ? "Consecrated Mahamala"
                    : item.name.toLowerCase().includes("bracelet") || item.name.toLowerCase().includes("silk talisman")
                      ? "Rudraksha Bracelet"
                      : "Mukhi Rudraksha",
                })),
                { id: "R19", name: "Lakshmi Kavach Mala (7+7+Ganesh)", price: 360, image: "/images/mukti/products/prod_7_mukhi_mahalaxmi_silk.jpg", href: "/mukti", category: "Consecrated Mahamala" },
                { id: "R20", name: "Shiv Shakti Mala (6+5+4 Mukhi)", price: 1284, image: "/images/mukti/products/prod_shiva_trishul_talisman_silk.jpg", href: "/mukti", category: "Consecrated Mahamala" },
                { id: "R21", name: "Saraswati Kavach (6+4+5 Mukhi)", price: 94, image: "/images/mukti/products/prod_1_mukhi_silver_silk.jpg", href: "/mukti", category: "Mukhi Rudraksha" },
                { id: "R22", name: "Hanuman Kavach (6+5+11 Mukhi)", price: 1684, image: "/images/mukti/products/prod_1_mukhi_silver_silk.jpg", href: "/mukti", category: "Mukhi Rudraksha" },
                { id: "R23", name: "Buddhi Kavach (7+8+10 Mukhi)", price: 2720, image: "/images/mukti/products/prod_gauri_shankar_silk.jpg", href: "/mukti", category: "Mukhi Rudraksha" },
                { id: "R24", name: "Protection Kavach (9+10+11 Mukhi)", price: 4820, image: "/images/mukti/products/prod_gauri_shankar_silk.jpg", href: "/mukti", category: "Mukhi Rudraksha" },
                { id: "R25", name: "Yuva Kavach (6+5+5 Mukhi)", price: 90, image: "/images/mukti/products/prod_braided_om_rudraksha_silk.jpg", href: "/mukti", category: "Mukhi Rudraksha" },
                { id: "R26", name: "Bal Shakti Kavach (4+5+5 Mukhi)", price: 88, image: "/images/mukti/products/prod_braided_om_rudraksha_silk.jpg", href: "/mukti", category: "Mukhi Rudraksha" },
                { id: "R27", name: "Sade Sati Kavach (7+8+5 Mukhi)", price: 1182, image: "/images/mukti/products/prod_rudraksha_om_bracelet_silk.jpg", href: "/mukti", category: "Rudraksha Bracelet" },
                { id: "R28", name: "Shani Kavach (7+8+5 Mukhi)", price: 1182, image: "/images/mukti/products/prod_rudraksha_om_bracelet_silk.jpg", href: "/mukti", category: "Rudraksha Bracelet" },
                { id: "R29", name: "Swasthya Kavach (3+5+5+3 Mukhi)", price: 506, image: "/images/mukti/products/prod_7chakra_bracelet_silk.jpg", href: "/mukti", category: "Mukhi Rudraksha" },
                { id: "R30", name: "Durga Shakti (9+5+5 Mukhi)", price: 1684, image: "/images/mukti/products/prod_1_mukhi_silver_silk.jpg", href: "/mukti", category: "Mukhi Rudraksha" },
                { id: "R31", name: "Sidhi Bandhan (2+3+5 Mukhi)", price: 134, image: "/images/mukti/products/prod_rudraksha_om_bracelet_silk.jpg", href: "/mukti", category: "Mukhi Rudraksha" },
                { id: "R32", name: "Confidence Kavach (8+5+5 Mukhi)", price: 1084, image: "/images/mukti/products/prod_7chakra_bracelet_silk.jpg", href: "/mukti", category: "Mukhi Rudraksha" },
                { id: "R33", name: "Rudraksha & Rose Quartz (5 Mukhi 10mm)", price: 799, image: "/images/mukti/products/prod_7chakra_bracelet_silk.jpg", href: "/mukti", category: "Rudraksha Bracelet" },
                { id: "R34", name: "Rudraksha & Pyrite (5 Mukhi 10mm)", price: 899, image: "/images/mukti/products/prod_rudraksha_om_bracelet_silk.jpg", href: "/mukti", category: "Rudraksha Bracelet" },
                { id: "R35", name: "Rudraksha & Tiger Eye (5 Mukhi 10mm)", price: 799, image: "/images/mukti/products/prod_tigereye_rudraksha_silk.jpg", href: "/mukti", category: "Rudraksha Bracelet" },
                { id: "R36", name: "Rudraksha & Amethyst (5 Mukhi 10mm)", price: 849, image: "/images/mukti/products/prod_7chakra_bracelet_silk.jpg", href: "/mukti", category: "Rudraksha Bracelet" },
                { id: "R37", name: "Rudraksha & Clear Quartz (5 Mukhi 8mm)", price: 699, image: "/images/mukti/products/prod_braided_om_rudraksha_silk.jpg", href: "/mukti", category: "Rudraksha Bracelet" },
                { id: "R38", name: "Rudraksha & Clear Quartz (5 Mukhi 10mm)", price: 799, image: "/images/mukti/products/prod_braided_om_rudraksha_silk.jpg", href: "/mukti", category: "Rudraksha Bracelet" },
                { id: "R39", name: "5 Mukhi Nepali Rudraksha (20mm)", price: 499, image: "/images/mukti/products/prod_1_mukhi_silver_silk.jpg", href: "/mukti", category: "Mukhi Rudraksha" },
                { id: "R40", name: "5 Mukhi Nepali Rudraksha (12mm)", price: 399, image: "/images/mukti/products/prod_1_mukhi_silver_silk.jpg", href: "/mukti", category: "Mukhi Rudraksha" },
                { id: "R41", name: "5 Mukhi Indonesian Rudraksha (10mm)", price: 299, image: "/images/mukti/products/prod_rudraksha_108_mala_silk.jpg", href: "/mukti", category: "Mukhi Rudraksha" },
                { id: "R42", name: "5 Mukhi Indonesian Rudraksha (8mm)", price: 249, image: "/images/mukti/products/prod_rudraksha_108_mala_silk.jpg", href: "/mukti", category: "Mukhi Rudraksha" },
              ]
                .filter((item) => activeCategory === "All" || item.category === activeCategory)
                .slice(0, showAllProducts ? undefined : 12)
                .map((item) => {
                  const productId = item.id.toLowerCase();
                  return (
                    <div key={item.id} className="group flex flex-col">
                      <div className="relative aspect-[10/11] w-full bg-white rounded-none overflow-hidden mb-3">
                        <Link href={item.href} className="block w-full h-full">
                          <Image
                            src={item.image}
                            alt={item.name}
                            fill
                            unoptimized
                            sizes="(max-width: 640px) 50vw, 25vw"
                            className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
                          />
                        </Link>
                        <button
                          type="button"
                          onClick={() =>
                            toggleWishlist({
                              id: productId,
                              name: item.name,
                              price: item.price,
                              image: item.image,
                            })
                          }
                          aria-label={`Add ${item.name} to wishlist`}
                          className="absolute top-2.5 right-2.5 z-10 w-8 h-8 rounded-full bg-white text-[#122E46] shadow-sm flex items-center justify-center hover:scale-110 transition-transform cursor-pointer"
                        >
                          <Heart
                            className={`w-4 h-4 stroke-[1.8] ${
                              isInWishlist(productId) ? "fill-[#B08328] text-[#B08328]" : ""
                            }`}
                          />
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            addToCart({
                              id: productId,
                              name: item.name,
                              price: item.price,
                              image: item.image,
                            });
                            openCart();
                          }}
                          aria-label={`Add ${item.name} to cart`}
                          className="absolute bottom-2.5 right-2.5 z-10 w-8 h-8 rounded-full bg-[#122E46] text-white hover:bg-[#3B2618] shadow-md flex items-center justify-center transition-colors cursor-pointer"
                        >
                          <Plus className="w-4 h-4 stroke-[2]" />
                        </button>
                      </div>
                      <Link
                        href={item.href}
                        className="font-serif text-sm sm:text-base text-[#122E46] hover:text-[#7A6242] font-normal truncate text-center block"
                        style={{ fontFamily: "var(--font-serif), 'Playfair Display', Georgia, serif" }}
                      >
                        {item.name}
                      </Link>
                      <div className="flex items-center justify-center gap-2 text-xs font-sans mt-1">
                        {"originalPrice" in item && item.originalPrice && (
                          <span className="text-stone-400 line-through">
                            Rs. {item.originalPrice.toFixed(2)}
                          </span>
                        )}
                        <span className="text-[#122E46] font-semibold">
                          Rs. {item.price.toFixed(2)}
                        </span>
                      </div>
                    </div>
                  );
                })}
            </div>

            {!showAllProducts && (
              <div className="mt-10 flex justify-center">
                <button
                  type="button"
                  onClick={() => setShowAllProducts(true)}
                  className="bg-[#122E46] hover:bg-[#3B2618] text-white text-xs font-sans font-medium tracking-[0.2em] uppercase px-8 py-3.5 transition-colors cursor-pointer"
                >
                  Shop More
                </button>
              </div>
            )}
          </div>
        </section>

        {/* YOU MAY ALSO LIKE */}
        <section className="w-full bg-[#F7F5F0] py-14 sm:py-16 px-5 sm:px-8 lg:px-14 border-b border-[#E8DEC8]/70">
          <div className="max-w-7xl mx-auto">
            <h2
              className="font-serif text-2xl sm:text-3xl md:text-4xl text-[#122E46] text-center font-normal tracking-wide mb-8 sm:mb-10"
              style={{ fontFamily: "var(--font-serif), 'Playfair Display', Georgia, serif" }}
            >
              You May Also Like
            </h2>

            <div className="flex gap-4 sm:gap-6 overflow-x-auto pb-4 snap-x snap-mandatory [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              {RUDRAKSHA_PRODUCTS.map((item) => {
                const href = `/mukti/${item.sku.toLowerCase().replace("mkt", "mkt-")}`;
                const productId = item.sku.toLowerCase();
                return (
                  <div
                    key={item.sku}
                    className="shrink-0 w-[230px] sm:w-[265px] lg:w-[calc((100%-72px)/4)] snap-start flex flex-col bg-white border border-[#E8DEC8]/80 rounded-sm overflow-hidden shadow-sm hover:shadow-md transition-shadow"
                  >
                    <div className="relative aspect-square w-full bg-[#F7F5F0] overflow-hidden group">
                      <Link href={href} className="block w-full h-full">
                        <Image
                          src={item.image}
                          alt={item.name}
                          fill
                          unoptimized
                          sizes="(max-width: 640px) 50vw, 25vw"
                          className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
                        />
                      </Link>
                      <button
                        type="button"
                        onClick={() =>
                          toggleWishlist({
                            id: productId,
                            name: item.name,
                            price: item.price,
                            image: item.image,
                          })
                        }
                        aria-label={`Add ${item.name} to wishlist`}
                        className="absolute top-2.5 right-2.5 z-10 w-8 h-8 rounded-full bg-white text-[#122E46] shadow-sm flex items-center justify-center hover:scale-110 transition-transform cursor-pointer"
                      >
                        <Heart
                          className={`w-4 h-4 stroke-[1.8] ${
                            isInWishlist(productId) ? "fill-[#B08328] text-[#B08328]" : ""
                          }`}
                        />
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          addToCart({
                            id: productId,
                            name: item.name,
                            price: item.price,
                            image: item.image,
                          });
                          openCart();
                        }}
                        aria-label={`Add ${item.name} to cart`}
                        className="absolute bottom-2.5 right-2.5 z-10 w-8 h-8 rounded-full bg-[#122E46] text-white hover:bg-[#3B2618] shadow-md flex items-center justify-center transition-colors cursor-pointer"
                      >
                        <Plus className="w-4 h-4 stroke-[2]" />
                      </button>
                    </div>
                    <div className="p-3.5 text-center">
                      <Link
                        href={href}
                        className="font-serif text-sm sm:text-[15px] text-[#122E46] hover:text-[#7A6242] font-medium truncate block mb-1"
                        style={{ fontFamily: "var(--font-serif), 'Playfair Display', Georgia, serif" }}
                      >
                        {item.name}
                      </Link>
                      <div className="flex items-center justify-center gap-2 text-xs font-sans">
                        {item.originalPrice && (
                          <span className="text-stone-400 line-through">
                            Rs. {item.originalPrice.toFixed(2)}
                          </span>
                        )}
                        <span className="text-[#122E46] font-semibold">
                          Rs. {item.price.toFixed(2)}
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 6. FREQUENTLY ASKED QUESTIONS (Boxed Style) */}
        <section className="w-full bg-white py-14 sm:py-16 px-4 sm:px-8 lg:px-14 border-t border-[#E8DEC8]/70">
          <div className="max-w-3xl mx-auto">
            <h2
              className="font-serif text-2xl sm:text-3xl md:text-4xl text-[#122E46] text-center font-normal tracking-wide mb-8 sm:mb-10"
              style={{ fontFamily: "var(--font-serif), 'Playfair Display', Georgia, serif" }}
            >
              Frequently Asked Questions
            </h2>
            <div className="space-y-3">
              {[
                {
                  q: "Delivery and Shipping",
                  a: "Orders are dispatched within 24–48 hours with free insured delivery across India. Tracking details are shared via SMS and email once shipped.",
                },
                {
                  q: "Handling & Care",
                  a: "Keep your Rudraksha away from soap, harsh chemicals, and extreme heat. Lightly oil the beads once a month with natural almond or sesame oil to preserve their texture.",
                },
                {
                  q: "What is the Energising (Pran Pratishta) ritual?",
                  a: "Our Vedic energisation ritual invokes sacred mantras before dispatch so your Rudraksha arrives consecrated and ready for daily wear or japa.",
                },
                {
                  q: "Return and replacement?",
                  a: "We offer a 7-day easy return or replacement for any unused item in its original packaging with the authenticity certificate intact.",
                },
                {
                  q: "Need help? Chat with us",
                  a: "Reach out to our support team via WhatsApp or email for personalized guidance on choosing the right Mukhi Rudraksha.",
                },
              ].map((faq, idx) => {
                const isOpen = openFaqIndex === idx;
                return (
                  <div
                    key={faq.q}
                    className="border border-[#E8DEC8] bg-white px-5 py-4 transition-colors"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                      className="w-full flex items-center gap-4 text-left cursor-pointer"
                    >
                      <Plus
                        className={`w-4 h-4 text-[#B08328] shrink-0 transition-transform duration-200 ${
                          isOpen ? "rotate-45" : ""
                        }`}
                      />
                      <span className="font-sans text-sm sm:text-[15px] text-[#122E46] font-normal">
                        {faq.q}
                      </span>
                    </button>
                    {isOpen && (
                      <p className="mt-3 pl-8 text-xs sm:text-sm text-stone-600 font-sans leading-relaxed">
                        {faq.a}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <CustomerTestimonialsSection category="mukti" />

        {/* 7. SPIRITUAL SIGNIFICANCE */}
        <section className="w-full bg-white py-14 sm:py-18 px-4 sm:px-8 lg:px-14 border-t border-[#E8DEC8]/70">
          <div className="max-w-7xl mx-auto">
            <h2
              className="font-serif text-2xl sm:text-3xl md:text-4xl text-[#14243D] text-center font-normal tracking-wide mb-10"
              style={{ fontFamily: "var(--font-serif), 'Playfair Display', Georgia, serif" }}
            >
              Spiritual Significance
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
              {[
                {
                  icon: Heart,
                  title: "Inner Peace",
                  desc: "Supports emotional balance and a calm, grounded presence in daily life.",
                },
                {
                  icon: Sun,
                  title: "Meditation",
                  desc: "Traditionally used during japa and dhyana to deepen focus and stillness.",
                },
                {
                  icon: Compass,
                  title: "Mental Clarity",
                  desc: "Encourages steady concentration, mindful awareness, and clear intention.",
                },
                {
                  icon: Sparkles,
                  title: "Spiritual Growth",
                  desc: "Honors timeless Vedic discipline and personal devotion.",
                },
              ].map((card) => {
                const Icon = card.icon;
                return (
                  <div
                    key={card.title}
                    className="bg-[#FAF8F5] border border-[#C5A880]/45 p-6 sm:p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#B08328] hover:shadow-md"
                  >
                    <Icon className="w-6 h-6 text-[#B08328] stroke-[1.5] mb-4" />
                    <h3
                      className="font-serif text-lg text-[#14243D] font-normal mb-2"
                      style={{ fontFamily: "var(--font-serif), 'Playfair Display', Georgia, serif" }}
                    >
                      {card.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#14243D]/75 font-sans leading-relaxed">
                      {card.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

      </main>

      {/* 7. EXISTING FOOTER */}
      <Footer />
      <CartDrawer />
      <BottomNav />
    </div>
  );
}

export default function NewRudrakshaPage() {
  return (
    <CartProvider>
      <NewRudrakshaContent />
    </CartProvider>
  );
}
