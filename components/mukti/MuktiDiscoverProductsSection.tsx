"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Heart, Plus } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { MUKTI_CATALOG } from "@/lib/mukti-catalog";

const RUDRAKSHA_PRODUCTS = Object.values(MUKTI_CATALOG);

const EXTRA_RUDRAKSHA_PRODUCTS = [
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
];

export function MuktiDiscoverProductsSection() {
  const { addToCart, openCart, toggleWishlist, isInWishlist } = useCart();
  const [showAllProducts, setShowAllProducts] = useState(false);
  const [activeCategory, setActiveCategory] = useState<string>("All");

  const allProducts = [
    ...RUDRAKSHA_PRODUCTS.map((item) => ({
      id: item.sku,
      name: item.name,
      price: item.price,
      originalPrice: item.originalPrice,
      image: item.image,
      href: `/mukti/${item.sku.toLowerCase().replace("mkt", "mkt-")}`,
      category: item.name.toLowerCase().includes("mala")
        ? "Consecrated Mahamala"
        : item.name.toLowerCase().includes("bracelet") ||
          item.name.toLowerCase().includes("silk talisman")
        ? "Rudraksha Bracelet"
        : "Mukhi Rudraksha",
    })),
    ...EXTRA_RUDRAKSHA_PRODUCTS,
  ];

  const filteredProducts = allProducts.filter(
    (item) => activeCategory === "All" || item.category === activeCategory
  );

  return (
    <section
      id="discover-our-products"
      className="w-full bg-[#FAF8F5] py-14 sm:py-16 px-5 sm:px-8 lg:px-14 border-b border-[#E8DEC8]/70"
    >
      <div className="max-w-7xl mx-auto">
        <h2
          className="font-serif text-2xl sm:text-3xl md:text-4xl text-[#122E46] text-left font-normal tracking-wide mb-5"
          style={{ fontFamily: "var(--font-serif), 'Playfair Display', Georgia, serif" }}
        >
          Rudraksha Products
        </h2>

        <div className="flex flex-wrap items-center gap-2 sm:gap-3 mb-8 sm:mb-10">
          {["All", "Mukhi Rudraksha", "Consecrated Mahamala", "Rudraksha Bracelet"].map(
            (cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setActiveCategory(cat);
                  setShowAllProducts(false);
                }}
                className={`px-5 py-2 rounded-full text-xs sm:text-sm font-sans tracking-wide border transition-all duration-200 cursor-pointer ${
                  activeCategory === cat
                    ? "bg-[#122E46] text-white border-[#122E46] shadow-sm"
                    : "bg-white text-[#122E46] border-[#C5A880]/60 hover:border-[#122E46] hover:bg-[#FAF8F5]"
                }`}
              >
                {cat}
              </button>
            )
          )}
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {filteredProducts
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
                    {"originalPrice" in item && typeof item.originalPrice === "number" && (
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

        {!showAllProducts && filteredProducts.length > 12 && (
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
  );
}
