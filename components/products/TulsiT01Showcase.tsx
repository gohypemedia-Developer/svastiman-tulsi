"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Heart,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  X,
  RotateCcw,
  Banknote,
  Truck,
  Award,
} from "lucide-react";
import { useCart } from "@/context/CartContext";

// Product Catalog Data for Best Seller items
interface ProductCatalogItem {
  sku: string;
  name: string;
  price: number;
  image: string;
  gallery: { id: string; label: string; src: string; alt: string }[];
  details: {
    ref: string;
    structure: string;
    beadSize: string;
    material: string;
    pendant: string;
    madeIn: string;
  };
  description: string;
}

const PRODUCT_CATALOG: Record<string, ProductCatalogItem> = {
  T01: {
    sku: "T01",
    name: "Tulsi Radha Krishan Kanthi Mala",
    price: 399,
    image: "/images/new_tulsi_v2.jpg",
    gallery: [
      {
        id: "main",
        label: "Overview",
        src: "/images/new_tulsi_v2.jpg",
        alt: "Tulsi Radha Krishan Kanthi Mala Main View",
      },
      {
        id: "pendant",
        label: "Medallion Detail",
        src: "/images/products/tulsi/t01_pendant_detail.jpg",
        alt: "Close-up of Shri Radha Krishna devotional medallion",
      },
      {
        id: "lock",
        label: "Lock & Knot",
        src: "/images/products/tulsi/t01_lock_knot_detail.jpg",
        alt: "Traditional brass barrel clasp and cotton cord knotting",
      },
      {
        id: "lifestyle",
        label: "Lifestyle",
        src: "/images/products/tulsi/t01_lifestyle.jpg",
        alt: "Devotee wearing Tulsi Kanthi Mala",
      },
    ],
    details: {
      ref: "T01",
      structure: "Single Round",
      beadSize: "2.5mm Round",
      material: "100% Tulsi Wood",
      pendant: "Radha Krishna",
      madeIn: "Vrindavan, Braj",
    },
    description:
      "Revered as Vrinda Devi, Tulsi Ji holds a special place in Vaishnava tradition, deeply cherished by devotees of Lord Krishna. Handcrafted from ethically sourced Vrindavan holy basil heartwood, this sacred Kanthi Mala embodies devotion, purity, and spiritual surrender. Each bead is turned by hand with reverence, strung on unbleached natural cotton cord, and consecrated with a traditional brass barrel clasp and an intricately cast Radha Krishna medallion: sacred daily elegance preserving perpetual connection with the divine.",
  },
  T02: {
    sku: "T02",
    name: "Shri Ram Naam Patta Tulsi Mala",
    price: 449,
    image: "/images/new_tulsi_japa.jpg",
    gallery: [
      {
        id: "main",
        label: "Overview",
        src: "/images/new_tulsi_japa.jpg",
        alt: "Shri Ram Naam Patta Tulsi Mala Main View",
      },
    ],
    details: {
      ref: "T02",
      structure: "Single Round (46 CM)",
      beadSize: "2.5mm Carved Leaf",
      material: "100% Tulsi Wood",
      pendant: "Shri Ram Inscribed Leaf",
      madeIn: "Vrindavan, Braj",
    },
    description:
      "Hand-carved holy basil leaves inscribed with the sacred divine vibrations of Shri Ram Naam, sanctified for spiritual protection, inner composure, and peaceful contemplation. Turned from aged fallen Vrindavan heartwood with revered Vaishnava craftsmanship.",
  },
  T03: {
    sku: "T03",
    name: "Radha Krishna Pendant Tulsi Mala",
    price: 399,
    image: "/images/new_radha_krishna.jpg",
    gallery: [
      {
        id: "main",
        label: "Overview",
        src: "/images/new_radha_krishna.jpg",
        alt: "Radha Krishna Pendant Tulsi Mala Main View",
      },
    ],
    details: {
      ref: "T03",
      structure: "Single Round",
      beadSize: "4.2mm Oval",
      material: "100% Tulsi Wood",
      pendant: "Radha Krishna",
      madeIn: "Vrindavan, Braj",
    },
    description:
      "Smooth oval-cut natural Vrindavan Tulsi beads adorned with an antique medallion depicting Shri Radha Krishna, sanctified for daily devotion, spiritual grace, and deep connection with Braj Dham.",
  },
  T04: {
    sku: "T04",
    name: "Vrindavan Cylindrical Tulsi Mala",
    price: 449,
    image: "/images/products/tulsi/tulsi_04.jpg",
    gallery: [
      {
        id: "main",
        label: "Overview",
        src: "/images/products/tulsi/tulsi_04.jpg",
        alt: "Vrindavan Cylindrical Tulsi Mala Main View",
      },
    ],
    details: {
      ref: "T04",
      structure: "Single Round",
      beadSize: "3mm Cylindrical",
      material: "100% Tulsi Wood",
      pendant: "Barrel Lock",
      madeIn: "Vrindavan, Braj",
    },
    description:
      "Artisan-turned cylindrical heartwood beads offering smooth tactile contemplation and enduring daily sacred wear. Pure, unlacquered Vrindavan holy basil retaining its natural aroma.",
  },
  T05: {
    sku: "T05",
    name: "Natural Round Beads Tulsi Mala",
    price: 499,
    image: "/images/products/tulsi/tulsi_05.jpg",
    gallery: [
      {
        id: "main",
        label: "Overview",
        src: "/images/products/tulsi/tulsi_05.jpg",
        alt: "Natural Round Beads Tulsi Mala Main View",
      },
    ],
    details: {
      ref: "T05",
      structure: "Single Round",
      beadSize: "7.5mm Round",
      material: "100% Tulsi Wood",
      pendant: "Pendants",
      madeIn: "Vrindavan, Braj",
    },
    description:
      "Prominent 7.5mm polished round holy basil beads, unlacquered and naturally fragrant with spiritual serenity. Handcrafted from mature sacred branches in Vrindavan Dham.",
  },
  T06: {
    sku: "T06",
    name: "Traditional Braj Kanthi Mala",
    price: 399,
    image: "/images/products/tulsi/tulsi_06.jpg",
    gallery: [
      {
        id: "main",
        label: "Overview",
        src: "/images/products/tulsi/tulsi_06.jpg",
        alt: "Traditional Braj Kanthi Mala Main View",
      },
    ],
    details: {
      ref: "T06",
      structure: "Single Round",
      beadSize: "4.5mm Round",
      material: "100% Tulsi Wood",
      pendant: "Barrel Clasp",
      madeIn: "Vrindavan, Braj",
    },
    description:
      "Traditional Vaishnava neckwear crafted from sacred fallen Braj wood with a precision brass screw barrel lock. Ideal for daily personal wear and spiritual alignment.",
  },
  T07: {
    sku: "T07",
    name: "Radha Krishna Barrel Lock Tulsi Mala",
    price: 429,
    image: "/images/products/tulsi/tulsi_07.jpg",
    gallery: [
      {
        id: "main",
        label: "Overview",
        src: "/images/products/tulsi/tulsi_07.jpg",
        alt: "Radha Krishna Barrel Lock Tulsi Mala Main View",
      },
    ],
    details: {
      ref: "T07",
      structure: "Single Round",
      beadSize: "3mm Round",
      material: "100% Tulsi Wood",
      pendant: "Barrel Lock",
      madeIn: "Vrindavan, Braj",
    },
    description:
      "Handcrafted with fine 3mm sacred Vrindavan Tulsi beads and a traditional solid brass screw barrel lock, designed for enduring daily devotion and skin contact.",
  },
  T08: {
    sku: "T08",
    name: "Shyam Kund Dark Wood Radha Krishna Mala",
    price: 469,
    image: "/images/products/tulsi/tulsi_08.jpg",
    gallery: [
      {
        id: "main",
        label: "Overview",
        src: "/images/products/tulsi/tulsi_08.jpg",
        alt: "Shyam Kund Dark Wood Radha Krishna Mala Main View",
      },
    ],
    details: {
      ref: "T08",
      structure: "Single Round",
      beadSize: "3.5mm Round",
      material: "100% Mature Tulsi Heartwood",
      pendant: "Radha Krishna Locket",
      madeIn: "Vrindavan, Braj",
    },
    description:
      "Distinctive aged dark heartwood harvested from sanctified Vrindavan groves near Radha Kund and Shyam Kund, naturally seasoned and unlacquered.",
  },
  T09: {
    sku: "T09",
    name: "108 Beads Vrindavan Tulsi Japa Mala",
    price: 699,
    image: "/images/products/tulsi/tulsi_09_japa_beads.jpg",
    gallery: [
      {
        id: "main",
        label: "Overview",
        src: "/images/products/tulsi/tulsi_09_japa_beads.jpg",
        alt: "108 Beads Vrindavan Tulsi Japa Mala Main View",
      },
    ],
    details: {
      ref: "T09",
      structure: "108 Beads + Guru Bead",
      beadSize: "7mm Round",
      material: "100% Natural Tulsi Wood",
      pendant: "Golden Sacred Tassel",
      madeIn: "Vrindavan, Braj",
    },
    description:
      "Consecrated 108+1 counting mala hand-tied with traditional Vedic Brahmagranthi knots between every bead. Designed for daily chanting of the Hare Krishna Maha-Mantra.",
  },
};

const SIZE_OPTIONS = [
  { id: "1-round", label: "1 ROUND" },
  { id: "2-round", label: "2 ROUNDS" },
];

export function TulsiT01Showcase({ productSku = "T01" }: { productSku?: string }) {
  // Normalize SKU: handles "T01", "t01", "t-01", etc.
  const normalizedSku = productSku.toUpperCase().replace("-", "");
  const product = PRODUCT_CATALOG[normalizedSku] || PRODUCT_CATALOG["T01"];

  const [selectedIdx, setSelectedIdx] = useState(0);
  const [selectedSize, setSelectedSize] = useState("1-round");
  const [sizeDropdownOpen, setSizeDropdownOpen] = useState(false);
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false);
  const [added, setAdded] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  // Accordion state: Description and Details open by default (BVLGARI style)
  const [descOpen, setDescOpen] = useState(true);
  const [detailsOpen, setDetailsOpen] = useState(true);
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(null);

  const { addToCart, openCart, isInWishlist, toggleWishlist } = useCart();
  const isSaved = isInWishlist(product.sku);

  const currentSizeObj = SIZE_OPTIONS.find((s) => s.id === selectedSize) || SIZE_OPTIONS[0];

  const handleAddToCart = () => {
    addToCart({
      id: `prod-tulsi-${product.sku.toLowerCase()}`,
      name: `${product.name} (${currentSizeObj.label})`,
      price: product.price,
      originalPrice: product.price + 150,
      image: product.gallery[selectedIdx]?.src || product.image,
    });
    setAdded(true);
    openCart();
    setTimeout(() => setAdded(false), 2400);
  };

  return (
    <div className="w-full bg-[#FAF8F5]">
      {/* ========================================================================= */}
      {/* SECTION 1: LUXURY PRODUCT SHOWCASE (Matching Image 1)                     */}
      {/* ========================================================================= */}
      <section id="product-showcase" className="w-full pt-6 sm:pt-10 3xl:pt-14 4k:pt-18 pb-16 sm:pb-24 3xl:pb-28 4k:pb-36">
        <div className="w-full max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">

          {/* BVLGARI-STYLE 2-COLUMN LUXURY SHOWCASE (50/50 Balanced) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">

            {/* LEFT COLUMN: PRODUCT MEDIA GALLERY (Sticky on scroll) */}
            <div className="lg:col-span-6 lg:sticky lg:top-6 flex flex-col-reverse sm:flex-row gap-3.5 items-start">

              {/* Vertical Thumbnails on Left */}
              <div className="grid grid-cols-4 sm:flex sm:flex-col gap-2.5 w-full sm:w-20 shrink-0">
                {product.gallery.map((view, idx) => {
                  const isActive = selectedIdx === idx;
                  return (
                    <button
                      key={view.id}
                      onClick={() => setSelectedIdx(idx)}
                      className={`relative aspect-square w-full overflow-hidden bg-white transition-all cursor-pointer text-left focus:outline-none ${isActive
                        ? "border-2 border-[#122E46]"
                        : "border border-[#E8E2D5] opacity-75 hover:opacity-100"
                        }`}
                      title={view.label}
                      aria-label={`Select ${view.label}`}
                    >
                      <Image
                        src={view.src}
                        alt={view.alt}
                        fill
                        sizes="150px"
                        className="object-cover object-center"
                      />
                    </button>
                  );
                })}
              </div>

              {/* Clean Main Image Container */}
              <div
                onClick={() => setLightboxOpen(true)}
                className="relative aspect-square max-h-[75vh] w-full flex-1 rounded-none overflow-hidden bg-white border border-[#E8E2D5] cursor-pointer group"
              >
                <Image
                  src={product.gallery[selectedIdx]?.src || product.image}
                  alt={product.gallery[selectedIdx]?.alt || product.name}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover object-center transition-all duration-500 group-hover:scale-[1.02]"
                />

                {product.gallery.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedIdx((prev) => (prev - 1 + product.gallery.length) % product.gallery.length);
                      }}
                      aria-label="Previous image"
                      className="absolute left-3 top-1/2 -translate-y-1/2 z-10 p-1.5 text-white drop-shadow-[0_2px_6px_rgba(0,0,0,0.65)] hover:scale-110 transition-transform cursor-pointer"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedIdx((prev) => (prev + 1) % product.gallery.length);
                      }}
                      aria-label="Next image"
                      className="absolute right-3 top-1/2 -translate-y-1/2 z-10 p-1.5 text-white drop-shadow-[0_2px_6px_rgba(0,0,0,0.65)] hover:scale-110 transition-transform cursor-pointer"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </>
                )}
              </div>
            </div>

            {/* RIGHT COLUMN: PRODUCT INFO & LUXURY HIERARCHY */}
            <div className="lg:col-span-6 flex flex-col space-y-5 sm:space-y-6 pt-1 lg:pt-2">

              {/* 1. TITLE & WISHLIST HEART */}
              <div className="flex items-start justify-between gap-3">
                <h1
                  className="text-2xl sm:text-3xl lg:text-4xl 3xl:text-5xl font-normal tracking-[0.04em] sm:tracking-[0.06em] text-[#122E46] uppercase leading-snug"
                  style={{ fontFamily: "var(--font-serif), 'Playfair Display', Georgia, serif" }}
                >
                  {product.name}
                </h1>

                {/* Wishlist Heart Icon */}
                <button
                  onClick={() =>
                    toggleWishlist({
                      id: `prod-tulsi-${product.sku.toLowerCase()}`,
                      name: product.name,
                      price: product.price,
                      originalPrice: product.price + 150,
                      image: product.image,
                    })
                  }
                  className={`p-2 min-h-[40px] min-w-[40px] rounded-full bg-white shadow-sm flex items-center justify-center transition-colors cursor-pointer ${isSaved ? "text-rose-600" : "text-[#122E46] hover:text-[#B08328]"
                    }`}
                  title={isSaved ? "Remove from Wishlist" : "Add to Wishlist"}
                  aria-label="Wishlist"
                >
                  <Heart className={`w-5 h-5 stroke-[1.5] ${isSaved ? "fill-rose-600" : ""}`} />
                </button>
              </div>

              <div className="flex items-center justify-between gap-4 border-y border-[#E8E2D5] py-3">
                <div className="flex items-baseline gap-2.5 flex-wrap">
                  <span className="text-sm font-sans font-medium text-stone-500">Price :</span>
                  <span className="text-xl sm:text-2xl font-sans font-semibold text-[#122E46]">
                    ₹{product.price.toLocaleString("en-IN")}
                  </span>
                  <span className="text-xs sm:text-sm font-sans font-medium text-amber-600">
                    - {Math.round((150 / (product.price + 150)) * 100)}% off
                  </span>
                </div>
                <div className="flex items-center gap-1 text-sm font-sans font-medium text-[#122E46] shrink-0">
                  <span>4.9</span>
                  <span className="text-amber-500">★</span>
                </div>
              </div>

              {/* 4-ICON TRUST STRIP */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 pt-1 pb-2 border-b border-[#E8E2D5]">
                {[
                  { icon: RotateCcw, label: "Return & Exchange" },
                  { icon: Banknote, label: "Pay on Delivery" },
                  { icon: Truck, label: "Free Delivery" },
                  { icon: Award, label: "Top Brand" },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <div key={item.label} className="flex flex-col items-center text-center gap-1.5">
                      <div className="w-10 h-10 rounded-full bg-stone-100 flex items-center justify-center">
                        <Icon className="w-5 h-5 text-[#122E46] stroke-[1.5]" />
                      </div>
                      <span className="text-[11px] sm:text-xs font-sans text-[#122E46] leading-tight">
                        {item.label}
                      </span>
                    </div>
                  );
                })}
              </div>

              {/* 2. SIZE SELECTOR & FIND YOUR SIZE LINK */}
              <div className="space-y-1.5 pt-1">
                <div className="text-[11px] font-mono uppercase tracking-widest text-stone-500 font-normal">
                  Size
                </div>

                {/* Compact Rectangular Dropdown matching Image 2 */}
                <div className="relative inline-block">
                  <button
                    type="button"
                    onClick={() => setSizeDropdownOpen((prev) => !prev)}
                    className="flex items-center gap-4 px-3.5 py-1.5 border border-[#122E46] bg-white text-xs font-mono uppercase tracking-wider text-[#122E46] cursor-pointer"
                    aria-haspopup="listbox"
                    aria-expanded={sizeDropdownOpen}
                  >
                    <span>{currentSizeObj.label}</span>
                    <ChevronDown className="w-3.5 h-3.5 text-stone-600" />
                  </button>

                  {sizeDropdownOpen && (
                    <div className="absolute top-full left-0 mt-1 bg-white border border-[#E8E2D5] shadow-md z-20 py-1 min-w-[140px]">
                      {SIZE_OPTIONS.map((opt) => (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => {
                            setSelectedSize(opt.id);
                            setSizeDropdownOpen(false);
                          }}
                          className={`w-full px-3 py-2 text-left text-xs font-mono uppercase tracking-wider transition-colors cursor-pointer ${selectedSize === opt.id
                            ? "bg-[#F5F2EB] text-[#122E46] font-semibold"
                            : "text-stone-700 hover:bg-[#FAF8F5]"
                            }`}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {/* Clean "Find your size" link */}
                <button
                  type="button"
                  onClick={() => setSizeGuideOpen(true)}
                  className="ml-4 text-[11px] font-sans text-stone-500 hover:text-[#122E46] transition-colors cursor-pointer underline underline-offset-2 whitespace-nowrap"
                >
                  Find your size
                </button>
              </div>

              {/* 3. PRICE & TAXES */}
              <div className="pt-2 space-y-0.5">
                <div className="text-2xl sm:text-[28px] 3xl:text-3xl 4k:text-4xl font-normal font-sans text-[#122E46] tracking-tight">
                  ₹{product.price.toLocaleString("en-IN")}.00
                </div>
                <div className="text-[11px] font-sans text-stone-500 font-normal">
                  Including Taxes
                </div>
              </div>

              {/* 4. ACTION BUTTONS: ADD TO CART + FAVORITE */}
              <div className="pt-2 pb-5 border-b border-[#E8E2D5]">
                <div className="flex flex-col gap-3 w-full">
                  <button
                    type="button"
                    onClick={handleAddToCart}
                    className="w-full py-4 px-7 rounded-md bg-[#122E46] hover:bg-[#1B3C59] text-white transition-all duration-200 text-sm font-sans font-medium text-center flex items-center justify-center cursor-pointer shadow-xs active:scale-[0.99]"
                  >
                    {added ? "Added to Cart" : "Add to Cart"}
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      toggleWishlist({
                        id: `prod-tulsi-${product.sku.toLowerCase()}`,
                        name: product.name,
                        price: product.price,
                        originalPrice: product.price + 150,
                        image: product.image,
                      })
                    }
                    className="w-full py-4 px-7 rounded-md bg-white border border-[#122E46]/40 text-[#122E46] hover:border-[#122E46] transition-all duration-200 text-sm font-sans font-medium text-center flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <span>{isSaved ? "Favorited" : "Favorite"}</span>
                    <Heart className={`w-4 h-4 stroke-[1.6] ${isSaved ? "fill-rose-600 text-rose-600" : ""}`} />
                  </button>
                </div>
              </div>

              {/* 5. ACCORDION 1: DESCRIPTION ∨ */}
              <div className="border-b border-[#E8E2D5] pb-4">
                <button
                  type="button"
                  onClick={() => setDescOpen((prev) => !prev)}
                  className="w-full flex items-center justify-between text-left text-sm sm:text-base font-mono uppercase tracking-[0.16em] text-[#122E46] font-medium py-3 hover:text-[#7A6242] transition-colors cursor-pointer"
                  aria-expanded={descOpen}
                >
                  <span>Description</span>
                  <ChevronDown
                    className={`w-4 h-4 text-stone-500 transition-transform duration-200 ${descOpen ? "rotate-180" : ""
                      }`}
                  />
                </button>

                {descOpen && (
                  <div className="pt-2 4k:pt-3 text-sm sm:text-[15px] 3xl:text-base 4k:text-lg font-sans text-stone-600 leading-relaxed 4k:leading-[1.75] space-y-2">
                    <p>{product.description}</p>
                    <p className="text-xs sm:text-sm text-[#122E46] font-medium">
                      100% Natural Vrindavan Tulsi Wood • Handcrafted • Authenticity Certified
                    </p>
                  </div>
                )}
              </div>

              {/* 6. ACCORDION 2: DETAILS ∨ */}
              <div className="border-b border-[#E8E2D5] pb-4">
                <button
                  type="button"
                  onClick={() => setDetailsOpen((prev) => !prev)}
                  className="w-full flex items-center justify-between text-left text-sm sm:text-base 3xl:text-lg 4k:text-xl font-mono uppercase tracking-[0.16em] text-[#122E46] font-medium py-3 hover:text-[#7A6242] transition-colors cursor-pointer"
                  aria-expanded={detailsOpen}
                >
                  <span>Details</span>
                  <ChevronDown
                    className={`w-4 h-4 text-stone-500 transition-transform duration-200 ${detailsOpen ? "rotate-180" : ""
                      }`}
                  />
                </button>

                {detailsOpen && (
                  <div className="pt-4 4k:pt-6 grid grid-cols-2 sm:grid-cols-3 gap-y-4 sm:gap-y-5 4k:gap-y-7 gap-x-3 sm:gap-x-4 4k:gap-x-6 text-sm sm:text-[15px] 3xl:text-base 4k:text-lg font-sans">
                    {/* Row 1 */}
                    <div>
                      <span className="text-[10px] font-mono uppercase tracking-wider text-stone-400 block mb-1 font-normal">
                        Ref.
                      </span>
                      <span className="text-[#122E46] font-normal">{product.details.ref}</span>
                    </div>

                    <div>
                      <span className="text-[10px] font-mono uppercase tracking-wider text-stone-400 block mb-1 font-normal">
                        Structure
                      </span>
                      <span className="text-[#122E46] font-normal">{product.details.structure}</span>
                    </div>

                    <div>
                      <span className="text-[10px] font-mono uppercase tracking-wider text-stone-400 block mb-1 font-normal">
                        Bead Size
                      </span>
                      <span className="text-[#122E46] font-normal">{product.details.beadSize}</span>
                    </div>

                    {/* Row 2 */}
                    <div>
                      <span className="text-[10px] font-mono uppercase tracking-wider text-stone-400 block mb-1 font-normal">
                        Material
                      </span>
                      <span className="text-[#122E46] font-normal">{product.details.material}</span>
                    </div>

                    <div>
                      <span className="text-[10px] font-mono uppercase tracking-wider text-stone-400 block mb-1 font-normal">
                        Pendant
                      </span>
                      <span className="text-[#122E46] font-normal">{product.details.pendant}</span>
                    </div>

                    <div>
                      <span className="text-[10px] font-mono uppercase tracking-wider text-stone-400 block mb-1 font-normal">
                        Made In
                      </span>
                      <span className="text-[#122E46] font-normal">{product.details.madeIn}</span>
                    </div>
                  </div>
                )}
              </div>

              {/* 7. ADDITIONAL INFO ACCORDIONS */}
              {[
                {
                  q: "Delivery and Shipping",
                  a: "Free insured delivery across India. Orders are dispatched within 24–48 hours and typically arrive in 3–5 business days.",
                },
                {
                  q: "Handling & Care",
                  a: "Keep away from harsh soaps, perfumes, and extreme heat. Wipe gently with a soft dry cloth to preserve the natural Tulsi wood.",
                },
                {
                  q: "What is the Energising (Pran Pratishta) ritual?",
                  a: "Before wearing, chant 'Om Namo Bhagavate Vasudevaya' or the Maha Mantra with pure devotion to awaken spiritual alignment.",
                },
                {
                  q: "Return and replacement?",
                  a: "Easy 7-day replacement or return for any damaged or incorrect item in its original packaging.",
                },
                {
                  q: "Need help? Chat with us",
                  a: "Reach us at concierge@svastiman.com or call +91 9810395588 for any product or order assistance.",
                },
              ].map((item, idx) => {
                const isOpen = openFaqIdx === idx;
                return (
                  <div key={item.q} className="border-b border-[#E8E2D5] py-3.5">
                    <button
                      type="button"
                      onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                      className="w-full flex items-center justify-between text-left text-sm sm:text-[15px] font-sans font-medium text-[#122E46] cursor-pointer"
                    >
                      <span>{item.q}</span>
                      <span className="text-lg font-light text-stone-500 ml-3">
                        {isOpen ? "−" : "+"}
                      </span>
                    </button>
                    {isOpen && (
                      <p className="pt-2 text-xs sm:text-sm text-stone-600 font-sans leading-relaxed">
                        {item.a}
                      </p>
                    )}
                  </div>
                );
              })}

            </div>
          </div>
        </div>
      </section>

      {/* Sizing Modal */}
      {sizeGuideOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSizeGuideOpen(false)}
        >
          <div
            className="relative max-w-md w-full bg-[#FAF8F5] rounded-none border border-[#E8E2D5] p-6 shadow-2xl space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[#E8E2D5] pb-3">
              <h3 className="font-serif text-lg font-normal text-[#122E46] uppercase tracking-wide">
                Tulsi Mala Sizing
              </h3>
              <button
                onClick={() => setSizeGuideOpen(false)}
                className="p-1 text-stone-600 hover:text-black cursor-pointer"
                aria-label="Close modal"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-3 text-xs text-stone-600 font-sans leading-relaxed">
              <div>
                <strong className="text-[#122E46] block mb-0.5">1 Round (18–20 Inches)</strong>
                <p>Standard neck wear resting at the collarbone. Single sacred strand with secure brass barrel clasp.</p>
              </div>

              <div>
                <strong className="text-[#122E46] block mb-0.5">2 Rounds (36 Inches)</strong>
                <p>Extended length designed to loop twice in the traditional Braj temple style.</p>
              </div>
            </div>

            <button
              onClick={() => setSizeGuideOpen(false)}
              className="w-full py-2.5 bg-[#122E46] text-[#FAF8F5] text-xs font-mono uppercase tracking-wider cursor-pointer hover:bg-[#1B3C59] transition-colors"
            >
              Close
            </button>
          </div>
        </div>
      )}

      {/* Lightbox / Zoom Modal */}
      {lightboxOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4"
          onClick={() => setLightboxOpen(false)}
        >
          <div className="relative max-w-3xl max-h-[85vh] w-full aspect-square bg-black overflow-hidden">
            <Image
              src={product.gallery[selectedIdx]?.src || product.image}
              alt={product.gallery[selectedIdx]?.alt || product.name}
              fill
              className="object-contain"
            />
            <button
              onClick={() => setLightboxOpen(false)}
              className="absolute top-4 right-4 text-white bg-white/20 hover:bg-white/40 rounded-full w-9 h-9 flex items-center justify-center transition-colors cursor-pointer text-sm"
              aria-label="Close zoom view"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
