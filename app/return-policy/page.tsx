"use client";

import React from "react";
import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CartDrawer } from "@/components/cart/CartDrawer";
import { BottomNav } from "@/components/layout/BottomNav";
import { CartProvider } from "@/context/CartContext";

export default function ReturnPolicyPage() {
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
                Return Policy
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
                Thank you for choosing Svastiman. Every bracelet and mala is checked, cleansed and packed by hand before it leaves us. Because each piece is meant for one wearer only, we accept returns only when something has gone wrong in transit or in fulfilling your order. This page explains when a return is accepted and how to raise one. For how and when money is refunded, and for cancellations, please see our Refund Policy.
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
                <li>Returns are accepted only for transit damage and fulfilment errors: a damaged package, a broken or defective item, a wrong item, an inappropriate item, a missing item, or an empty or tampered parcel (see Section 2).</li>
                <li>Report within 48 hours of delivery, with photos and, ideally, an unboxing video.</li>
                <li>Claims with an unboxing video are prioritised. Claims without one are reviewed fairly, case by case. A genuine claim is never rejected only because there is no video.</li>
                <li>We do not accept returns for size, quality preference, change of mind, natural variation, or spiritual or astrological results.</li>
                <li>For an accepted claim, you choose a fresh replacement or a full refund. We bear all shipping costs.</li>
                <li>Returned items are never re-sold or re-shipped to anyone.</li>
              </ul>
            </section>

            {/* 2. When we accept a return */}
            <section className="space-y-3 text-sm sm:text-[15.5px] font-sans leading-relaxed text-[#122E46]/90">
              <h2 className="text-lg sm:text-xl font-sans font-semibold text-[#122E46]">
                2. When we accept a return
              </h2>
              <p>We accept a return, replacement or refund only in the following cases:</p>
              <ul className="list-disc pl-5 space-y-2">
                <li>
                  <strong className="font-semibold text-[#122E46]">Damaged package on delivery:</strong> the outer package arrives visibly crushed, torn, wet, opened or tampered with, and the item inside is affected.
                </li>
                <li>
                  <strong className="font-semibold text-[#122E46]">Broken item:</strong> a bead that is cracked, chipped or broken, a snapped string or elastic, a broken clasp or spacer, or a detached guru bead or tassel, when the item arrives.
                </li>
                <li>
                  <strong className="font-semibold text-[#122E46]">Defective item:</strong> a clear physical fault present when the item arrives, such as a loose or unfinished knot, a bead that is not drilled through, or a mala with fewer beads than stated on the product page.
                </li>
                <li>
                  <strong className="font-semibold text-[#122E46]">Wrong item:</strong> a product, stone, design, bead size, mukhi (for rudraksha) or bracelet size different from the one shown in your order confirmation.
                </li>
                <li>
                  <strong className="font-semibold text-[#122E46]">Inappropriate item:</strong> an item that should never have been sent, for example one that is soiled, stained, visibly used, or otherwise not fit to be offered as a fresh, new piece.
                </li>
                <li>
                  <strong className="font-semibold text-[#122E46]">Missing item:</strong> an item, or a part listed on the product page (such as an included certificate or accessory), that is missing from your parcel when compared with your invoice.
                </li>
                <li>
                  <strong className="font-semibold text-[#122E46]">Empty or tampered parcel:</strong> a parcel that arrives empty, or with its contents removed or replaced.
                </li>
              </ul>
            </section>

            {/* 3. Report within 48 hours of delivery */}
            <section className="space-y-3 text-sm sm:text-[15.5px] font-sans leading-relaxed text-[#122E46]/90">
              <h2 className="text-lg sm:text-xl font-sans font-semibold text-[#122E46]">
                3. Report within 48 hours of delivery
              </h2>
              <p>
                Please open your parcel as soon as it arrives and write to us within 48 hours of delivery. The 48 hours are counted from the delivery time shown in the courier&apos;s tracking record.
              </p>
              <ul className="list-disc pl-5 space-y-2">
                <li>If the outer package looks damaged or tampered with at the doorstep, you may refuse it, or ask the delivery person to note the damage. Photograph the package before you open it, and tell us straight away.</li>
                <li>If you could not report in time for a genuine reason, such as being away when the parcel was delivered, please still write to us and explain. Requests received after 48 hours may be declined, but we will consider genuine circumstances fairly.</li>
              </ul>
            </section>

            {/* 4. Proof: unboxing video and photos */}
            <section className="space-y-3 text-sm sm:text-[15.5px] font-sans leading-relaxed text-[#122E46]/90">
              <h2 className="text-lg sm:text-xl font-sans font-semibold text-[#122E46]">
                4. Proof: unboxing video and photos
              </h2>
              <p>
                An unboxing video is strongly recommended. It lets us confirm the issue quickly and settle it with our courier partner. A good unboxing video:
              </p>
              <ul className="list-disc pl-5 space-y-2">
                <li>Is a single, continuous, unedited recording.</li>
                <li>Starts with the sealed parcel and shows the shipping label and all sides of the package.</li>
                <li>Shows the parcel being opened and the item being taken out.</li>
                <li>Clearly shows the damage, the wrong item, or what is missing.</li>
              </ul>
              <p>
                Please also send clear photos of the outer package, the shipping label, the item and the issue, along with your order number.
              </p>
              <p>
                Claims with an unboxing video are prioritised. No video? Please contact us anyway. We will review your photos, the courier&apos;s delivery and weight records, our own packing records and any other details you can share, and decide each case fairly. This may take a little longer, and we may ask you a few questions. A genuine claim will not be rejected solely because a video was not recorded.
              </p>
            </section>

            {/* 5. What happens after you report */}
            <section className="space-y-3 text-sm sm:text-[15.5px] font-sans leading-relaxed text-[#122E46]/90">
              <h2 className="text-lg sm:text-xl font-sans font-semibold text-[#122E46]">
                5. What happens after you report
              </h2>
              <ul className="list-disc pl-5 space-y-2">
                <li>We will acknowledge your request within 24 hours and share our decision within 2 business days of receiving the complete details.</li>
                <li>
                  If your claim is accepted, you choose:
                  <ul className="list-disc pl-5 mt-1.5 space-y-1">
                    <li>a fresh replacement, shipped to you free of charge (subject to stock; if the same piece is unavailable, you can choose a similar piece or a refund), or</li>
                    <li>a full refund, including any shipping and COD charges you paid, as set out in our Refund Policy.</li>
                  </ul>
                </li>
                <li>
                  <strong className="font-semibold text-[#122E46]">About the item you received:</strong> depending on the case, we may ask you to send it back to us through a free reverse pickup (so that we can verify it and settle the matter with our courier), or we may ask you to keep it. If pickup is not available at your pin code, we will ask you to send it by courier and reimburse reasonable charges up to ₹150 against a receipt.
                </li>
                <li>Whatever comes back to us is never re-sold or re-shipped. It is respectfully retired from sale.</li>
              </ul>
            </section>

            {/* 6. When we cannot accept a return */}
            <section className="space-y-3 text-sm sm:text-[15.5px] font-sans leading-relaxed text-[#122E46]/90">
              <h2 className="text-lg sm:text-xl font-sans font-semibold text-[#122E46]">
                6. When we cannot accept a return
              </h2>
              <p>We cannot accept a return, replacement or refund for:</p>
              <ul className="list-disc pl-5 space-y-2">
                <li>
                  <strong className="font-semibold text-[#122E46]">Size:</strong> a bracelet or mala that does not fit. Sizes are listed in centimetres (cm) on every product page, so please check the size before ordering. If we sent a size different from the one you ordered, that is a wrong item and is covered under Section 2.
                </li>
                <li>
                  <strong className="font-semibold text-[#122E46]">Quality preference:</strong> the look, feel, weight, finish or colour not matching what you imagined, where the item is not broken, defective or wrong.
                </li>
                <li>
                  <strong className="font-semibold text-[#122E46]">Change of mind:</strong> ordering by mistake, no longer needing the item, or a gift that was not liked.
                </li>
                <li>Natural variation in stones, tulsi or rudraksha (see Section 7).</li>
                <li>Spiritual, astrological or healing results (see Section 9).</li>
                <li>
                  <strong className="font-semibold text-[#122E46]">Damage after delivery:</strong> items that have been worn, washed, dropped, exposed to water, oil, perfume or chemicals, cut, restrung or altered.
                </li>
                <li>Normal wear, such as elastic loosening or beads fading or softening with use over time.</li>
                <li>Late requests received more than 48 hours after delivery, subject to Section 3.</li>
                <li>Energised, blessed, personalised or made-to-order items, unless they arrive damaged, wrong, or made differently from your instructions.</li>
                <li>Free gifts and items marked &ldquo;final sale&rdquo; on the product page at the time of purchase.</li>
              </ul>
              <p>
                Every exclusion above is subject to Section 2: a genuinely damaged, broken, defective, wrong, inappropriate or missing item is always covered.
              </p>
            </section>

            {/* 7. Natural variation is not a defect */}
            <section className="space-y-3 text-sm sm:text-[15.5px] font-sans leading-relaxed text-[#122E46]/90">
              <h2 className="text-lg sm:text-xl font-sans font-semibold text-[#122E46]">
                7. Natural variation is not a defect
              </h2>
              <p>
                Semi-precious stones, tulsi wood and rudraksha beads are shaped by nature, so no two pieces are exactly alike. Your piece may differ slightly from the photos in:
              </p>
              <ul className="list-disc pl-5 space-y-2">
                <li>colour, shade and transparency</li>
                <li>pattern, veins, inclusions, spots or natural lines</li>
                <li>bead size (within about &plusmn;0.5 mm) and shape</li>
                <li>the natural grooves (mukhi), texture and surface of rudraksha beads</li>
              </ul>
              <p>
                Screen settings can also change how colours appear. These differences are part of what makes each piece unique. They are not defects and are not a reason for return. A different stone or product from the one you ordered is a wrong item and is covered under Section 2.
              </p>
            </section>

            {/* 8. Certificates of authenticity */}
            <section className="space-y-3 text-sm sm:text-[15.5px] font-sans leading-relaxed text-[#122E46]/90">
              <h2 className="text-lg sm:text-xl font-sans font-semibold text-[#122E46]">
                8. Certificates of authenticity
              </h2>
              <p>
                Selected Svastiman products come with a certificate of authenticity issued by an independent, third-party testing laboratory, which may differ from product to product. These certificates are prepared solely by that laboratory, using its own testing methods and judgement. Svastiman Spiritual Private Limited does not issue, test for, alter or control the contents of any certificate.
              </p>
              <ul className="list-disc pl-5 space-y-2">
                <li>
                  <strong className="font-semibold text-[#122E46]">Responsibility for the certificate:</strong> the issuing laboratory alone is responsible for the accuracy of its findings. Svastiman Spiritual Private Limited is not liable for any error, omission, misstatement or misconduct by the laboratory in testing or certifying a product, and is not a party to the laboratory&apos;s work.
                </li>
                <li>
                  <strong className="font-semibold text-[#122E46]">Disputes about a certificate:</strong> if you disagree with a certificate&apos;s findings, please take it up directly with the issuing laboratory, whose name and contact details appear on the certificate. A difference of opinion between laboratories, or a dispute about a certificate&apos;s findings, is not grounds for a return, replacement or refund.
                </li>
                <li>
                  <strong className="font-semibold text-[#122E46]">Verification:</strong> where the laboratory provides a way to check a certificate online, such as a report number or QR code, we encourage you to use it.
                </li>
              </ul>
              <p>
                This does not affect your rights under Section 2 if you receive a wrong, damaged or defective item, or your rights under Indian consumer law.
              </p>
            </section>

            {/* 9. Spiritual, astrological and healing benefits */}
            <section className="space-y-3 text-sm sm:text-[15.5px] font-sans leading-relaxed text-[#122E46]/90">
              <h2 className="text-lg sm:text-xl font-sans font-semibold text-[#122E46]">
                9. Spiritual, astrological and healing benefits
              </h2>
              <p>
                Many people wear stones, tulsi and rudraksha as part of their faith, culture and personal practice, and we share the traditional meanings and beliefs associated with them. These descriptions come from tradition and belief. They are not scientifically proven, and Svastiman Spiritual Private Limited does not promise or guarantee any spiritual, astrological, emotional, health, financial or other result.
              </p>
              <p>
                Our products are not a substitute for medical, psychological, legal or financial advice or treatment. Please consult a qualified professional for any health or personal concern.
              </p>
              <p>
                Because these experiences are personal and cannot be measured, not feeling or experiencing a particular benefit is not grounds for a return, replacement or refund. This does not affect your right to raise a claim under Section 2.
              </p>
            </section>

            {/* 10. How to raise a return request */}
            <section className="space-y-3 text-sm sm:text-[15.5px] font-sans leading-relaxed text-[#122E46]/90">
              <h2 className="text-lg sm:text-xl font-sans font-semibold text-[#122E46]">
                10. How to raise a return request
              </h2>
              <ul className="list-disc pl-5 space-y-2">
                <li>
                  Write to{" "}
                  <a href="mailto:support@svastiman.com" className="underline hover:text-[#B08328]">
                    support@svastiman.com
                  </a>{" "}
                  or WhatsApp +91 98103 95588 within 48 hours of delivery.
                </li>
                <li>Share your order number, a short description of the issue, clear photos and, if you recorded one, your unboxing video.</li>
                <li>Please do not send anything back without hearing from us first, so we can arrange the right pickup and track your parcel.</li>
                <li>If we ask for the item back, pack it securely with everything that came with it and include a note with your order number.</li>
              </ul>
            </section>

            {/* 11. Cancellations and refunds */}
            <section className="space-y-3 text-sm sm:text-[15.5px] font-sans leading-relaxed text-[#122E46]/90">
              <h2 className="text-lg sm:text-xl font-sans font-semibold text-[#122E46]">
                11. Cancellations and refunds
              </h2>
              <p>
                Cancellations, refund amounts, refund methods (including refunds for Cash on Delivery orders by bank transfer or UPI) and refund timelines are explained in our{" "}
                <Link href="/refund-policy" className="underline hover:text-[#B08328]">
                  Refund Policy
                </Link>
                .
              </p>
            </section>

            {/* 12. Contact us and grievance redressal */}
            <section className="space-y-3 text-sm sm:text-[15.5px] font-sans leading-relaxed text-[#122E46]/90">
              <h2 className="text-lg sm:text-xl font-sans font-semibold text-[#122E46]">
                12. Contact us and grievance redressal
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

            {/* 13. Seller details */}
            <section className="space-y-2 text-sm sm:text-[15.5px] font-sans leading-relaxed text-[#122E46]/90">
              <h2 className="text-lg sm:text-xl font-sans font-semibold text-[#122E46]">
                13. Seller details
              </h2>
              <p>Legal name: Svastiman Spiritual Private Limited</p>
              <p>Brand: Svastiman</p>
              <p>Registered address: D 10/1, Basement, Okhla Industrial Area Phase 2, New Delhi 110020</p>
              <p>Returns address: D 10/1, Basement, Okhla Industrial Area Phase 2, New Delhi 110020</p>
              <p>GSTIN: 07ABUCS3725Q1ZD</p>
              <p>Website: svastiman.com</p>
            </section>

            {/* 14. Changes to this policy */}
            <section className="space-y-3 text-sm sm:text-[15.5px] font-sans leading-relaxed text-[#122E46]/90">
              <h2 className="text-lg sm:text-xl font-sans font-semibold text-[#122E46]">
                14. Changes to this policy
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
