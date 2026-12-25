"use client";

import React from "react";
import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CartDrawer } from "@/components/cart/CartDrawer";
import { BottomNav } from "@/components/layout/BottomNav";
import { CartProvider } from "@/context/CartContext";

export default function RefundPolicyPage() {
  return (
    <CartProvider>
      <div className="min-h-screen flex flex-col bg-[#F2F5F9] text-[#122E46] overflow-x-clip">
        <Navbar />

        <main
          className="flex-1 relative bg-cover bg-center bg-no-repeat bg-scroll md:bg-fixed"
          style={{
            backgroundImage: "url('/images/privacy_bg.jpg')",
          }}
        >
          {/* Subtle light veil so dark navy text remains effortless to read */}
          <div className="absolute inset-0 bg-white/45 pointer-events-none" />

          <article className="relative z-10 max-w-5xl mx-auto px-5 sm:px-10 lg:px-14 pt-12 sm:pt-16 md:pt-20 pb-20 lg:pb-28 space-y-8 text-[#122E46] break-words">
            {/* Title & Metadata */}
            <header className="space-y-3 border-b border-[#122E46]/15 pb-8">
              <h1
                className="font-serif text-4xl sm:text-5xl md:text-[56px] text-[#122E46] font-normal tracking-tight leading-tight"
                style={{ fontFamily: "var(--font-serif), 'Playfair Display', Georgia, serif" }}
              >
                Refund Policy
              </h1>
              <p className="text-sm sm:text-base font-sans text-[#122E46]/80 font-medium">
                Svastiman Spiritual Private Limited (brand: Svastiman) &middot; svastiman.com
              </p>
              <p className="text-xs sm:text-sm font-sans text-[#122E46]/70">
                Effective date: 1 October 2026 | Last updated: 1 October 2026
              </p>
            </header>

            {/* Opening Statements */}
            <div className="space-y-4 text-sm sm:text-[15.5px] font-sans leading-relaxed text-[#122E46]/90">
              <p className="italic text-[#122E46]">
                Every rudraksha, every tulsi bead and every gemstone carries a quiet memory of the hands that touched it and the heart that wore it, for sacred pieces absorb the energy of the one they rest with. To honour the purity of each piece, and of the person who would receive it next, Svastiman never re-sells or re-ships a returned item. What is sent to you is meant for you alone.
              </p>
              <p>
                Thank you for choosing Svastiman. This page explains when you are eligible for a refund, how much is refunded, how it reaches you, and how long it takes. It also covers order cancellations. When a return is accepted in the first place is explained in our{" "}
                <Link href="/return-policy" className="underline hover:text-[#B08328]">
                  Return Policy
                </Link>
                .
              </p>
              <p>
                This policy is offered by Svastiman Spiritual Private Limited. It is in addition to, and does not limit, your rights under the Consumer Protection Act, 2019 and the Consumer Protection (E-Commerce) Rules, 2020.
              </p>
            </div>

            {/* 1. At a glance */}
            <section className="space-y-3 text-sm sm:text-[15.5px] font-sans leading-relaxed text-[#122E46]/90">
              <h2 className="text-lg sm:text-xl font-sans font-semibold text-[#122E46]">
                1. At a glance
              </h2>
              <ul className="list-disc pl-5 space-y-2">
                <li>Cancel free of charge before dispatch and receive a full refund.</li>
                <li>If something goes wrong on our side, you receive the full amount you paid, including shipping and COD charges.</li>
                <li>Refunds are started within 5&ndash;7 business days of approval (within 2 business days for cancellations).</li>
                <li>Prepaid orders are refunded to the original payment method. Cash on Delivery (COD) orders are refunded by bank transfer or UPI.</li>
                <li>Store credit is only ever your choice. It is never forced on you.</li>
                <li>No refunds for size, quality preference, change of mind, natural variation, or spiritual or astrological results.</li>
              </ul>
            </section>

            {/* 2. When you are eligible for a refund */}
            <section className="space-y-3 text-sm sm:text-[15.5px] font-sans leading-relaxed text-[#122E46]/90">
              <h2 className="text-lg sm:text-xl font-sans font-semibold text-[#122E46]">
                2. When you are eligible for a refund
              </h2>
              <p>You are eligible for a refund when:</p>
              <ul className="list-disc pl-5 space-y-2">
                <li>Your return claim is accepted under our Return Policy (damaged package, broken or defective item, wrong item, inappropriate item, missing item, or an empty or tampered parcel), and you choose a refund instead of a replacement, or a replacement is not available.</li>
                <li>You cancel your order before it is dispatched (see Section 3).</li>
                <li>We cancel your order, for example because an item is out of stock or cannot be delivered to your pin code.</li>
                <li>Your order is lost in transit: the courier confirms the parcel is lost, or it has not reached you within 7 days after the estimated delivery date and cannot be traced. You can choose a fresh dispatch or a full refund.</li>
                <li>Your order shows as delivered but you did not receive it: tell us within 48 hours. We will investigate with our courier and, if the parcel cannot be traced to you, send a fresh dispatch or a full refund.</li>
                <li>You were charged twice or charged more than the order amount: we refund the extra amount.</li>
              </ul>
              <p>
                You are not eligible for a refund for the reasons listed in Section 6 of our Return Policy, including size, quality preference, change of mind, natural variation, damage after delivery, or not experiencing a spiritual or astrological benefit.
              </p>
              <p>
                <strong className="font-semibold text-[#122E46]">Certificates of authenticity:</strong> certificates provided with our products are issued by independent third-party laboratories, which may differ from product to product. Each laboratory is solely responsible for its findings, and Svastiman Spiritual Private Limited is not liable for any error or misconduct by a laboratory in issuing a certificate. A dispute about a certificate&apos;s findings is not grounds for a refund and should be raised directly with the issuing laboratory named on the certificate. This does not affect your rights for a wrong, damaged or defective item, or your rights under Indian consumer law.
              </p>
            </section>

            {/* 3. Cancellations */}
            <section className="space-y-3 text-sm sm:text-[15.5px] font-sans leading-relaxed text-[#122E46]/90">
              <h2 className="text-lg sm:text-xl font-sans font-semibold text-[#122E46]">
                3. Cancellations
              </h2>
              <ul className="list-disc pl-5 space-y-2">
                <li>
                  <strong className="font-semibold text-[#122E46]">Before dispatch:</strong> you can cancel any order, prepaid or COD, by writing to{" "}
                  <a href="mailto:support@svastiman.com" className="underline hover:text-[#B08328]">
                    support@svastiman.com
                  </a>{" "}
                  or WhatsApp +91 98103 95588 with your order number. There is no cancellation fee, and a prepaid order is refunded in full.
                </li>
                <li>
                  <strong className="font-semibold text-[#122E46]">After dispatch:</strong> the order can no longer be cancelled. Once it is delivered, our Return Policy applies.
                </li>
                <li>Energised, blessed or personalised orders can be cancelled free of charge until work on them has begun. We will tell you when that is at the time of ordering.</li>
                <li>
                  <strong className="font-semibold text-[#122E46]">If we cancel:</strong> we will tell you promptly and refund the full amount, with no deduction.
                </li>
              </ul>
            </section>

            {/* 4. How much is refunded */}
            <section className="space-y-4 text-sm sm:text-[15.5px] font-sans leading-relaxed text-[#122E46]/90">
              <h2 className="text-lg sm:text-xl font-sans font-semibold text-[#122E46]">
                4. How much is refunded
              </h2>
              <div className="overflow-x-auto border border-[#122E46]/15 bg-white/60 backdrop-blur-xs">
                <table className="w-full text-left border-collapse text-xs sm:text-sm font-sans">
                  <thead>
                    <tr className="border-b border-[#122E46]/15 bg-[#122E46]/5 text-[#122E46]">
                      <th className="py-3 px-4 font-semibold">Situation</th>
                      <th className="py-3 px-4 font-semibold">Amount refunded</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#122E46]/10 text-[#122E46]/90">
                    <tr>
                      <td className="py-3 px-4 align-top">Accepted return claim (our error or transit damage)</td>
                      <td className="py-3 px-4 align-top">Full amount paid, including shipping and COD charges</td>
                    </tr>
                    <tr>
                      <td className="py-3 px-4 align-top">Cancellation by you before dispatch</td>
                      <td className="py-3 px-4 align-top">Full amount paid</td>
                    </tr>
                    <tr>
                      <td className="py-3 px-4 align-top">Order cancelled by us</td>
                      <td className="py-3 px-4 align-top">Full amount paid</td>
                    </tr>
                    <tr>
                      <td className="py-3 px-4 align-top">Order lost in transit or not received</td>
                      <td className="py-3 px-4 align-top">Full amount paid</td>
                    </tr>
                    <tr>
                      <td className="py-3 px-4 align-top">One item missing from a larger order</td>
                      <td className="py-3 px-4 align-top">The amount you paid for that item</td>
                    </tr>
                    <tr>
                      <td className="py-3 px-4 align-top">Duplicate or excess payment</td>
                      <td className="py-3 px-4 align-top">The extra amount charged</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <ul className="list-disc pl-5 space-y-2">
                <li>
                  <strong className="font-semibold text-[#122E46]">Discounts and offers:</strong> the refund is the amount you actually paid for the item, after any discount code or combo offer.
                </li>
                <li>We do not deduct payment gateway charges, restocking fees or return shipping from refunds for accepted claims.</li>
                <li>
                  <strong className="font-semibold text-[#122E46]">Refused or undeliverable orders:</strong> if a prepaid order comes back to us because it was refused, the address was incomplete, or the recipient could not be reached after repeated attempts, we refund the order amount minus ₹150 towards forward and return shipping charges. Because returned items are never re-shipped, the item will not be sent out again. Repeatedly refusing COD orders may mean we can only offer prepaid orders to you in future.
                </li>
              </ul>
            </section>

            {/* 5. How refunds are paid */}
            <section className="space-y-3 text-sm sm:text-[15.5px] font-sans leading-relaxed text-[#122E46]/90">
              <h2 className="text-lg sm:text-xl font-sans font-semibold text-[#122E46]">
                5. How refunds are paid
              </h2>
              <ul className="list-disc pl-5 space-y-2">
                <li>
                  <strong className="font-semibold text-[#122E46]">Prepaid orders (UPI, card, net banking, wallet):</strong> refunded to the original payment method.
                </li>
                <li>
                  <strong className="font-semibold text-[#122E46]">Cash on Delivery (COD) orders:</strong> refunded by bank transfer (NEFT/IMPS) or UPI. We will ask for the account holder&apos;s name, account number and IFSC, or your UPI ID, and confirm these details with you before sending the refund.
                </li>
                <li>
                  <strong className="font-semibold text-[#122E46]">Store credit:</strong> only if you ask for it.
                </li>
              </ul>
              <p className="font-medium text-[#122E46]">
                For your safety: Svastiman will never ask for your PIN, OTP, password or card CVV to process a refund.
              </p>
            </section>

            {/* 6. Refund timelines */}
            <section className="space-y-4 text-sm sm:text-[15.5px] font-sans leading-relaxed text-[#122E46]/90">
              <h2 className="text-lg sm:text-xl font-sans font-semibold text-[#122E46]">
                6. Refund timelines
              </h2>
              <div className="overflow-x-auto border border-[#122E46]/15 bg-white/60 backdrop-blur-xs">
                <table className="w-full text-left border-collapse text-xs sm:text-sm font-sans">
                  <thead>
                    <tr className="border-b border-[#122E46]/15 bg-[#122E46]/5 text-[#122E46]">
                      <th className="py-3 px-4 font-semibold">Step</th>
                      <th className="py-3 px-4 font-semibold">Timeline</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#122E46]/10 text-[#122E46]/90">
                    <tr>
                      <td className="py-3 px-4 align-top">Acknowledging your request</td>
                      <td className="py-3 px-4 align-top">Within 24 hours</td>
                    </tr>
                    <tr>
                      <td className="py-3 px-4 align-top">Decision on your claim</td>
                      <td className="py-3 px-4 align-top">Within 2 business days of receiving complete details</td>
                    </tr>
                    <tr>
                      <td className="py-3 px-4 align-top">Check of a returned item (if we ask for it back)</td>
                      <td className="py-3 px-4 align-top">Within 2 business days of it reaching us</td>
                    </tr>
                    <tr>
                      <td className="py-3 px-4 align-top">Refund started after approval</td>
                      <td className="py-3 px-4 align-top">Within 5&ndash;7 business days</td>
                    </tr>
                    <tr>
                      <td className="py-3 px-4 align-top">Refund started for a cancellation before dispatch</td>
                      <td className="py-3 px-4 align-top">Within 2 business days</td>
                    </tr>
                    <tr>
                      <td className="py-3 px-4 align-top">Credit appearing in your account</td>
                      <td className="py-3 px-4 align-top">Usually a further 3&ndash;7 business days for prepaid orders, and 1&ndash;3 business days for bank or UPI transfers, depending on your bank or payment provider</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p>
                If we ask you to keep the item, the refund timeline starts from the date we approve your claim. If we ask for the item back, it starts once the item has reached us and been checked.
              </p>
            </section>

            {/* 7. If a refund is delayed or declined */}
            <section className="space-y-3 text-sm sm:text-[15.5px] font-sans leading-relaxed text-[#122E46]/90">
              <h2 className="text-lg sm:text-xl font-sans font-semibold text-[#122E46]">
                7. If a refund is delayed or declined
              </h2>
              <ul className="list-disc pl-5 space-y-2">
                <li>
                  <strong className="font-semibold text-[#122E46]">Delayed:</strong> if your refund has not arrived within the times above, please write to us with your order number and we will follow it up with our payment partner and share the transaction reference.
                </li>
                <li>
                  <strong className="font-semibold text-[#122E46]">Declined:</strong> if we cannot approve a refund, we will explain why in writing, and share photos where relevant. If we asked for the item back, we will return it to you. If you disagree, you can raise the matter with our Grievance Officer (Section 9).
                </li>
              </ul>
            </section>

            {/* 8. Spiritual, astrological and healing benefits */}
            <section className="space-y-3 text-sm sm:text-[15.5px] font-sans leading-relaxed text-[#122E46]/90">
              <h2 className="text-lg sm:text-xl font-sans font-semibold text-[#122E46]">
                8. Spiritual, astrological and healing benefits
              </h2>
              <p>
                The traditional meanings we share for stones, tulsi and rudraksha come from faith and belief. They are not scientifically proven, and Svastiman Spiritual Private Limited does not promise or guarantee any spiritual, astrological, emotional, health, financial or other result. Our products are not a substitute for medical, psychological, legal or financial advice. Not feeling or experiencing a particular benefit is therefore not grounds for a refund. This does not affect your right to a refund for an accepted claim under our Return Policy.
              </p>
            </section>

            {/* 9. Contact us and grievance redressal */}
            <section className="space-y-3 text-sm sm:text-[15.5px] font-sans leading-relaxed text-[#122E46]/90">
              <h2 className="text-lg sm:text-xl font-sans font-semibold text-[#122E46]">
                9. Contact us and grievance redressal
              </h2>
              <div className="space-y-1">
                <p className="font-semibold text-[#122E46]">Customer support</p>
                <p>
                  Email:{" "}
                  <a href="mailto:support@svastiman.com" className="underline hover:text-[#B08328]">
                    support@svastiman.com
                  </a>
                </p>
                <p>Phone / WhatsApp: +91 98103 95588</p>
                <p>Hours: 11 am to 6 pm IST</p>
              </div>
              <div className="space-y-1 pt-2">
                <p className="font-semibold text-[#122E46]">Grievance Officer</p>
                <p>
                  In line with the Consumer Protection (E-Commerce) Rules, 2020, the Grievance Officer of Svastiman Spiritual Private Limited is:
                </p>
                <p className="pt-1">Name: Mr. Naveen</p>
                <p>Designation: Customer Support</p>
                <p>
                  Email:{" "}
                  <a href="mailto:support@svastiman.com" className="underline hover:text-[#B08328]">
                    support@svastiman.com
                  </a>
                </p>
                <p>Phone: +91 98103 95588</p>
                <p>Address: D 10/1, Basement, Okhla Industrial Area Phase 2, New Delhi 110020</p>
              </div>
              <p>
                We will acknowledge your complaint within 48 hours of receiving it and resolve it within one month of receiving it. Please include your order number and details of the issue.
              </p>
              <p>
                If you are not satisfied with our response, you can contact the National Consumer Helpline on 1915 or at consumerhelpline.gov.in, or file a complaint with the appropriate Consumer Commission through e-Daakhil (edaakhil.nic.in).
              </p>
            </section>

            {/* 10. Seller details */}
            <section className="space-y-2 text-sm sm:text-[15.5px] font-sans leading-relaxed text-[#122E46]/90">
              <h2 className="text-lg sm:text-xl font-sans font-semibold text-[#122E46]">
                10. Seller details
              </h2>
              <p>Legal name: Svastiman Spiritual Private Limited</p>
              <p>Brand: Svastiman</p>
              <p>Registered address: D 10/1, Basement, Okhla Industrial Area Phase 2, New Delhi 110020</p>
              <p>Returns address: D 10/1, Basement, Okhla Industrial Area Phase 2, New Delhi 110020</p>
              <p>GSTIN: 07ABUCS3725Q1ZD</p>
              <p>Website: svastiman.com</p>
            </section>

            {/* 11. Changes to this policy */}
            <section className="space-y-3 text-sm sm:text-[15.5px] font-sans leading-relaxed text-[#122E46]/90">
              <h2 className="text-lg sm:text-xl font-sans font-semibold text-[#122E46]">
                11. Changes to this policy
              </h2>
              <p>
                Svastiman Spiritual Private Limited may update this policy from time to time. The version that applies to your order is the one published on this page on the date you placed your order. Any change will show a new &ldquo;Last updated&rdquo; date at the top.
              </p>
            </section>

            <footer className="pt-4 text-sm sm:text-[15.5px] font-sans text-[#122E46] font-medium">
              <p>With gratitude,</p>
              <p>Team Svastiman</p>
            </footer>
          </article>
        </main>

        <Footer />
        <CartDrawer />
        <BottomNav />
      </div>
    </CartProvider>
  );
}
