"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Plus, Heart } from "lucide-react";
import { useCart } from "@/context/CartContext";

const MIXED_BEST_SELLERS = [
  {
    id: "best-tulsi-t01",
    name: "Tulsi Kanthi Mala 1 Round (T01)",
    category: "Tulsi",
    price: 399,
    originalPrice: 549,
    reviews: 42,
    image: "/images/new_tulsi_v2.jpg",
    href: "/products/tulsi/t-01",
  },
  {
    id: "best-mukti-mkt02",
    name: "Mukti Consecrated Mahamala (MKT02)",
    category: "Mukti",
    name: "Mukhi Consecrated Mahamala (MKT02)",
    category: "Mukhi",
    price: 1499,
    originalPrice: 2199,
    reviews: 28,
    image: "/images/new_mukti.jpg",
    href: "/mukti/mkt-02",
  },
  {
    id: "best-bracelet-b46",
    name: "Amazonite Healing Bracelet (B-46)",
    category: "Bracelet",
    price: 799,
    originalPrice: 1299,
    reviews: 35,
    image: "/images/new_amazonite.jpg",
    href: "/bracelet/b-46",
  },
  {
    id: "best-tulsi-108",
    name: "Vrindavan Tulsi Japa Mala (108 Beads)",
    category: "Tulsi",
    price: 599,
    originalPrice: 999,
    reviews: 31,
    image: "/images/new_tulsi_japa.jpg",
    href: "/products/tulsi/t-02",
  },
  {
    id: "best-mukti-1mukhi",
    name: "1 Mukhi Nepali Rudraksha (MKT01)",
    category: "Mukti",
    price: 2499,
    originalPrice: 3499,
    reviews: 19,
    image: "/images/mukti/products/prod_1_mukhi_silver_silk.jpg",
    href: "/mukti/mkt-01",
  },
  {
    id: "best-bracelet-7chakra",
    name: "7 Chakra Multi-Stone Bracelet",
    category: "Bracelet",
    price: 699,
    originalPrice: 1199,
    reviews: 37,
    image: "/images/new_7chakra.jpg",
    href: "/bracelet/brc-02",
  },
  {
    id: "best-tulsi-rk",
    name: "Tulsi Radha Krishna Kanthi Mala",
    category: "Tulsi",
    price: 549,
    originalPrice: 899,
    reviews: 24,
    image: "/images/new_radha_krishna.jpg",
    href: "/products/tulsi/t-03",
  },
  {
    id: "best-mukti-tulsi",
    name: "Natural Rudraksha & Tulsi Japa Mala",
    category: "Mukti",
    price: 1199,
    originalPrice: 1799,
    reviews: 22,
    image: "/images/new_rudraksha_tulsi.jpg",
    href: "/mukti/mkt-10",
  },
];

export function HomeBestSellersSection() {
  const { addToCart, openCart, toggleWishlist, isInWishlist } = useCart();

  const handleAddToCart = (item: (typeof MIXED_BEST_SELLERS)[number]) => {
    addToCart({
      id: item.id,
      name: item.name,
      price: item.price,
      image: item.image,
    });
    openCart();
  };

  return (
    <section className="w-full bg-[#F7F5F0] py-12 sm:py-16 px-4 sm:px-6 lg:px-8 border-b border-[#E8DEC8]/60">
      <div className="max-w-7xl mx-auto">
        <h2
          className="font-serif text-2xl sm:text-3xl md:text-4xl text-[#122E46] text-center font-normal tracking-wide mb-8 sm:mb-12"
          style={{ fontFamily: "var(--font-serif), 'Playfair Display', Georgia, serif" }}
        >
          Best Sellers
        </h2>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {MIXED_BEST_SELLERS.map((item) => (
            <div
              key={item.id}
              className="flex flex-col bg-white border border-[#E8DEC8]/80 rounded-sm overflow-hidden shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="relative aspect-square w-full bg-[#FAF8F5] overflow-hidden group">
                <Link href={item.href} className="relative block w-full h-full">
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
                      id: item.id,
                      name: item.name,
                      price: item.price,
                      image: item.image,
                    })
                  }
                  aria-label={`Add ${item.name} to wishlist`}
                  className="absolute top-2.5 right-2.5 z-10 w-8 h-8 flex items-center justify-center text-white drop-shadow-[0_1px_4px_rgba(0,0,0,0.6)] hover:scale-110 transition-transform cursor-pointer"
                >
                  <Heart
                    className={`w-4 h-4 stroke-[1.8] ${isInWishlist(item.id) ? "fill-[#B08328] text-[#B08328]" : ""
                      }`}
                  />
                </button>
                <button
                  type="button"
                  onClick={() => handleAddToCart(item)}
                  aria-label={`Add ${item.name} to cart`}
                  className="absolute bottom-2.5 right-2.5 z-10 w-8 h-8 rounded-full bg-[#122E46] text-white hover:bg-[#0C1F30] shadow-md flex items-center justify-center transition-colors cursor-pointer"
                >
                  <Plus className="w-4 h-4 stroke-[2]" />
                </button>
              </div>

              <div className="flex flex-col flex-1 items-center text-center p-3 sm:p-4">
                <Link
                  href={item.href}
                  className="font-serif text-sm sm:text-[15px] text-[#122E46] hover:text-[#7A6242] transition-colors font-medium truncate block w-full mb-2"
                >
                  {item.name}
                </Link>

                <div className="flex items-center justify-center gap-2 text-xs sm:text-sm font-sans">
                  <span className="text-stone-400 line-through">
                    Rs. {item.originalPrice.toFixed(2)}
                  </span>
                  <span className="text-[#122E46] font-semibold">
                    Rs. {item.price.toFixed(2)}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
