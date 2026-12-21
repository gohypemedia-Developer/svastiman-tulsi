"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";

const COLLECTIONS = [
  {
    title: "Tulsi Kanthi Mala",
    count: "12 items",
    image: "/images/hero_tulsi.jpg",
    href: "/tulsi",
  },
  {
    title: "Rudraksha Malas",
    count: "9 items",
    image: "/images/hero_mukti.jpg",
    href: "/mukti",
  },
  {
    title: "Sacred Bracelets",
    count: "9 items",
    image: "/images/hero_bracelet.jpg",
    href: "/bracelet",
  },
  {
    title: "7 Chakra Energy",
    count: "8 items",
    image: "/images/bracelets/bracelet_7chakra.jpg",
    href: "/bracelet",
  },
  {
    title: "Amazonite Collection",
    count: "6 items",
    image: "/images/bracelets/bracelet_amazonite.jpg",
    href: "/bracelet/b-46",
  },
  {
    title: "Sacred Packaging",
    count: "4 items",
    image: "/images/category_box.jpg",
    href: "/products",
  },
];

export function ShopByCollectionSection() {
  return (
    <section id="shop-by-collection" className="w-full bg-[#F7F5F0] py-14 sm:py-20 px-4 sm:px-8 lg:px-14 border-b border-[#E8DEC8]/60">
      <div className="max-w-7xl mx-auto">
        <h2
          className="font-serif text-2xl sm:text-3xl md:text-4xl text-[#122E46] text-center font-normal tracking-wide mb-10 sm:mb-14"
          style={{ fontFamily: "var(--font-serif), 'Playfair Display', Georgia, serif" }}
        >
          Shop by Collection
        </h2>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6 sm:gap-8">
          {COLLECTIONS.map((item) => (
            <Link
              key={item.title}
              href={item.href}
              className="group flex flex-col items-center text-center"
            >
              <div className="relative w-32 h-32 sm:w-36 sm:h-36 lg:w-40 lg:h-40 rounded-full overflow-hidden bg-white shadow-sm border border-[#E8DEC8] mb-4 transition-transform duration-300 group-hover:scale-105">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  unoptimized
                  sizes="160px"
                  className="object-cover object-center"
                />
              </div>
              <h3 className="font-serif text-sm sm:text-base text-[#122E46] group-hover:text-[#7A6242] transition-colors font-medium">
                {item.title}
              </h3>
              <span className="text-xs text-stone-500 mt-0.5 font-sans">
                {item.count}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
