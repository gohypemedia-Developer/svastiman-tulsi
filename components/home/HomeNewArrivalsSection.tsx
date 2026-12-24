"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { Star, Plus } from "lucide-react";
import { useCart } from "@/context/CartContext";

const MIXED_NEW_ARRIVALS = [
  {
    id: "tulsi-t01",
    name: "Tulsi Kanthi Mala 1 Round (T01)",
    price: 499,
    originalPrice: 899,
    rating: 4.9,
    reviews: 24,
    image: "/images/new_tulsi.jpg",
    href: "/products/tulsi/t-01",
    badge: "Sale",
  },
  {
    id: "bracelet-b46",
    name: "Amazonite Healing Bracelet (B-46)",
    price: 799,
    originalPrice: 1299,
    rating: 4.8,
    reviews: 17,
    image: "/images/new_amazonite.jpg",
    href: "/bracelet/b-46",
    badge: "Sale",
  },
  {
    id: "mukti-mkt02",
    name: "Mukti Consecrated Mahamala (MKT02)",
    name: "Mukhi Consecrated Mahamala (MKT02)",
    price: 1499,
    originalPrice: 2199,
    rating: 5.0,
    reviews: 12,
    image: "/images/new_mukti.jpg",
    href: "/mukti/mkt-02",
    badge: "Sale",
  },
  {
    id: "bracelet-7chakra",
    name: "7 Chakra Multi-Stone Bracelet",
    price: 699,
    originalPrice: 1199,
    rating: 4.9,
    reviews: 31,
    image: "/images/new_7chakra.jpg",
    href: "/bracelet/brc-02",
    badge: "Sale",
  },
  {
    id: "tulsi-radha-krishna",
    name: "Vrindavan Tulsi Japa Mala (108 Beads)",
    price: 599,
    originalPrice: 999,
    rating: 4.8,
    reviews: 19,
    image: "/images/new_tulsi_japa.jpg",
    href: "/products/tulsi/t-02",
    badge: "Sale",
  },
  {
    id: "mukti-1mukhi",
    name: "1 Mukhi Nepali Rudraksha (MKT01)",
    price: 2499,
    originalPrice: 3499,
    rating: 5.0,
    reviews: 14,
    image: "/images/mukti/products/prod_1_mukhi_silver_silk.jpg",
    href: "/mukti/mkt-01",
    badge: "Sale",
  },
  {
    id: "tulsi-kanthi-2round",
    name: "Tulsi Radha Krishna Kanthi Mala",
    price: 549,
    originalPrice: 899,
    rating: 4.9,
    reviews: 21,
    image: "/images/new_radha_krishna.jpg",
    href: "/products/tulsi/t-03",
    badge: "Sale",
  },
  {
    id: "mukti-amazonite",
    name: "Natural Rudraksha & Tulsi Japa Mala",
    price: 1199,
    originalPrice: 1799,
    rating: 4.8,
    reviews: 16,
    image: "/images/new_rudraksha_tulsi.jpg",
    href: "/mukti/mkt-10",
    badge: "Sale",
  },
];

export function HomeNewArrivalsSection() {
  const { addToCart, openCart } = useCart();
  const trackRef = useRef<HTMLDivElement>(null);
  const isHoveredRef = useRef(false);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    let animId: number;
    let offset = 0;
    let currentSpeed = 1.1;

    const tick = () => {
      const targetSpeed = isHoveredRef.current ? 0.35 : 1.1;
      currentSpeed += (targetSpeed - currentSpeed) * 0.08;
      offset += currentSpeed;

      const halfWidth = track.scrollWidth / 2;
      if (halfWidth > 0 && offset >= halfWidth) {
        offset -= halfWidth;
      }

      track.style.transform = `translate3d(-${offset}px, 0, 0)`;
      animId = requestAnimationFrame(tick);
    };

    animId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(animId);
  }, []);

  const handleAddToCart = (item: (typeof MIXED_NEW_ARRIVALS)[number]) => {
    addToCart({
      id: item.id,
      name: item.name,
      price: item.price,
      image: item.image,
    });
    openCart();
  };

  return (
    <section className="w-full bg-[#F7F5F0] py-12 sm:py-16 border-b border-[#E8DEC8]/60 overflow-hidden">
      <div className="w-full">
        <h2
          className="font-serif text-2xl sm:text-3xl md:text-4xl text-[#122E46] text-center font-normal tracking-wide mb-8 sm:mb-10 px-4"
          style={{ fontFamily: "var(--font-serif), 'Playfair Display', Georgia, serif" }}
        >
          New Arrivals
        </h2>

        <div
          className="w-full overflow-hidden"
          onMouseEnter={() => {
            isHoveredRef.current = true;
          }}
          onMouseLeave={() => {
            isHoveredRef.current = false;
          }}
        >
          <div ref={trackRef} className="flex w-max gap-4 sm:gap-5 will-change-transform">
            {[...MIXED_NEW_ARRIVALS, ...MIXED_NEW_ARRIVALS].map((item, idx) => (
              <div
                key={`${item.id}-${idx}`}
                className="shrink-0 w-[230px] sm:w-[270px] lg:w-[290px] flex flex-col bg-white border border-[#E8DEC8]/80 rounded-sm overflow-hidden shadow-sm hover:shadow-md transition-shadow"
              >
                {/* Product Image */}
                <div className="relative aspect-square w-full bg-[#FAF8F5] overflow-hidden group">
                  <Link href={item.href} className="relative block w-full h-full">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      unoptimized
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
                    />
                  </Link>
                  {item.badge && (
                    <span className="absolute top-2.5 right-2.5 bg-[#B08328] text-white text-[10px] font-sans font-medium tracking-wider uppercase px-2.5 py-0.5 rounded-full pointer-events-none">
                      {item.badge}
                    </span>
                  )}
                  <button
                    type="button"
                    onClick={() => handleAddToCart(item)}
                    aria-label={`Add ${item.name} to cart`}
                    className="absolute bottom-2.5 right-2.5 z-10 w-8 h-8 rounded-full bg-[#122E46] text-white hover:bg-[#0C1F30] shadow-md flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <Plus className="w-4 h-4 stroke-[2]" />
                  </button>
                </div>

                {/* Product Details */}
                <div className="flex flex-col flex-1 items-center text-center p-3 sm:p-4">
                  {/* Rating */}
                  <div className="flex items-center gap-1 mb-2">
                    <div className="flex items-center text-[#B08328]">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 fill-current" />
                      ))}
                    </div>
                    <span className="text-[11px] text-stone-500 font-sans">
                      {item.reviews} reviews
                    </span>
                  </div>

                  {/* Title */}
                  <Link
                    href={item.href}
                    className="font-serif text-sm sm:text-[15px] text-[#122E46] hover:text-[#7A6242] transition-colors font-medium line-clamp-2 mb-2 min-h-[40px] flex items-center justify-center"
                  >
                    {item.name}
                  </Link>

                  {/* Price */}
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
      </div>
    </section>
  );
}
