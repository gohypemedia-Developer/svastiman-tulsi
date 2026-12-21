"use client";

import React, { useState } from "react";

const PRODUCT_ACCORDIONS = [
  {
    q: "Delivery and Shipping",
    a: "Free insured delivery across India. Orders are dispatched within 24–48 hours and typically arrive in 3–5 business days.",
  },
  {
    q: "Handling & Care",
    a: "Keep away from harsh soaps, perfumes, and extreme heat. Wipe gently with a soft dry cloth to preserve natural purity.",
  },
  {
    q: "What is the Energising (Pran Pratishta) ritual?",
    a: "Before wearing, chant your sacred mantra with pure devotion to awaken spiritual alignment and positive intention.",
  },
  {
    q: "Return and replacement?",
    a: "Easy 7-day replacement or return for any damaged or incorrect item in its original packaging.",
  },
  {
    q: "Need help? Chat with us",
    a: "Reach us at concierge@svastiman.com or call +91 9810395588 for any product or order assistance.",
  },
];

export function ProductInfoAccordions() {
  const [openIdx, setOpenIdx] = useState<number | null>(null);

  return (
    <>
      {PRODUCT_ACCORDIONS.map((item, idx) => {
        const isOpen = openIdx === idx;
        return (
          <div key={item.q} className="border-b border-[#E8E2D5] py-3.5">
            <button
              type="button"
              onClick={() => setOpenIdx(isOpen ? null : idx)}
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
    </>
  );
}
