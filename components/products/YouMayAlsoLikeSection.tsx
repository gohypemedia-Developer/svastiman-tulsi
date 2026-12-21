"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Plus } from "lucide-react";
import { useCart } from "@/context/CartContext";

const RELATED_PRODUCTS = [
  {
    id: "like-tulsi-108",
    name: "Vrindavan Tulsi Japa Mala (108 Beads)",
    price: 599,
    originalPrice: 999,
    image: "/images/new_tulsi_japa.jpg",
    href: "/tulsi",
  },
  {
    id: "like-mukti-mkt02",
    name: "Mukti Consecrated Mahamala (MKT02)",
    price: 1499,
    originalPrice: 2199,
    image: "/images/new_mukti.jpg",
    href: "/mukti",
  },
  {
    id: "like-bracelet-b46",
    name: "Amazonite Healing Bracelet (B-46)",
    price: 799,
    originalPrice: 1299,
    image: "/images/new_amazonite.jpg",
    href: "/bracelet/b-46",
  },
  {
    id: "like-bracelet-7chakra",
    name: "7 Chakra Multi-Stone Bracelet",
    price: 699,
    originalPrice: 1199,
    image: "/images/new_7chakra.jpg",
    href: "/bracelet",
  },
];

export function YouMayAlsoLikeSection() {
  const { addToCart, openCart } = useCart();

  return (
    <section className="w-full bg-[#F7F5F0] py-12 sm:py-16 px-4 sm:px-6 lg:px-8 border-t border-[#E8DEC8]/60">
      <div className="max-w-7xl mx-auto">
        <h2
          className="font-serif text-2xl sm:text-3xl text-[#122E46] text-center font-normal tracking-wide mb-8 sm:mb-10"
          style={{ fontFamily: "var(--font-serif), 'Playfair Display', Georgia, serif" }}
        >
          You May Also Like
        </h2>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {RELATED_PRODUCTS.map((item) => (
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
                  onClick={() => {
                    addToCart({
                      id: item.id,
                      name: item.name,
                      price: item.price,
                      image: item.image,
                    });
                    openCart();
                  }}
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
