"use client";

import React from "react";
import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CartDrawer } from "@/components/cart/CartDrawer";
import { BottomNav } from "@/components/layout/BottomNav";
import { CartProvider } from "@/context/CartContext";

export default function TermsOfServicePage() {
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
                Terms of Service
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
                A sacred piece is offered and received in good faith. These terms are written in that same spirit: plain, fair and honest, so that what passes between us rests on trust. And just as every rudraksha, tulsi bead and gemstone we send is meant for its wearer alone, Svastiman never re-sells or re-ships a returned item.
              </p>
              <p>
                Thank you for choosing Svastiman. These Terms of Service (&ldquo;Terms&rdquo;) explain the rules for using svastiman.com and buying from us. Please read them carefully, together with our{" "}
                <Link href="/shipping-policy" className="underline hover:text-[#B08328]">
                  Shipping Policy
                </Link>
                ,{" "}
                <Link href="/return-policy" className="underline hover:text-[#B08328]">
                  Return Policy
                </Link>
                , Refund Policy and{" "}
                <Link href="/privacy-policy" className="underline hover:text-[#B08328]">
                  Privacy Policy
                </Link>
                , which form part of these Terms.
              </p>
              <p>
                svastiman.com is owned and operated by Svastiman Spiritual Private Limited (&ldquo;Svastiman&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo; or &ldquo;our&rdquo;), a company incorporated in India. &ldquo;You&rdquo; means anyone who visits our website or buys from us. Our online store is hosted on Shopify, which provides the e-commerce platform that lets us sell our products to you.
              </p>
              <p>
                These Terms are in addition to, and do not limit, your rights under the Consumer Protection Act, 2019 and the Consumer Protection (E-Commerce) Rules, 2020. If anything in these Terms conflicts with those rights, your rights under the law prevail.
              </p>
            </div>

            {/* 1. At a glance */}
            <section className="space-y-3 text-sm sm:text-[15.5px] font-sans leading-relaxed text-[#122E46]/90">
              <h2 className="text-lg sm:text-xl font-sans font-semibold text-[#122E46]">
                1. At a glance
              </h2>
              <ul className="list-disc pl-5 space-y-2">
                <li>By using svastiman.com or placing an order, you agree to these Terms. You must be 18 or older to buy.</li>
                <li>Every piece is natural, so colour, pattern, bead size and texture vary slightly from the photos. This is not a defect.</li>
                <li>Spiritual, astrological and healing benefits come from tradition and belief. We do not guarantee any result.</li>
                <li>Certificates of authenticity are issued by independent laboratories, which are solely responsible for their findings.</li>
                <li>All prices include GST. If a price or listing is wrong, we may cancel the order and refund you in full.</li>
                <li>Returns are accepted only for damaged, defective, wrong or missing items. We do not accept returns for size, quality preference or change of mind.</li>
                <li>Returned items are never re-sold or re-shipped to anyone.</li>
                <li>These Terms are governed by Indian law, with courts at New Delhi, without affecting your right to approach a consumer commission.</li>
              </ul>
            </section>

            {/* 2. Acceptance of these Terms */}
            <section className="space-y-3 text-sm sm:text-[15.5px] font-sans leading-relaxed text-[#122E46]/90">
              <h2 className="text-lg sm:text-xl font-sans font-semibold text-[#122E46]">
                2. Acceptance of these Terms
              </h2>
              <p>
                By visiting svastiman.com, creating an account or placing an order, you agree to be bound by these Terms and the policies they refer to. These Terms are an electronic record under the Information Technology Act, 2000 and do not need a physical or digital signature. If you do not agree with these Terms, please do not use our website or place an order.
              </p>
            </section>

            {/* 3. Eligibility */}
            <section className="space-y-3 text-sm sm:text-[15.5px] font-sans leading-relaxed text-[#122E46]/90">
              <h2 className="text-lg sm:text-xl font-sans font-semibold text-[#122E46]">
                3. Eligibility
              </h2>
              <ul className="list-disc pl-5 space-y-2">
                <li>You must be 18 years or older and able to enter into a legally binding contract under the Indian Contract Act, 1872 to place an order or create an account. A parent or legal guardian may buy for a child.</li>
                <li>We currently sell and ship within India only.</li>
                <li>Our products are for personal use. We may decline or limit orders that appear to be placed for resale, unless we have agreed to this with you in writing.</li>
              </ul>
            </section>

            {/* 4. Your account */}
            <section className="space-y-3 text-sm sm:text-[15.5px] font-sans leading-relaxed text-[#122E46]/90">
              <h2 className="text-lg sm:text-xl font-sans font-semibold text-[#122E46]">
                4. Your account
              </h2>
              <ul className="list-disc pl-5 space-y-2">
                <li>You can shop as a guest or create an account. If you create one, please give accurate details and keep them up to date.</li>
                <li>You are responsible for keeping your login details, including any one-time codes sent to your email or phone, confidential, and for activity under your account. Please tell us straight away if you think someone else has used it.</li>
                <li>We may suspend or close an account that is used fraudulently, in breach of these Terms, or to harm others. If we do, any order already paid for will either be delivered or refunded in full.</li>
                <li>
                  You can ask us to close your account at any time by writing to{" "}
                  <a href="mailto:support@svastiman.com" className="underline hover:text-[#B08328]">
                    support@svastiman.com
                  </a>
                  . How we handle your data after that is explained in our Privacy Policy.
                </li>
              </ul>
            </section>

            {/* 5. Product information */}
            <section className="space-y-3 text-sm sm:text-[15.5px] font-sans leading-relaxed text-[#122E46]/90">
              <h2 className="text-lg sm:text-xl font-sans font-semibold text-[#122E46]">
                5. Product information
              </h2>
              <ul className="list-disc pl-5 space-y-2">
                <li>We take care to describe and photograph every product accurately, including its material, bead size in millimetres, bracelet or mala size in centimetres, number of beads, mukhi (for rudraksha), weight where relevant, and country of origin.</li>
                <li>Photos are taken in natural or studio light and may be enlarged to show detail. Colours can look different depending on your screen settings.</li>
                <li>Product descriptions include the traditional meanings and beliefs associated with stones, tulsi and rudraksha (see Section 7). These are shared for your information and are not product specifications or promises.</li>
                <li>Our website content, including guides and blogs, is for general information only. It is not professional advice. Please consult a qualified professional for any health, financial, legal or personal decision.</li>
                <li>We may update, add or discontinue products, and limit quantities, at any time. This does not affect orders we have already accepted.</li>
              </ul>
            </section>

            {/* 6. Natural variation */}
            <section className="space-y-3 text-sm sm:text-[15.5px] font-sans leading-relaxed text-[#122E46]/90">
              <h2 className="text-lg sm:text-xl font-sans font-semibold text-[#122E46]">
                6. Natural variation
              </h2>
              <p>
                Semi-precious stones, tulsi wood and rudraksha beads are shaped by nature, so no two pieces are exactly alike. The piece you receive may differ slightly from the photos in colour, shade and transparency; pattern, veins, inclusions, spots or natural lines; bead size (within about &plusmn;0.5 mm) and shape; and the natural grooves (mukhi), texture and surface of rudraksha beads. These differences are part of what makes each piece unique. They are not defects and are not a reason for return. A different stone or product from the one you ordered is a wrong item and is covered by our Return Policy.
              </p>
            </section>

            {/* 7. Spiritual, astrological and healing benefits are not guaranteed */}
            <section className="space-y-3 text-sm sm:text-[15.5px] font-sans leading-relaxed text-[#122E46]/90">
              <h2 className="text-lg sm:text-xl font-sans font-semibold text-[#122E46]">
                7. Spiritual, astrological and healing benefits are not guaranteed
              </h2>
              <p>
                Many people wear stones, tulsi and rudraksha as part of their faith, culture and personal practice, and we share the traditional meanings and beliefs associated with them. These descriptions come from tradition and belief. They are not scientifically proven, and Svastiman Spiritual Private Limited does not promise or guarantee any spiritual, astrological, emotional, health, financial or other result. Energisation, blessing or puja, where offered, is a traditional practice carried out in good faith, and its effects are equally a matter of belief.
              </p>
              <p>
                Our products are not a substitute for medical, psychological, legal or financial advice or treatment. Please do not stop or delay any treatment because of a product you have bought from us, and consult a qualified professional for any health or personal concern. Not feeling or experiencing a particular benefit is not grounds for a return, replacement or refund.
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
                This does not affect your rights if you receive a wrong, damaged or defective item under our Return Policy, or your rights under Indian consumer law, including if the product itself is not what we described it to be.
              </p>
            </section>

            {/* 9. Prices and taxes */}
            <section className="space-y-3 text-sm sm:text-[15.5px] font-sans leading-relaxed text-[#122E46]/90">
              <h2 className="text-lg sm:text-xl font-sans font-semibold text-[#122E46]">
                9. Prices and taxes
              </h2>
              <ul className="list-disc pl-5 space-y-2">
                <li>All prices on svastiman.com are in Indian Rupees (₹) and are inclusive of GST. The price shown at checkout, including any shipping or COD charge, is the total you pay. There are no hidden charges.</li>
                <li>Prices, offers and discount codes may change from time to time. The price that applies to your order is the one shown at checkout when you place it.</li>
                <li>Offers and discount codes are subject to the terms shown with them, may have an end date, and usually cannot be combined unless stated.</li>
                <li>
                  <strong className="font-semibold text-[#122E46]">Errors in price or listing:</strong> despite our care, a product may occasionally be shown at an incorrect price or with incorrect details, for example because of a typing or technical error. If we find such an error, we will tell you, and you may choose to buy the product at the correct price and details, or cancel the order. If we cannot reach you, or the error is obvious, we may cancel the order. Whenever an order is cancelled for this reason, you receive a full refund of everything you paid, as set out in our Refund Policy.
                </li>
              </ul>
            </section>

            {/* 10. Orders and acceptance */}
            <section className="space-y-3 text-sm sm:text-[15.5px] font-sans leading-relaxed text-[#122E46]/90">
              <h2 className="text-lg sm:text-xl font-sans font-semibold text-[#122E46]">
                10. Orders and acceptance
              </h2>
              <ul className="list-disc pl-5 space-y-2">
                <li>When you place an order, you are making an offer to buy the products in your cart. The order confirmation we send you by email, SMS or WhatsApp confirms that we have received your order. Your order is accepted when we dispatch it, and we will send you the courier name and tracking number when we do.</li>
                <li>We may decline or cancel an order before dispatch if a product is out of stock, we cannot deliver to your pin code, there is an error in price or listing, we cannot verify your contact or delivery details, the order appears fraudulent or placed for resale, or it breaks these Terms. If we do, we will tell you promptly and refund the full amount you paid, with no deduction.</li>
                <li>Energised, blessed, personalised or made-to-order items are prepared specially for you, using the details you give us. Please check them carefully before ordering.</li>
                <li>You can cancel any order free of charge before it is dispatched, as set out in our Refund Policy.</li>
              </ul>
            </section>

            {/* 11. Payment */}
            <section className="space-y-3 text-sm sm:text-[15.5px] font-sans leading-relaxed text-[#122E46]/90">
              <h2 className="text-lg sm:text-xl font-sans font-semibold text-[#122E46]">
                11. Payment
              </h2>
              <ul className="list-disc pl-5 space-y-2">
                <li>We accept the payment methods shown at checkout, which may include UPI, debit and credit cards, net banking, wallets and Cash on Delivery.</li>
                <li>Online payments are processed by secure, RBI-authorised payment gateways. We do not see or store your full card details. Your bank or payment provider&apos;s own terms also apply to your payment.</li>
                <li>If a payment fails but money is debited from your account, it is usually reversed automatically by your bank or payment provider. If it is not, please write to us with the transaction reference and we will help.</li>
                <li>
                  <strong className="font-semibold text-[#122E46]">For your safety:</strong> Svastiman will never ask for your PIN, OTP, password or card CVV.
                </li>
              </ul>
            </section>

            {/* 12. Cash on Delivery (COD) */}
            <section className="space-y-3 text-sm sm:text-[15.5px] font-sans leading-relaxed text-[#122E46]/90">
              <h2 className="text-lg sm:text-xl font-sans font-semibold text-[#122E46]">
                12. Cash on Delivery (COD)
              </h2>
              <ul className="list-disc pl-5 space-y-2">
                <li>COD is available on most pin codes. Whether it is available for your address is shown at checkout. COD orders above ₹299 ship free; any COD charge on smaller orders is shown at checkout before you confirm.</li>
                <li>We may call or message you to confirm a COD order before dispatch. If we cannot verify your phone number or address after a reasonable attempt, we may ask you to pay online or cancel the order.</li>
                <li>Please pay only the COD amount shown in your order confirmation. Our delivery partners may also accept UPI at the doorstep where available.</li>
                <li>Repeatedly refusing COD orders may mean we can only offer prepaid orders to you in future.</li>
              </ul>
            </section>

            {/* 13. Shipping, returns and refunds */}
            <section className="space-y-3 text-sm sm:text-[15.5px] font-sans leading-relaxed text-[#122E46]/90">
              <h2 className="text-lg sm:text-xl font-sans font-semibold text-[#122E46]">
                13. Shipping, returns and refunds
              </h2>
              <p>
                How we ship, accept returns and refund money is explained in full in our Shipping Policy, Return Policy and Refund Policy, which form part of these Terms. In short:
              </p>
              <ul className="list-disc pl-5 space-y-2">
                <li>
                  <strong className="font-semibold text-[#122E46]">Shipping:</strong> we ship across India only. Ready items are dispatched within 1&ndash;2 business days, and energised, blessed or personalised items take about 3&ndash;5 business days more. Delivery dates are good-faith estimates.
                </li>
                <li>
                  <strong className="font-semibold text-[#122E46]">Returns:</strong> we accept returns only for transit damage and fulfilment errors: a damaged package, a broken or defective item, a wrong item, an inappropriate item, a missing item, or an empty or tampered parcel. Please report it within 48 hours of delivery, with photos and, ideally, an unboxing video. For an accepted claim, you choose a fresh replacement or a full refund, and we bear all shipping costs.
                </li>
                <li>
                  <strong className="font-semibold text-[#122E46]">No returns for size or quality preference:</strong> we do not accept returns, replacements or refunds for size, quality preference, change of mind, natural variation, or spiritual or astrological results. Sizes are listed in centimetres on every product page, so please check before ordering. If we sent a size different from the one you ordered, that is a wrong item and is covered.
                </li>
                <li>
                  <strong className="font-semibold text-[#122E46]">We never re-ship a returned item:</strong> any item that comes back to us, whether returned, refused or undelivered, is respectfully retired from sale and is never re-sold or re-shipped to you or anyone else. If you still want the piece, you are welcome to place a fresh order for a new one.
                </li>
                <li>
                  <strong className="font-semibold text-[#122E46]">Refunds:</strong> prepaid orders are refunded to the original payment method, and COD orders by bank transfer or UPI, within the timelines in our Refund Policy.
                </li>
              </ul>
            </section>

            {/* 14. Intellectual property */}
            <section className="space-y-3 text-sm sm:text-[15.5px] font-sans leading-relaxed text-[#122E46]/90">
              <h2 className="text-lg sm:text-xl font-sans font-semibold text-[#122E46]">
                14. Intellectual property
              </h2>
              <ul className="list-disc pl-5 space-y-2">
                <li>The Svastiman name and logo, and all content on svastiman.com, including product photos, videos, descriptions, guides, designs, graphics and page layout, belong to Svastiman Spiritual Private Limited or its licensors and are protected by Indian copyright and trademark law.</li>
                <li>You may view and share our pages for personal, non-commercial use. You may not copy, reproduce, sell, modify or reuse our content, photos or brand, or use them to promote any other business or product, without our written permission.</li>
                <li>Nothing in these Terms gives you any right to use the Svastiman name or logo.</li>
              </ul>
            </section>

            {/* 15. Reviews and other content you share */}
            <section className="space-y-3 text-sm sm:text-[15.5px] font-sans leading-relaxed text-[#122E46]/90">
              <h2 className="text-lg sm:text-xl font-sans font-semibold text-[#122E46]">
                15. Reviews and other content you share
              </h2>
              <ul className="list-disc pl-5 space-y-2">
                <li>We welcome honest reviews, photos and feedback, whether positive or negative. We do not edit reviews to change their meaning, and we do not remove reviews simply because they are critical.</li>
                <li>By posting a review, photo or other content on our website, or tagging us in it on social media, you confirm that it is your own genuine experience, that you have the right to share it, and that it does not include anyone else&apos;s personal data without their permission. You give Svastiman a non-exclusive, royalty-free licence to display, reproduce and share it, with your chosen display name, on our website, social media and marketing, for as long as it remains published. You can ask us to remove your review from our website at any time.</li>
                <li>We may remove or decline to publish content that is unlawful, abusive, obscene, defamatory, hateful, misleading, fake or paid for without disclosure, infringes anyone&apos;s rights, contains personal data or advertising, or breaks these Terms. We follow the Consumer Protection Act, 2019 and applicable guidelines on fair online reviews.</li>
                <li>If you send us ideas or suggestions, we may use them without any obligation to you, but we will not publish your name with them without your permission.</li>
              </ul>
            </section>

            {/* 16. Prohibited use */}
            <section className="space-y-3 text-sm sm:text-[15.5px] font-sans leading-relaxed text-[#122E46]/90">
              <h2 className="text-lg sm:text-xl font-sans font-semibold text-[#122E46]">
                16. Prohibited use
              </h2>
              <p>You agree not to use svastiman.com, or any of its content:</p>
              <ul className="list-disc pl-5 space-y-2">
                <li>for any unlawful or fraudulent purpose, or to encourage others to act unlawfully;</li>
                <li>to place false, fake or fraudulent orders, misuse offers or discount codes, or file false claims;</li>
                <li>to give false information, or to impersonate any person;</li>
                <li>to harass, abuse, insult, threaten or discriminate against anyone, including our team and delivery partners, or to hurt religious sentiments;</li>
                <li>to post or send anything that is unlawful, defamatory, obscene, hateful, misleading or that infringes anyone&apos;s rights;</li>
                <li>to infringe our intellectual property or anyone else&apos;s;</li>
                <li>to upload or transmit viruses or any other harmful code;</li>
                <li>to scrape, crawl, copy or collect data from our website, including other customers&apos; personal data, by automated or manual means;</li>
                <li>to interfere with, overload or get around the security features of our website or its servers; or</li>
                <li>to resell our products, or present yourself as connected with Svastiman, without our written permission.</li>
              </ul>
              <p>
                We may cancel orders, close accounts or refuse service to anyone who breaks these rules, and take any action permitted by law. Paid orders that we cancel for this reason are refunded, except where the law allows us to withhold an amount, for example in a case of fraud.
              </p>
            </section>

            {/* 17. Third-party links and services */}
            <section className="space-y-3 text-sm sm:text-[15.5px] font-sans leading-relaxed text-[#122E46]/90">
              <h2 className="text-lg sm:text-xl font-sans font-semibold text-[#122E46]">
                17. Third-party links and services
              </h2>
              <p>
                Our website may link to, or use, third-party websites and services, such as a laboratory&apos;s certificate verification page, courier tracking pages, payment gateways, WhatsApp and social media. These are run by others and governed by their own terms and privacy policies. We are not responsible for their content or services, but we will always help you with anything related to your Svastiman order.
              </p>
            </section>

            {/* 18. Limitation of liability */}
            <section className="space-y-3 text-sm sm:text-[15.5px] font-sans leading-relaxed text-[#122E46]/90">
              <h2 className="text-lg sm:text-xl font-sans font-semibold text-[#122E46]">
                18. Limitation of liability
              </h2>
              <ul className="list-disc pl-5 space-y-2">
                <li>
                  <strong className="font-semibold text-[#122E46]">What we are responsible for:</strong> we are responsible for delivering the products you order as described, and for the remedies set out in our Shipping, Return and Refund Policies and under Indian consumer law.
                </li>
                <li>
                  <strong className="font-semibold text-[#122E46]">Our website:</strong> we work to keep svastiman.com available, accurate and secure, but cannot promise it will always be uninterrupted or error-free. We may suspend parts of it for maintenance or updates.
                </li>
                <li>
                  <strong className="font-semibold text-[#122E46]">Limits:</strong> to the extent permitted by law, Svastiman Spiritual Private Limited, its directors, employees and agents are not liable for any indirect or consequential loss, such as loss of profit, business or opportunity, that was not reasonably foreseeable when you placed your order, or for any loss arising from your reliance on the traditional, spiritual or astrological meanings of a product. Subject to the paragraph below, our total liability for any claim relating to an order is limited to the amount you paid for that order.
                </li>
                <li>
                  <strong className="font-semibold text-[#122E46]">What we do not exclude:</strong> nothing in these Terms excludes or limits our liability for death or personal injury caused by our negligence, for fraud, for any liability that cannot be excluded or limited under Indian law, or your rights under the Consumer Protection Act, 2019, including your rights and remedies for defective goods, deficiency in service, unfair trade practices and product liability.
                </li>
              </ul>
            </section>

            {/* 19. Indemnity */}
            <section className="space-y-3 text-sm sm:text-[15.5px] font-sans leading-relaxed text-[#122E46]/90">
              <h2 className="text-lg sm:text-xl font-sans font-semibold text-[#122E46]">
                19. Indemnity
              </h2>
              <p>
                You agree to compensate Svastiman Spiritual Private Limited for any reasonable loss, damage, cost or expense (including reasonable legal fees) arising from a claim made by a third party because of your fraud, your misuse of our website, content you post that infringes someone&apos;s rights, or your breach of these Terms or of any law. This does not apply to the extent the loss was caused by us.
              </p>
            </section>

            {/* 20. Force majeure */}
            <section className="space-y-3 text-sm sm:text-[15.5px] font-sans leading-relaxed text-[#122E46]/90">
              <h2 className="text-lg sm:text-xl font-sans font-semibold text-[#122E46]">
                20. Force majeure
              </h2>
              <p>
                We are not responsible for any delay or failure to perform our obligations caused by events beyond our reasonable control, such as natural disasters, floods, heavy rain, epidemics, fire, war, riots, strikes, government action or restrictions, courier or network disruptions, or failures of power, internet or third-party platforms. If this happens, we will tell you, do our best to limit the delay, and, if your order cannot be fulfilled within a reasonable time, you may cancel it for a full refund.
              </p>
            </section>

            {/* 21. Suspension and termination */}
            <section className="space-y-3 text-sm sm:text-[15.5px] font-sans leading-relaxed text-[#122E46]/90">
              <h2 className="text-lg sm:text-xl font-sans font-semibold text-[#122E46]">
                21. Suspension and termination
              </h2>
              <p>
                You may stop using our website at any time. We may suspend or end your access to our website if you break these Terms, as described in Sections 4 and 16. Sections that by their nature should continue, such as those on intellectual property, liability, indemnity and governing law, continue to apply after termination. Termination does not affect any order already paid for, which we will either deliver or refund.
              </p>
            </section>

            {/* 22. Governing law and disputes */}
            <section className="space-y-3 text-sm sm:text-[15.5px] font-sans leading-relaxed text-[#122E46]/90">
              <h2 className="text-lg sm:text-xl font-sans font-semibold text-[#122E46]">
                22. Governing law and disputes
              </h2>
              <ul className="list-disc pl-5 space-y-2">
                <li>These Terms are governed by the laws of India.</li>
                <li>If you have a concern, please contact us first (see Section 25). Most issues can be settled quickly and amicably.</li>
                <li>Subject to the paragraph below, the courts at New Delhi have exclusive jurisdiction over any dispute arising from these Terms or your use of svastiman.com.</li>
                <li>This does not affect your rights as a consumer. You may file a complaint with the appropriate Consumer Commission, including the one where you live or work, through e-Daakhil (edaakhil.nic.in), as the Consumer Protection Act, 2019 allows.</li>
              </ul>
            </section>

            {/* 23. General */}
            <section className="space-y-3 text-sm sm:text-[15.5px] font-sans leading-relaxed text-[#122E46]/90">
              <h2 className="text-lg sm:text-xl font-sans font-semibold text-[#122E46]">
                23. General
              </h2>
              <ul className="list-disc pl-5 space-y-2">
                <li>
                  <strong className="font-semibold text-[#122E46]">Entire agreement:</strong> these Terms, together with our Shipping, Return, Refund and Privacy Policies, are the entire agreement between you and us about your use of svastiman.com and your orders.
                </li>
                <li>
                  <strong className="font-semibold text-[#122E46]">Severability:</strong> if any part of these Terms is found to be invalid or unenforceable, the rest remains in full effect.
                </li>
                <li>
                  <strong className="font-semibold text-[#122E46]">No waiver:</strong> if we do not enforce a right straight away, we can still enforce it later.
                </li>
                <li>
                  <strong className="font-semibold text-[#122E46]">Assignment:</strong> you may not transfer your rights under these Terms to anyone else. We may transfer ours as part of a reorganisation, merger or sale of our business, without reducing your rights.
                </li>
                <li>
                  <strong className="font-semibold text-[#122E46]">Third parties:</strong> these Terms are between you and us. No one else has any rights under them.
                </li>
                <li>Headings are for convenience only and do not affect how these Terms are read.</li>
              </ul>
            </section>

            {/* 24. Changes to these Terms */}
            <section className="space-y-3 text-sm sm:text-[15.5px] font-sans leading-relaxed text-[#122E46]/90">
              <h2 className="text-lg sm:text-xl font-sans font-semibold text-[#122E46]">
                24. Changes to these Terms
              </h2>
              <p>
                Svastiman Spiritual Private Limited may update these Terms from time to time. Any change will be published on this page with a new &ldquo;Last updated&rdquo; date at the top. The version that applies to your order is the one published on this page on the date you placed your order. If you continue to use svastiman.com after a change is published, the updated Terms apply to that use.
              </p>
            </section>

            {/* 25. Contact us and grievance redressal */}
            <section className="space-y-3 text-sm sm:text-[15.5px] font-sans leading-relaxed text-[#122E46]/90">
              <h2 className="text-lg sm:text-xl font-sans font-semibold text-[#122E46]">
                25. Contact us and grievance redressal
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
                  In line with the Consumer Protection (E-Commerce) Rules, 2020, the Information Technology Act, 2000 and the rules made under it, and the Digital Personal Data Protection Act, 2023, the Grievance Officer of Svastiman Spiritual Private Limited is:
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
                If you are not satisfied with our response, you can contact the National Consumer Helpline on 1915 or at consumerhelpline.gov.in, or file a complaint with the appropriate Consumer Commission through e-Daakhil (edaakhil.nic.in). For concerns about your personal data, please see our{" "}
                <Link href="/privacy-policy" className="underline hover:text-[#B08328]">
                  Privacy Policy
                </Link>
                .
              </p>
            </section>

            {/* 26. Seller details */}
            <section className="space-y-2 text-sm sm:text-[15.5px] font-sans leading-relaxed text-[#122E46]/90">
              <h2 className="text-lg sm:text-xl font-sans font-semibold text-[#122E46]">
                26. Seller details
              </h2>
              <p>Legal name: Svastiman Spiritual Private Limited</p>
              <p>Brand: Svastiman</p>
              <p>Registered address: D 10/1, Basement, Okhla Industrial Area Phase 2, New Delhi 110020</p>
              <p>Dispatch and returns address: D 10/1, Basement, Okhla Industrial Area Phase 2, New Delhi 110020</p>
              <p>GSTIN: 07ABUCS3725Q1ZD</p>
              <p>Website: svastiman.com</p>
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
