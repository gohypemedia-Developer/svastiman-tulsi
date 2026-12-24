import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CartDrawer } from "@/components/cart/CartDrawer";
import { BottomNav } from "@/components/layout/BottomNav";
import { CartProvider } from "@/context/CartContext";
import { MuktiProductShowcase } from "@/components/mukti/MuktiProductShowcase";
import { MUKTI_CATALOG } from "@/lib/mukti-catalog";
import { CustomerTestimonialsSection } from "@/components/common/CustomerTestimonialsSection";

interface PageProps {
  params: Promise<{
    code: string;
  }>;
}

export async function generateMetadata({ params }: PageProps) {
  const { code } = await params;
  const normalizedSku = code.toUpperCase().replace("-", "");
  const product = MUKTI_CATALOG[normalizedSku] || MUKTI_CATALOG["MKT01"];
  return {
    title: `${product.name} | Mukti Consecrated Artifacts | Svastimān`,
    description: product.description,
  };
}

export default async function MuktiProductPage({ params }: PageProps) {
  const { code } = await params;

  return (
    <CartProvider>
      <div className="min-h-screen flex flex-col bg-[#FAF8F5] text-[#111111]">
        <Navbar />

        {/* Product Showcase (Matching Image 1) */}
        <main className="flex-1">
          <MuktiProductShowcase productSku={code} />

          {/* You May Also Like */}
          <section className="w-full bg-[#F7F5F0] py-14 sm:py-16 px-4 sm:px-8 lg:px-14 border-t border-[#E8DEC8]/70">
            <div className="max-w-7xl mx-auto">
              <h2
                className="font-serif text-2xl sm:text-3xl text-[#122E46] text-center font-normal tracking-wide mb-8 sm:mb-10"
                style={{ fontFamily: "var(--font-serif), 'Playfair Display', Georgia, serif" }}
              >
                You May Also Like
              </h2>
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
                {Object.values(MUKTI_CATALOG)
                  .filter((p) => p.sku !== code.toUpperCase().replace("-", ""))
                  .slice(0, 4)
                  .map((item) => {
                    const href = `/mukti/${item.sku.toLowerCase().replace("mkt", "mkt-")}`;
                    return (
                      <Link
                        key={item.sku}
                        href={href}
                        className="group flex flex-col bg-white border border-[#E8DEC8]/80 rounded-sm overflow-hidden shadow-sm hover:shadow-md transition-shadow"
                      >
                        <div className="relative aspect-square w-full bg-[#F7F5F0] overflow-hidden">
                          <Image
                            src={item.image}
                            alt={item.name}
                            fill
                            unoptimized
                            sizes="(max-width: 640px) 50vw, 25vw"
                            className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
                          />
                        </div>
                        <div className="p-3.5 text-center">
                          <h3
                            className="font-serif text-sm sm:text-[15px] text-[#122E46] group-hover:text-[#7A6242] font-medium truncate mb-1"
                            style={{ fontFamily: "var(--font-serif), 'Playfair Display', Georgia, serif" }}
                          >
                            {item.name}
                          </h3>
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
                      </Link>
                    );
                  })}
              </div>
            </div>
          </section>

          <CustomerTestimonialsSection category="mukti" />
        </main>

        {/* Footer */}
        <Footer />

        {/* Global Cart Slideout Drawer */}
        <CartDrawer />

        {/* Mobile Sticky Bottom Navigation */}
        <BottomNav />
      </div>
    </CartProvider>
  );
}
