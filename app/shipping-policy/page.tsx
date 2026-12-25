"use client";

import React from "react";
import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CartDrawer } from "@/components/cart/CartDrawer";
import { BottomNav } from "@/components/layout/BottomNav";
import { CartProvider } from "@/context/CartContext";

export default function ShippingPolicyPage() {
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
                Shipping Policy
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
                Thank you for choosing Svastiman. Every bracelet and mala is checked, cleansed and packed by hand before it leaves us. This page explains where we ship, how long it takes, what it costs, and what happens if a parcel is delayed, lost or cannot be delivered. When a return is accepted is explained in our{" "}
                <Link href="/return-policy" className="underline hover:text-[#B08328]">
                  Return Policy
                </Link>
                , and how money is refunded is explained in our Refund Policy.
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
                <li>We ship across India only. We do not ship outside India at present.</li>
                <li>Free shipping on all prepaid orders. Cash on Delivery (COD) orders above ₹299 also ship free.</li>
                <li>Ready items are dispatched within 1&ndash;2 business days. Energised, blessed or personalised items need about 3&ndash;5 business days more.</li>
                <li>Delivery usually takes 2&ndash;4 business days in metro cities and 3&ndash;7 business days elsewhere after dispatch. Remote areas, the North-East and Jammu &amp; Kashmir, Ladakh and island territories may take longer.</li>
                <li>Tracking details are shared by email and WhatsApp as soon as your order is dispatched.</li>
                <li>Check your parcel at the doorstep and report any damage within 48 hours of delivery, ideally with an unboxing video.</li>
                <li>Returned or undelivered items are never re-shipped to anyone.</li>
              </ul>
            </section>

            {/* 2. Where we ship */}
            <section className="space-y-3 text-sm sm:text-[15.5px] font-sans leading-relaxed text-[#122E46]/90">
              <h2 className="text-lg sm:text-xl font-sans font-semibold text-[#122E46]">
                2. Where we ship
              </h2>
              <ul className="list-disc pl-5 space-y-2">
                <li>We deliver to most serviceable pin codes across India through reputed courier partners.</li>
                <li>If a courier does not serve your pin code, we may send your order by India Post, or ask you to collect it from the nearest courier delivery centre. If we cannot deliver to your pin code at all, we will tell you and cancel the order with a full refund.</li>
                <li>
                  <strong className="font-semibold text-[#122E46]">International shipping:</strong> we do not ship outside India at present. If you would like to order from outside India, please write to{" "}
                  <a href="mailto:support@svastiman.com" className="underline hover:text-[#B08328]">
                    support@svastiman.com
                  </a>{" "}
                  and we will let you know if we are able to help in the future.
                </li>
              </ul>
            </section>

            {/* 3. Shipping charges */}
            <section className="space-y-4 text-sm sm:text-[15.5px] font-sans leading-relaxed text-[#122E46]/90">
              <h2 className="text-lg sm:text-xl font-sans font-semibold text-[#122E46]">
                3. Shipping charges
              </h2>
              <div className="overflow-x-auto border border-[#122E46]/15 bg-white/60 backdrop-blur-xs">
                <table className="w-full text-left border-collapse text-xs sm:text-sm font-sans">
                  <thead>
                    <tr className="border-b border-[#122E46]/15 bg-[#122E46]/5 text-[#122E46]">
                      <th className="py-3 px-4 font-semibold">Order type</th>
                      <th className="py-3 px-4 font-semibold">Shipping charge</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#122E46]/10 text-[#122E46]/90">
                    <tr>
                      <td className="py-3 px-4 align-top">Prepaid order (UPI, card, net banking, wallet), any value</td>
                      <td className="py-3 px-4 align-top font-medium">Free</td>
                    </tr>
                    <tr>
                      <td className="py-3 px-4 align-top">Cash on Delivery order above ₹299</td>
                      <td className="py-3 px-4 align-top font-medium">Free</td>
                    </tr>
                    <tr>
                      <td className="py-3 px-4 align-top">Cash on Delivery order of ₹299 or less</td>
                      <td className="py-3 px-4 align-top">Shown at checkout before you place the order</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <ul className="list-disc pl-5 space-y-2">
                <li>
                  <strong className="font-semibold text-[#122E46]">No hidden charges:</strong> any shipping or COD charge that applies to your order is shown clearly at checkout before you pay or confirm your order. You will never be asked to pay anything extra to the delivery person beyond the COD amount shown in your order confirmation.
                </li>
                <li>
                  <strong className="font-semibold text-[#122E46]">Taxes:</strong> all prices on svastiman.com are inclusive of GST.
                </li>
              </ul>
            </section>

            {/* 4. Cash on Delivery (COD) */}
            <section className="space-y-3 text-sm sm:text-[15.5px] font-sans leading-relaxed text-[#122E46]/90">
              <h2 className="text-lg sm:text-xl font-sans font-semibold text-[#122E46]">
                4. Cash on Delivery (COD)
              </h2>
              <ul className="list-disc pl-5 space-y-2">
                <li>COD is available on most pin codes. Whether it is available for your address is shown at checkout.</li>
                <li>We may call or message you to confirm a COD order before dispatch. If we cannot verify the phone number or address after a reasonable attempt, we may ask you to pay online or cancel the order.</li>
                <li>Please keep the exact amount ready. Our delivery partners may also accept UPI at the doorstep where available.</li>
                <li>Repeatedly refusing COD orders may mean we can only offer prepaid orders to you in future.</li>
              </ul>
            </section>

            {/* 5. Order processing and dispatch */}
            <section className="space-y-4 text-sm sm:text-[15.5px] font-sans leading-relaxed text-[#122E46]/90">
              <h2 className="text-lg sm:text-xl font-sans font-semibold text-[#122E46]">
                5. Order processing and dispatch
              </h2>
              <div className="overflow-x-auto border border-[#122E46]/15 bg-white/60 backdrop-blur-xs">
                <table className="w-full text-left border-collapse text-xs sm:text-sm font-sans">
                  <thead>
                    <tr className="border-b border-[#122E46]/15 bg-[#122E46]/5 text-[#122E46]">
                      <th className="py-3 px-4 font-semibold">Item</th>
                      <th className="py-3 px-4 font-semibold">Dispatched within</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#122E46]/10 text-[#122E46]/90">
                    <tr>
                      <td className="py-3 px-4 align-top">Ready items (bracelets, malas and loose beads in stock)</td>
                      <td className="py-3 px-4 align-top">1&ndash;2 business days of your order</td>
                    </tr>
                    <tr>
                      <td className="py-3 px-4 align-top">Energised, blessed or personalised items</td>
                      <td className="py-3 px-4 align-top">About 3&ndash;5 business days more than ready items</td>
                    </tr>
                    <tr>
                      <td className="py-3 px-4 align-top">Prepaid orders</td>
                      <td className="py-3 px-4 align-top">Usually the next business day</td>
                    </tr>
                    <tr>
                      <td className="py-3 px-4 align-top">COD orders</td>
                      <td className="py-3 px-4 align-top">After confirmation of the order (see Section 4)</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <ul className="list-disc pl-5 space-y-2">
                <li>Business days are Monday to Saturday, excluding public holidays. We do not dispatch on Sundays or public holidays. Orders placed after our working hours, or on a Sunday or public holiday, are processed from the next business day.</li>
                <li>Energised, blessed or personalised items are prepared specially for you, so they take a little longer. Where a puja, energisation or other process is tied to a particular day or muhurat, we will tell you the expected dispatch date at the time of ordering.</li>
                <li>Orders with several items are usually shipped together. If one item will take longer, we may send the items separately at no extra cost to you, and share tracking for each parcel.</li>
                <li>If your order cannot be dispatched in time, for example because an item is out of stock, we will tell you promptly. You can choose to wait, or cancel for a full refund as set out in our Refund Policy.</li>
              </ul>
            </section>

            {/* 6. Delivery timelines */}
            <section className="space-y-4 text-sm sm:text-[15.5px] font-sans leading-relaxed text-[#122E46]/90">
              <h2 className="text-lg sm:text-xl font-sans font-semibold text-[#122E46]">
                6. Delivery timelines
              </h2>
              <p>Delivery times are counted from the date of dispatch:</p>
              <div className="overflow-x-auto border border-[#122E46]/15 bg-white/60 backdrop-blur-xs">
                <table className="w-full text-left border-collapse text-xs sm:text-sm font-sans">
                  <thead>
                    <tr className="border-b border-[#122E46]/15 bg-[#122E46]/5 text-[#122E46]">
                      <th className="py-3 px-4 font-semibold">Destination</th>
                      <th className="py-3 px-4 font-semibold">Usual delivery time after dispatch</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#122E46]/10 text-[#122E46]/90">
                    <tr>
                      <td className="py-3 px-4 align-top">Metro cities (such as Delhi NCR, Mumbai, Bengaluru, Chennai, Kolkata, Hyderabad, Pune, Ahmedabad)</td>
                      <td className="py-3 px-4 align-top">2&ndash;4 business days</td>
                    </tr>
                    <tr>
                      <td className="py-3 px-4 align-top">Rest of India</td>
                      <td className="py-3 px-4 align-top">3&ndash;7 business days</td>
                    </tr>
                    <tr>
                      <td className="py-3 px-4 align-top">Remote and hilly areas, North-East states, Jammu &amp; Kashmir, Ladakh, Andaman &amp; Nicobar and Lakshadweep</td>
                      <td className="py-3 px-4 align-top">Up to 10 business days</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p>
                An estimated delivery date is shown at checkout or shared with your tracking details. These are good-faith estimates, not guarantees.
              </p>
              <p>
                <strong className="font-semibold text-[#122E46]">Delays beyond our control:</strong> deliveries can sometimes be delayed by courier network issues, heavy rain, floods or other weather, festivals and peak sale periods (such as Diwali, Navratri, Raksha Bandhan and Shivratri), strikes, local restrictions, or other events outside our control. We will keep you informed and follow up with our courier partner on your behalf.
              </p>
            </section>

            {/* 7. Tracking your order */}
            <section className="space-y-3 text-sm sm:text-[15.5px] font-sans leading-relaxed text-[#122E46]/90">
              <h2 className="text-lg sm:text-xl font-sans font-semibold text-[#122E46]">
                7. Tracking your order
              </h2>
              <ul className="list-disc pl-5 space-y-2">
                <li>Once your order is dispatched, we will send the courier name and tracking number to your email and WhatsApp.</li>
                <li>If you have not received tracking details within 3 business days of your order (or within the time we shared for an energised or personalised item), please write to us and we will check right away.</li>
                <li>Tracking can take up to 24 hours to show updates after dispatch.</li>
              </ul>
            </section>

            {/* 8. Address and contact details */}
            <section className="space-y-3 text-sm sm:text-[15.5px] font-sans leading-relaxed text-[#122E46]/90">
              <h2 className="text-lg sm:text-xl font-sans font-semibold text-[#122E46]">
                8. Address and contact details
              </h2>
              <ul className="list-disc pl-5 space-y-2">
                <li>Please check your address, pin code and phone number carefully before placing your order. You are responsible for the delivery details you provide.</li>
                <li>
                  <strong className="font-semibold text-[#122E46]">Changing the address:</strong> you can ask us to change the address before your order is dispatched by writing to{" "}
                  <a href="mailto:support@svastiman.com" className="underline hover:text-[#B08328]">
                    support@svastiman.com
                  </a>{" "}
                  or WhatsApp +91 98103 95588 with your order number. Once the order is dispatched, the address can no longer be changed.
                </li>
                <li>
                  <strong className="font-semibold text-[#122E46]">Incorrect or incomplete address:</strong> if a parcel cannot be delivered because the address or phone number was wrong or incomplete, or the recipient could not be reached after repeated attempts, it will return to us and Section 10 applies.
                </li>
                <li>Please make sure someone is available to receive the parcel. Couriers usually make up to three delivery attempts.</li>
              </ul>
            </section>

            {/* 9. Packaging and receiving your parcel */}
            <section className="space-y-3 text-sm sm:text-[15.5px] font-sans leading-relaxed text-[#122E46]/90">
              <h2 className="text-lg sm:text-xl font-sans font-semibold text-[#122E46]">
                9. Packaging and receiving your parcel
              </h2>
              <ul className="list-disc pl-5 space-y-2">
                <li>Every order is packed by hand in tamper-evident packaging, sealed so that any opening before delivery can be seen.</li>
                <li>
                  <strong className="font-semibold text-[#122E46]">At the doorstep:</strong> if the outer package looks crushed, torn, wet, opened or tampered with, you may refuse it, or ask the delivery person to note the damage. Please photograph the package before you open it, and tell us straight away.
                </li>
                <li>Open your parcel as soon as it arrives. We strongly recommend recording an unboxing video: a single, continuous, unedited recording that starts with the sealed parcel, shows the shipping label and all sides of the package, and shows it being opened.</li>
                <li>
                  Report any damage, wrong item, missing item or empty or tampered parcel within 48 hours of delivery. The 48 hours are counted from the delivery time in the courier&apos;s tracking record. Claims with an unboxing video are prioritised. Claims without one are reviewed fairly, case by case, and a genuine claim is never rejected only because there is no video. Full details are in our{" "}
                  <Link href="/return-policy" className="underline hover:text-[#B08328]">
                    Return Policy
                  </Link>
                  .
                </li>
              </ul>
            </section>

            {/* 10. Refused or undeliverable orders */}
            <section className="space-y-3 text-sm sm:text-[15.5px] font-sans leading-relaxed text-[#122E46]/90">
              <h2 className="text-lg sm:text-xl font-sans font-semibold text-[#122E46]">
                10. Refused or undeliverable orders
              </h2>
              <ul className="list-disc pl-5 space-y-2">
                <li>
                  <strong className="font-semibold text-[#122E46]">Prepaid orders:</strong> if a prepaid order comes back to us because it was refused, the address was incomplete or incorrect, or the recipient could not be reached after repeated attempts, we refund the order amount minus ₹150 towards forward and return shipping charges, as set out in our Refund Policy.
                </li>
                <li>
                  <strong className="font-semibold text-[#122E46]">Returned items are never re-shipped.</strong> A parcel that comes back to us is respectfully retired from sale and will not be sent out again, to you or anyone else. If you would still like the item, you are welcome to place a fresh order for a new piece.
                </li>
                <li>
                  <strong className="font-semibold text-[#122E46]">COD orders:</strong> there is nothing to refund for a refused COD order, but repeatedly refusing COD orders may mean we can only offer prepaid orders to you in future.
                </li>
                <li>
                  <strong className="font-semibold text-[#122E46]">Refused because the package was damaged or tampered with:</strong> this is not treated as a refusal. Please tell us within 48 hours and we will send a fresh piece or give a full refund, as set out in our Return Policy.
                </li>
              </ul>
            </section>

            {/* 11. Delayed, lost or not received */}
            <section className="space-y-3 text-sm sm:text-[15.5px] font-sans leading-relaxed text-[#122E46]/90">
              <h2 className="text-lg sm:text-xl font-sans font-semibold text-[#122E46]">
                11. Delayed, lost or not received
              </h2>
              <ul className="list-disc pl-5 space-y-2">
                <li>
                  <strong className="font-semibold text-[#122E46]">Delayed:</strong> if your parcel has not arrived by the estimated delivery date, please write to us with your order number and we will follow it up with our courier partner.
                </li>
                <li>
                  <strong className="font-semibold text-[#122E46]">Lost in transit:</strong> if the courier confirms the parcel is lost, or it has not reached you within 7 days after the estimated delivery date and cannot be traced, you can choose a fresh dispatch or a full refund.
                </li>
                <li>
                  <strong className="font-semibold text-[#122E46]">Shows as delivered but not received:</strong> please tell us within 48 hours of the delivery time shown in tracking. Check with family members, neighbours or your building&apos;s security first. We will investigate with our courier and, if the parcel cannot be traced to you, send a fresh dispatch or a full refund.
                </li>
              </ul>
              <p>Refund amounts, methods and timelines are explained in our Refund Policy.</p>
            </section>

            {/* 12. Cancellations */}
            <section className="space-y-3 text-sm sm:text-[15.5px] font-sans leading-relaxed text-[#122E46]/90">
              <h2 className="text-lg sm:text-xl font-sans font-semibold text-[#122E46]">
                12. Cancellations
              </h2>
              <p>
                You can cancel any order, prepaid or COD, free of charge before it is dispatched. Once dispatched, an order can no longer be cancelled. Energised, blessed or personalised orders can be cancelled free of charge until work on them has begun. Full details are in our Refund Policy.
              </p>
            </section>

            {/* 13. Contact us and grievance redressal */}
            <section className="space-y-3 text-sm sm:text-[15.5px] font-sans leading-relaxed text-[#122E46]/90">
              <h2 className="text-lg sm:text-xl font-sans font-semibold text-[#122E46]">
                13. Contact us and grievance redressal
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

            {/* 14. Seller details */}
            <section className="space-y-2 text-sm sm:text-[15.5px] font-sans leading-relaxed text-[#122E46]/90">
              <h2 className="text-lg sm:text-xl font-sans font-semibold text-[#122E46]">
                14. Seller details
              </h2>
              <p>Legal name: Svastiman Spiritual Private Limited</p>
              <p>Brand: Svastiman</p>
              <p>Registered address: D 10/1, Basement, Okhla Industrial Area Phase 2, New Delhi 110020</p>
              <p>Dispatch address: D 10/1, Basement, Okhla Industrial Area Phase 2, New Delhi 110020</p>
              <p>GSTIN: 07ABUCS3725Q1ZD</p>
              <p>Website: svastiman.com</p>
            </section>

            {/* 15. Changes to this policy */}
            <section className="space-y-3 text-sm sm:text-[15.5px] font-sans leading-relaxed text-[#122E46]/90">
              <h2 className="text-lg sm:text-xl font-sans font-semibold text-[#122E46]">
                15. Changes to this policy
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
