"use client";

import React from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CartDrawer } from "@/components/cart/CartDrawer";
import { BottomNav } from "@/components/layout/BottomNav";
import { CartProvider } from "@/context/CartContext";

export default function PrivacyPolicyPage() {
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
                Privacy Policy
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
                What you share with us is held the way a mala is held: gently, with care, and only for as long as it is needed. Your trust is as sacred to us as every bead we string, and we keep it just as faithfully.
              </p>
              <p>
                Thank you for choosing Svastiman. To string, pack and deliver a bracelet or mala to you, we need to know a little about you. This page explains what personal data we collect, why we collect it, who we share it with, how long we keep it, how we protect it, and the rights you have over it. You can browse svastiman.com without telling us who you are. We collect personal data only when you choose to share it with us, or as described in Section 2.3 when you browse.
              </p>
              <p>
                This policy is published by Svastiman Spiritual Private Limited (&ldquo;Svastiman&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo; or &ldquo;our&rdquo;), which decides why and how your personal data is processed and is the Data Fiduciary for it. It is written to meet the Digital Personal Data Protection Act, 2023 (&ldquo;DPDP Act&rdquo;) and the Digital Personal Data Protection Rules, 2025 (&ldquo;DPDP Rules&rdquo;) as they come into force, the Information Technology Act, 2000, and the Information Technology (Reasonable Security Practices and Procedures and Sensitive Personal Data or Information) Rules, 2011 (&ldquo;SPDI Rules&rdquo;). It forms part of, and should be read with, our Terms of Service. It does not limit any right you have under Indian law.
              </p>
            </div>

            {/* 1. At a glance */}
            <section className="space-y-3">
              <h2 className="text-lg sm:text-xl font-sans font-semibold text-[#122E46]">
                1. At a glance
              </h2>
              <ul className="list-disc pl-5 space-y-2 text-sm sm:text-[15.5px] font-sans leading-relaxed text-[#122E46]/90">
                <li>We collect only what we need to take, deliver and support your order, and, if you agree, to stay in touch with you.</li>
                <li>We never see or store your full card details. Payments are handled by secure, RBI-authorised payment gateways.</li>
                <li>We do not sell your personal data.</li>
                <li>Marketing is your choice. You can stop emails, SMS and WhatsApp offers at any time, and doing so never affects your orders.</li>
                <li>You can ask us to see, correct or erase your data, withdraw your consent, or nominate someone to act for you.</li>
                <li>
                  Questions or complaints? Write to our Grievance Officer at{" "}
                  <a href="mailto:support@svastiman.com" className="underline hover:text-[#B08328]">
                    support@svastiman.com
                  </a>{" "}
                  (see Section 15).
                </li>
              </ul>
            </section>

            {/* 2. The personal data we collect */}
            <section className="space-y-5">
              <h2 className="text-lg sm:text-xl font-sans font-semibold text-[#122E46]">
                2. The personal data we collect
              </h2>

              <div className="space-y-3">
                <h3 className="text-base sm:text-lg font-sans font-semibold text-[#122E46]">
                  2.1 Data you give us
                </h3>
                <div className="overflow-x-auto border border-[#122E46]/15 bg-white/60 backdrop-blur-xs">
                  <table className="w-full text-left border-collapse text-xs sm:text-sm font-sans">
                    <thead>
                      <tr className="border-b border-[#122E46]/15 bg-[#122E46]/5 text-[#122E46]">
                        <th className="py-3 px-4 font-semibold">Category</th>
                        <th className="py-3 px-4 font-semibold">What it includes</th>
                        <th className="py-3 px-4 font-semibold">When we collect it</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#122E46]/10 text-[#122E46]/90">
                      <tr>
                        <td className="py-3 px-4 font-medium align-top">Identity and contact details</td>
                        <td className="py-3 px-4 align-top">Name, email address, mobile number, WhatsApp number</td>
                        <td className="py-3 px-4 align-top">When you place an order, create an account, sign up for updates or contact us</td>
                      </tr>
                      <tr>
                        <td className="py-3 px-4 font-medium align-top">Delivery and billing details</td>
                        <td className="py-3 px-4 align-top">Shipping and billing address, pin code, landmark, and GSTIN if you ask for a business invoice</td>
                        <td className="py-3 px-4 align-top">At checkout</td>
                      </tr>
                      <tr>
                        <td className="py-3 px-4 font-medium align-top">Order details</td>
                        <td className="py-3 px-4 align-top">Products bought, bracelet or mala size, personalisation or energisation instructions, order value, discount codes used, order and return history</td>
                        <td className="py-3 px-4 align-top">When you order, cancel or raise a return</td>
                      </tr>
                      <tr>
                        <td className="py-3 px-4 font-medium align-top">Payment details</td>
                        <td className="py-3 px-4 align-top">Payment method, transaction reference and payment status. For COD refunds only: account holder name, bank account number and IFSC, or UPI ID</td>
                        <td className="py-3 px-4 align-top">At checkout, or when we refund a COD order</td>
                      </tr>
                      <tr>
                        <td className="py-3 px-4 font-medium align-top">Support conversations</td>
                        <td className="py-3 px-4 align-top">Messages, emails, call notes, and the photos and unboxing videos you send us with a claim</td>
                        <td className="py-3 px-4 align-top">When you contact us by email, phone or WhatsApp</td>
                      </tr>
                      <tr>
                        <td className="py-3 px-4 font-medium align-top">Reviews and feedback</td>
                        <td className="py-3 px-4 align-top">Your rating, review text, photos, and the name you choose to show with it</td>
                        <td className="py-3 px-4 align-top">When you write a review, answer a survey or send feedback</td>
                      </tr>
                      <tr>
                        <td className="py-3 px-4 font-medium align-top">Account details</td>
                        <td className="py-3 px-4 align-top">Login email or mobile number, saved addresses and order history</td>
                        <td className="py-3 px-4 align-top">If you create an account on svastiman.com</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="space-y-3 text-sm sm:text-[15.5px] font-sans leading-relaxed text-[#122E46]/90">
                <h3 className="text-base sm:text-lg font-sans font-semibold text-[#122E46]">
                  2.2 Payment card data
                </h3>
                <p>
                  When you pay by card, UPI, net banking or wallet, you enter your payment details on the secure page of our payment gateway or of Shopify&apos;s checkout. Svastiman does not receive, see or store your full card number, CVV, UPI PIN, net banking password or OTP. We receive only a confirmation that the payment succeeded or failed, a transaction reference and, in some cases, the last four digits of the card. Card payments are processed in line with the Payment Card Industry Data Security Standard (PCI DSS) and Reserve Bank of India rules.
                </p>
                <p className="font-medium text-[#122E46]">
                  For your safety: Svastiman will never ask for your PIN, OTP, password or card CVV by phone, email or WhatsApp.
                </p>
              </div>

              <div className="space-y-3 text-sm sm:text-[15.5px] font-sans leading-relaxed text-[#122E46]/90">
                <h3 className="text-base sm:text-lg font-sans font-semibold text-[#122E46]">
                  2.3 Data collected automatically when you browse
                </h3>
                <p>
                  When you visit svastiman.com, our store platform and the tools we use collect some information automatically through cookies, pixels, tags and log files:
                </p>
                <ul className="list-disc pl-5 space-y-1.5">
                  <li>device and browser type, operating system, language and screen size</li>
                  <li>IP address and approximate location (city or region, not precise GPS location)</li>
                  <li>pages and products you view, searches, items added to your cart, and how you reached our site (for example from an ad, a search engine or a link)</li>
                  <li>the date, time and length of your visit, and technical logs used to keep the site secure and working</li>
                </ul>
                <p>Cookies are explained in Section 8.</p>
              </div>

              <div className="space-y-3 text-sm sm:text-[15.5px] font-sans leading-relaxed text-[#122E46]/90">
                <h3 className="text-base sm:text-lg font-sans font-semibold text-[#122E46]">
                  2.4 Data from others
                </h3>
                <ul className="list-disc pl-5 space-y-1.5">
                  <li>Couriers tell us about delivery attempts, delivery status and proof of delivery.</li>
                  <li>Payment gateways confirm payment status, refunds and chargebacks, and may flag transactions as possibly fraudulent.</li>
                  <li>Advertising and social media platforms such as Meta (Facebook and Instagram) and Google may share aggregated or limited information about how people responded to our ads.</li>
                  <li>Someone ordering a gift for you may give us your name, address and phone number so we can deliver it. If you share another person&apos;s details with us, please make sure they are happy for you to do so.</li>
                </ul>
              </div>

              <div className="space-y-3 text-sm sm:text-[15.5px] font-sans leading-relaxed text-[#122E46]/90">
                <h3 className="text-base sm:text-lg font-sans font-semibold text-[#122E46]">
                  2.5 Data we do not collect
                </h3>
                <p>
                  We do not ask for, and ask you not to send us, Aadhaar, PAN, passport details, passwords, health or medical records, or biometric data. If a support conversation ever needs more than your order details, we will tell you why.
                </p>
              </div>
            </section>

            {/* 3. Why we use your personal data */}
            <section className="space-y-4">
              <h2 className="text-lg sm:text-xl font-sans font-semibold text-[#122E46]">
                3. Why we use your personal data
              </h2>
              <div className="overflow-x-auto border border-[#122E46]/15 bg-white/60 backdrop-blur-xs">
                <table className="w-full text-left border-collapse text-xs sm:text-sm font-sans">
                  <thead>
                    <tr className="border-b border-[#122E46]/15 bg-[#122E46]/5 text-[#122E46]">
                      <th className="py-3 px-4 font-semibold">Purpose</th>
                      <th className="py-3 px-4 font-semibold">Data used</th>
                      <th className="py-3 px-4 font-semibold">Basis</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#122E46]/10 text-[#122E46]/90">
                    <tr>
                      <td className="py-3 px-4 align-top">Taking, confirming, packing and delivering your order, including COD confirmation calls</td>
                      <td className="py-3 px-4 align-top">Identity, contact, delivery, order and payment details</td>
                      <td className="py-3 px-4 align-top">Data you provide voluntarily for this purpose (DPDP Act, section 7(a)) and your consent</td>
                    </tr>
                    <tr>
                      <td className="py-3 px-4 align-top">Taking payments, issuing GST invoices and processing refunds</td>
                      <td className="py-3 px-4 align-top">Identity, billing, order and payment details</td>
                      <td className="py-3 px-4 align-top">Data you provide for this purpose, and compliance with law</td>
                    </tr>
                    <tr>
                      <td className="py-3 px-4 align-top">Customer support, returns, replacements and grievances</td>
                      <td className="py-3 px-4 align-top">Contact, order and support details, photos and videos</td>
                      <td className="py-3 px-4 align-top">Data you provide for this purpose</td>
                    </tr>
                    <tr>
                      <td className="py-3 px-4 align-top">Order and delivery updates by email, SMS and WhatsApp (not promotional)</td>
                      <td className="py-3 px-4 align-top">Contact and order details</td>
                      <td className="py-3 px-4 align-top">Data you provide for this purpose</td>
                    </tr>
                    <tr>
                      <td className="py-3 px-4 align-top">Running, securing and improving our website, and preventing fraud, misuse and repeated COD refusals</td>
                      <td className="py-3 px-4 align-top">Browsing, device, order and payment details</td>
                      <td className="py-3 px-4 align-top">Your consent for non-essential cookies, and data you provide for this purpose</td>
                    </tr>
                    <tr>
                      <td className="py-3 px-4 align-top">Marketing by email, SMS and WhatsApp: new collections, offers, festival greetings</td>
                      <td className="py-3 px-4 align-top">Name and contact details, order history</td>
                      <td className="py-3 px-4 align-top">Your consent, which you can withdraw at any time</td>
                    </tr>
                    <tr>
                      <td className="py-3 px-4 align-top">Personalised advertising on platforms such as Meta and Google, and measuring how our ads perform</td>
                      <td className="py-3 px-4 align-top">Browsing data, cookie identifiers, and hashed (scrambled) email or phone number</td>
                      <td className="py-3 px-4 align-top">Your consent, which you can withdraw at any time</td>
                    </tr>
                    <tr>
                      <td className="py-3 px-4 align-top">Publishing your review on our website</td>
                      <td className="py-3 px-4 align-top">Review, rating, photos and display name</td>
                      <td className="py-3 px-4 align-top">Your consent</td>
                    </tr>
                    <tr>
                      <td className="py-3 px-4 align-top">Meeting legal, tax, accounting and regulatory obligations, and responding to lawful requests</td>
                      <td className="py-3 px-4 align-top">Order, invoice, payment and support records</td>
                      <td className="py-3 px-4 align-top">Compliance with law (DPDP Act, section 7)</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p className="text-sm sm:text-[15.5px] font-sans leading-relaxed text-[#122E46]/90">
                We use your data only for the purposes above, or for a purpose closely connected with them that you would reasonably expect. If we want to use it for a new purpose, we will tell you and, where needed, ask for your consent first.
              </p>
            </section>

            {/* 4. Your consent */}
            <section className="space-y-3 text-sm sm:text-[15.5px] font-sans leading-relaxed text-[#122E46]/90">
              <h2 className="text-lg sm:text-xl font-sans font-semibold text-[#122E46]">
                4. Your consent
              </h2>
              <ul className="list-disc pl-5 space-y-2">
                <li>
                  <strong className="font-semibold text-[#122E46]">Clear notice and consent:</strong> where we rely on consent, we ask for it clearly, for a specific purpose, with this notice available to you. Consent for marketing, personalised advertising and non-essential cookies is always separate, optional and never pre-ticked.
                </li>
                <li>
                  <strong className="font-semibold text-[#122E46]">Withdrawing consent:</strong> you can withdraw any consent at any time, as easily as you gave it:
                  <ul className="list-disc pl-5 mt-1.5 space-y-1">
                    <li>Email: click &ldquo;Unsubscribe&rdquo; at the bottom of any marketing email.</li>
                    <li>SMS: follow the opt-out instructions in the message.</li>
                    <li>WhatsApp: reply &ldquo;STOP&rdquo; to any promotional message, or tell us in the chat.</li>
                    <li>Cookies: change your choices through the cookie banner or the cookie settings link on our website, or in your browser settings.</li>
                    <li>
                      Anything else: write to{" "}
                      <a href="mailto:support@svastiman.com" className="underline hover:text-[#B08328]">
                        support@svastiman.com
                      </a>{" "}
                      or WhatsApp +91 98103 95588.
                    </li>
                  </ul>
                </li>
                <li>
                  <strong className="font-semibold text-[#122E46]">What happens when you withdraw:</strong> we stop the processing that relied on that consent within a reasonable time, and we will ask our service providers to stop too. Withdrawal does not affect anything we lawfully did before it.
                </li>
                <li>
                  <strong className="font-semibold text-[#122E46]">Effect on your orders:</strong> withdrawing marketing or advertising consent never affects your orders. If you withdraw consent for data we need to deliver an order or handle a claim, such as your address or phone number, we may not be able to complete that order or claim. We will tell you if this applies.
                </li>
                <li>
                  <strong className="font-semibold text-[#122E46]">Consent Managers:</strong> once Consent Managers registered with the Data Protection Board of India are available, you may also give, manage and withdraw your consent through one of them.
                </li>
              </ul>
            </section>

            {/* 5. Who we share your data with */}
            <section className="space-y-4 text-sm sm:text-[15.5px] font-sans leading-relaxed text-[#122E46]/90">
              <h2 className="text-lg sm:text-xl font-sans font-semibold text-[#122E46]">
                5. Who we share your data with
              </h2>
              <p>
                We share personal data only with those who need it to serve you, and only what each of them needs. We do not sell your personal data.
              </p>
              <div className="overflow-x-auto border border-[#122E46]/15 bg-white/60 backdrop-blur-xs">
                <table className="w-full text-left border-collapse text-xs sm:text-sm font-sans">
                  <thead>
                    <tr className="border-b border-[#122E46]/15 bg-[#122E46]/5 text-[#122E46]">
                      <th className="py-3 px-4 font-semibold">Recipient</th>
                      <th className="py-3 px-4 font-semibold">What they receive</th>
                      <th className="py-3 px-4 font-semibold">Why</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#122E46]/10 text-[#122E46]/90">
                    <tr>
                      <td className="py-3 px-4 font-medium align-top">Shopify (our e-commerce platform)</td>
                      <td className="py-3 px-4 align-top">Order, account, contact, delivery and browsing details</td>
                      <td className="py-3 px-4 align-top">
                        To host our online store, checkout and customer accounts. Shopify&apos;s privacy policy:{" "}
                        <a
                          href="https://www.shopify.com/legal/privacy"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="underline hover:text-[#B08328]"
                        >
                          www.shopify.com/legal/privacy
                        </a>
                      </td>
                    </tr>
                    <tr>
                      <td className="py-3 px-4 font-medium align-top">Payment gateways and banks (RBI-authorised payment aggregators)</td>
                      <td className="py-3 px-4 align-top">Order value, contact details, and the payment details you enter on their page</td>
                      <td className="py-3 px-4 align-top">To process payments, refunds and fraud checks</td>
                    </tr>
                    <tr>
                      <td className="py-3 px-4 font-medium align-top">Courier and logistics partners, and India Post</td>
                      <td className="py-3 px-4 align-top">Name, delivery address, phone number, order weight and COD amount</td>
                      <td className="py-3 px-4 align-top">To deliver your order, collect COD payments and arrange reverse pickups</td>
                    </tr>
                    <tr>
                      <td className="py-3 px-4 font-medium align-top">WhatsApp (Meta) and our WhatsApp, SMS and email service providers</td>
                      <td className="py-3 px-4 align-top">Name, phone number, email address and message content</td>
                      <td className="py-3 px-4 align-top">To send order updates, answer your messages and, with your consent, send offers</td>
                    </tr>
                    <tr>
                      <td className="py-3 px-4 font-medium align-top">Analytics providers, such as Google Analytics and Shopify analytics</td>
                      <td className="py-3 px-4 align-top">Browsing and device data, cookie identifiers</td>
                      <td className="py-3 px-4 align-top">To understand how our website is used and improve it</td>
                    </tr>
                    <tr>
                      <td className="py-3 px-4 font-medium align-top">Advertising platforms, such as Meta (Facebook and Instagram) and Google</td>
                      <td className="py-3 px-4 align-top">Cookie and pixel data, and, with your consent, hashed email or phone number</td>
                      <td className="py-3 px-4 align-top">To show relevant ads and measure how our ads perform</td>
                    </tr>
                    <tr>
                      <td className="py-3 px-4 font-medium align-top">Review, customer support and other apps that work within our store</td>
                      <td className="py-3 px-4 align-top">Name, email, order details, and your review</td>
                      <td className="py-3 px-4 align-top">To collect and display reviews and run customer support</td>
                    </tr>
                    <tr>
                      <td className="py-3 px-4 font-medium align-top">Testing laboratories</td>
                      <td className="py-3 px-4 align-top">Product details only, never your personal data, unless you ask us to help with a certificate query</td>
                      <td className="py-3 px-4 align-top">To issue certificates of authenticity</td>
                    </tr>
                    <tr>
                      <td className="py-3 px-4 font-medium align-top">Professional advisers, such as our chartered accountants, auditors and lawyers</td>
                      <td className="py-3 px-4 align-top">Records needed for their work</td>
                      <td className="py-3 px-4 align-top">To keep accounts, audit and get advice, under a duty of confidentiality</td>
                    </tr>
                    <tr>
                      <td className="py-3 px-4 font-medium align-top">Government, regulators, courts and law enforcement</td>
                      <td className="py-3 px-4 align-top">What the law requires</td>
                      <td className="py-3 px-4 align-top">To comply with law, lawful orders and requests, and to protect our rights, our customers and the public</td>
                    </tr>
                    <tr>
                      <td className="py-3 px-4 font-medium align-top">A buyer of, or successor to, our business</td>
                      <td className="py-3 px-4 align-top">Customer records</td>
                      <td className="py-3 px-4 align-top">If our business is merged, sold or restructured, under the same protections as this policy</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p>
                Our service providers (Data Processors) act on our instructions under contracts that require them to keep your data secure and confidential and use it only to provide their service to us. Some platforms, such as Shopify, Meta and Google, also have their own privacy policies, which govern any data they use for their own purposes.
              </p>
            </section>

            {/* 6. Storage and transfer outside India */}
            <section className="space-y-3 text-sm sm:text-[15.5px] font-sans leading-relaxed text-[#122E46]/90">
              <h2 className="text-lg sm:text-xl font-sans font-semibold text-[#122E46]">
                6. Storage and transfer outside India
              </h2>
              <p>
                Some of our service providers, including Shopify, Meta and Google, may store or process your data on servers outside India. Where this happens, we make sure the transfer is allowed under the DPDP Act, including any restrictions the Government of India notifies, and that your data stays protected in line with this policy.
              </p>
            </section>

            {/* 7. Marketing and how to opt out */}
            <section className="space-y-3 text-sm sm:text-[15.5px] font-sans leading-relaxed text-[#122E46]/90">
              <h2 className="text-lg sm:text-xl font-sans font-semibold text-[#122E46]">
                7. Marketing and how to opt out
              </h2>
              <ul className="list-disc pl-5 space-y-2">
                <li>We send promotional emails, SMS and WhatsApp messages only if you have agreed to receive them, for example by ticking a box at checkout or messaging us to opt in.</li>
                <li>You can opt out at any time as described in Section 4. We will act on your request promptly.</li>
                <li>Even after you opt out, we will still send messages about your orders, deliveries, refunds and claims, because these are part of serving you.</li>
                <li>We respect the Telecom Regulatory Authority of India&apos;s rules on commercial communications. If your number is registered on the National Customer Preference Register (Do Not Disturb), we will not send you promotional SMS or calls.</li>
                <li>
                  <strong className="font-semibold text-[#122E46]">Personalised ads:</strong> you can control the ads you see on other platforms in your account settings with them, for example{" "}
                  <a
                    href="https://www.facebook.com/adpreferences"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline hover:text-[#B08328]"
                  >
                    www.facebook.com/adpreferences
                  </a>{" "}
                  and{" "}
                  <a
                    href="https://myadcenter.google.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline hover:text-[#B08328]"
                  >
                    myadcenter.google.com
                  </a>
                  . To opt out of Google Analytics, you can use{" "}
                  <a
                    href="https://tools.google.com/dlpage/gaoptout"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline hover:text-[#B08328]"
                  >
                    tools.google.com/dlpage/gaoptout
                  </a>
                  .
                </li>
              </ul>
            </section>

            {/* 8. Cookies and similar technologies */}
            <section className="space-y-4 text-sm sm:text-[15.5px] font-sans leading-relaxed text-[#122E46]/90">
              <h2 className="text-lg sm:text-xl font-sans font-semibold text-[#122E46]">
                8. Cookies and similar technologies
              </h2>
              <p>
                Cookies are small text files placed on your device when you visit a website. Pixels and tags are small pieces of code that do a similar job. We use them in four ways:
              </p>
              <div className="overflow-x-auto border border-[#122E46]/15 bg-white/60 backdrop-blur-xs">
                <table className="w-full text-left border-collapse text-xs sm:text-sm font-sans">
                  <thead>
                    <tr className="border-b border-[#122E46]/15 bg-[#122E46]/5 text-[#122E46]">
                      <th className="py-3 px-4 font-semibold">Type</th>
                      <th className="py-3 px-4 font-semibold">What they do</th>
                      <th className="py-3 px-4 font-semibold">Can you switch them off?</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#122E46]/10 text-[#122E46]/90">
                    <tr>
                      <td className="py-3 px-4 font-medium align-top">Strictly necessary</td>
                      <td className="py-3 px-4 align-top">Keep your cart, run the checkout, keep you signed in, remember your cookie choices and keep the site secure. These are set mainly by Shopify.</td>
                      <td className="py-3 px-4 align-top">No, the store cannot work without them</td>
                    </tr>
                    <tr>
                      <td className="py-3 px-4 font-medium align-top">Preferences</td>
                      <td className="py-3 px-4 align-top">Remember choices such as recently viewed items</td>
                      <td className="py-3 px-4 align-top">Yes</td>
                    </tr>
                    <tr>
                      <td className="py-3 px-4 font-medium align-top">Analytics</td>
                      <td className="py-3 px-4 align-top">Tell us how many people visit, which pages they view and how they found us, so we can improve the site (for example Shopify analytics and Google Analytics)</td>
                      <td className="py-3 px-4 align-top">Yes</td>
                    </tr>
                    <tr>
                      <td className="py-3 px-4 font-medium align-top">Marketing</td>
                      <td className="py-3 px-4 align-top">Help us show relevant ads on platforms such as Meta and Google and measure how they perform (for example the Meta Pixel and Google Ads tags)</td>
                      <td className="py-3 px-4 align-top">Yes</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <ul className="list-disc pl-5 space-y-2">
                <li>
                  <strong className="font-semibold text-[#122E46]">Your choices:</strong> when you first visit, our cookie banner lets you accept or decline non-essential cookies. You can change your choice at any time through the cookie settings link on our website, or by blocking or deleting cookies in your browser settings. Blocking some cookies may affect how parts of the site work. More information is available at{" "}
                  <a
                    href="http://www.allaboutcookies.org/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline hover:text-[#B08328]"
                  >
                    www.allaboutcookies.org
                  </a>
                  .
                </li>
                <li>
                  <strong className="font-semibold text-[#122E46]">How long they last:</strong> session cookies are deleted when you close your browser. Persistent cookies stay for a set time, usually between 30 minutes and two years, unless you delete them sooner.
                </li>
                <li>
                  <strong className="font-semibold text-[#122E46]">Do Not Track:</strong> there is no common standard for &ldquo;Do Not Track&rdquo; browser signals, so our website does not respond to them. Please use the cookie settings above instead.
                </li>
              </ul>
            </section>

            {/* 9. How long we keep your data */}
            <section className="space-y-4 text-sm sm:text-[15.5px] font-sans leading-relaxed text-[#122E46]/90">
              <h2 className="text-lg sm:text-xl font-sans font-semibold text-[#122E46]">
                9. How long we keep your data
              </h2>
              <p>
                We keep personal data only for as long as we need it for the purposes in this policy, or as long as the law requires. Then we delete it or anonymise it so that it no longer identifies you.
              </p>
              <div className="overflow-x-auto border border-[#122E46]/15 bg-white/60 backdrop-blur-xs">
                <table className="w-full text-left border-collapse text-xs sm:text-sm font-sans">
                  <thead>
                    <tr className="border-b border-[#122E46]/15 bg-[#122E46]/5 text-[#122E46]">
                      <th className="py-3 px-4 font-semibold">Data</th>
                      <th className="py-3 px-4 font-semibold">How long we keep it</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#122E46]/10 text-[#122E46]/90">
                    <tr>
                      <td className="py-3 px-4 font-medium align-top">Orders, invoices, payment and refund records</td>
                      <td className="py-3 px-4 align-top">At least 8 years from the end of the financial year, as required by the Companies Act, 2013 and GST law</td>
                    </tr>
                    <tr>
                      <td className="py-3 px-4 font-medium align-top">Support conversations, claim photos and unboxing videos</td>
                      <td className="py-3 px-4 align-top">Until the matter is closed, and then up to 3 years, in case of any dispute or legal claim</td>
                    </tr>
                    <tr>
                      <td className="py-3 px-4 font-medium align-top">Account details and saved addresses</td>
                      <td className="py-3 px-4 align-top">While your account is active. If you have not ordered, signed in or contacted us for 3 years, we will remind you at least 48 hours in advance and then delete the account, unless you sign in or contact us</td>
                    </tr>
                    <tr>
                      <td className="py-3 px-4 font-medium align-top">Marketing preferences</td>
                      <td className="py-3 px-4 align-top">Until you withdraw consent. We keep a record of your opt-out so that we do not contact you again</td>
                    </tr>
                    <tr>
                      <td className="py-3 px-4 font-medium align-top">Cookie and analytics data</td>
                      <td className="py-3 px-4 align-top">For the cookie&apos;s lifetime, and in analytics reports for up to 26 months</td>
                    </tr>
                    <tr>
                      <td className="py-3 px-4 font-medium align-top">Website and processing logs</td>
                      <td className="py-3 px-4 align-top">At least 1 year, as required by the DPDP Rules, to keep our systems secure and investigate misuse</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p>
                If you ask us to erase your data, we will do so unless the law requires us to keep it. Where we must keep some records, such as invoices, we keep only what is required, only for as long as required, and use it only for that purpose.
              </p>
            </section>

            {/* 10. How we protect your data */}
            <section className="space-y-3 text-sm sm:text-[15.5px] font-sans leading-relaxed text-[#122E46]/90">
              <h2 className="text-lg sm:text-xl font-sans font-semibold text-[#122E46]">
                10. How we protect your data
              </h2>
              <p>
                We follow reasonable security practices and procedures in line with the SPDI Rules and the DPDP Rules, including:
              </p>
              <ul className="list-disc pl-5 space-y-2">
                <li>
                  <strong className="font-semibold text-[#122E46]">Encryption:</strong> svastiman.com uses HTTPS (TLS) encryption, so data you send us is encrypted in transit. Payments are processed on PCI DSS-compliant systems.
                </li>
                <li>
                  <strong className="font-semibold text-[#122E46]">Access control:</strong> only team members who need your data to do their work can access it, using individual logins with two-step verification where available.
                </li>
                <li>
                  <strong className="font-semibold text-[#122E46]">Trusted providers:</strong> we choose service providers with strong security standards and require them, by contract, to protect your data.
                </li>
                <li>
                  <strong className="font-semibold text-[#122E46]">Logs and monitoring:</strong> we keep access and processing logs so that unauthorised access can be detected and investigated.
                </li>
                <li>
                  <strong className="font-semibold text-[#122E46]">Care with what we hold:</strong> we limit the data we collect and delete what we no longer need.
                </li>
                <li>
                  <strong className="font-semibold text-[#122E46]">Personal data breach:</strong> if a breach affecting your personal data occurs, we will inform you without delay, explaining what happened, the likely impact, what we are doing about it and what you can do. We will also report it to the Data Protection Board of India and, where required, CERT-In, within the time limits the law sets.
                </li>
              </ul>
              <p>No system is completely secure, but we work hard to protect your data and to fix any weakness quickly.</p>
            </section>

            {/* 11. Your rights */}
            <section className="space-y-3 text-sm sm:text-[15.5px] font-sans leading-relaxed text-[#122E46]/90">
              <h2 className="text-lg sm:text-xl font-sans font-semibold text-[#122E46]">
                11. Your rights
              </h2>
              <p>As a Data Principal under the DPDP Act, you have the right to:</p>
              <ul className="list-disc pl-5 space-y-2">
                <li>
                  <strong className="font-semibold text-[#122E46]">Access:</strong> ask for a summary of the personal data we hold about you, how we process it, and the names of those we have shared it with and what we shared.
                </li>
                <li>
                  <strong className="font-semibold text-[#122E46]">Correction, completion and updating:</strong> ask us to correct inaccurate or misleading data, complete incomplete data, or update it. You can also update your account details yourself by signing in.
                </li>
                <li>
                  <strong className="font-semibold text-[#122E46]">Erasure:</strong> ask us to delete data we no longer need, or data we processed on the basis of consent you have withdrawn, unless the law requires us to keep it (see Section 9).
                </li>
                <li>
                  <strong className="font-semibold text-[#122E46]">Withdraw consent</strong> at any time (see Section 4).
                </li>
                <li>
                  <strong className="font-semibold text-[#122E46]">Grievance redressal:</strong> raise a complaint with our Grievance Officer about how we handle your data, and get a response (see Section 15).
                </li>
                <li>
                  <strong className="font-semibold text-[#122E46]">Nominate:</strong> nominate another person to exercise these rights on your behalf if you die or become unable to act because of unsoundness of mind or infirmity of body. To nominate someone, write to us with their name and contact details.
                </li>
              </ul>
              <p>
                <strong className="font-semibold text-[#122E46]">How to make a request:</strong> write to{" "}
                <a href="mailto:support@svastiman.com" className="underline hover:text-[#B08328]">
                  support@svastiman.com
                </a>{" "}
                or WhatsApp +91 98103 95588, with the subject &ldquo;Privacy request&rdquo;, telling us what you would like us to do. To protect you, we may ask you to confirm your identity, for example by replying from the email address or phone number linked to your orders. We will respond within 30 days of receiving your request and the details we need. Making a request is free.
              </p>
              <p>
                <strong className="font-semibold text-[#122E46]">Your duties:</strong> the DPDP Act also asks you to give accurate information, not to impersonate anyone else, and not to make false or frivolous complaints.
              </p>
            </section>

            {/* 12. Children */}
            <section className="space-y-3 text-sm sm:text-[15.5px] font-sans leading-relaxed text-[#122E46]/90">
              <h2 className="text-lg sm:text-xl font-sans font-semibold text-[#122E46]">
                12. Children
              </h2>
              <p>
                svastiman.com is meant for adults. You must be 18 or older to place an order or create an account. We do not knowingly collect personal data from anyone under 18, and we do not track or target advertising at children. A parent or legal guardian is welcome to buy for a child using their own details. If you believe a child has given us personal data without a parent&apos;s or guardian&apos;s consent, please write to{" "}
                <a href="mailto:support@svastiman.com" className="underline hover:text-[#B08328]">
                  support@svastiman.com
                </a>{" "}
                and we will delete it.
              </p>
            </section>

            {/* 13. Links to other websites */}
            <section className="space-y-3 text-sm sm:text-[15.5px] font-sans leading-relaxed text-[#122E46]/90">
              <h2 className="text-lg sm:text-xl font-sans font-semibold text-[#122E46]">
                13. Links to other websites
              </h2>
              <p>
                Our website, emails and messages may link to other websites and apps, such as a testing laboratory&apos;s certificate verification page, a courier&apos;s tracking page, or our social media pages. Their privacy practices are their own and are not covered by this policy. Please read their privacy policies before sharing data with them.
              </p>
            </section>

            {/* 14. Reviews and content you share publicly */}
            <section className="space-y-3 text-sm sm:text-[15.5px] font-sans leading-relaxed text-[#122E46]/90">
              <h2 className="text-lg sm:text-xl font-sans font-semibold text-[#122E46]">
                14. Reviews and content you share publicly
              </h2>
              <p>
                If you write a review, post a photo, or tag us on social media, what you share may be seen by others. Please do not include personal details such as your phone number or address in public content. You can ask us to remove your review from our website at any time.
              </p>
            </section>

            {/* 15. Contact us and grievance redressal */}
            <section className="space-y-3 text-sm sm:text-[15.5px] font-sans leading-relaxed text-[#122E46]/90">
              <h2 className="text-lg sm:text-xl font-sans font-semibold text-[#122E46]">
                15. Contact us and grievance redressal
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
                  In line with the Digital Personal Data Protection Act, 2023 and Rules, the Information Technology Act, 2000 and the SPDI Rules, 2011, and the Consumer Protection (E-Commerce) Rules, 2020, the Grievance Officer of Svastiman Spiritual Private Limited, who is also the person to contact for any question about the processing of your personal data, is:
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
                We will acknowledge your complaint within 48 hours of receiving it and resolve it within one month of receiving it. Please include your name, the email address or phone number you used with us, your order number if any, and details of your concern.
              </p>
              <p>
                If you are not satisfied with our response, you can complain to the Data Protection Board of India in the manner it provides, once you have first raised the matter with our Grievance Officer as the DPDP Act requires. For order-related concerns, you can also contact the National Consumer Helpline on 1915 or at consumerhelpline.gov.in.
              </p>
            </section>

            {/* 16. Company details */}
            <section className="space-y-2 text-sm sm:text-[15.5px] font-sans leading-relaxed text-[#122E46]/90">
              <h2 className="text-lg sm:text-xl font-sans font-semibold text-[#122E46]">
                16. Company details
              </h2>
              <p>Legal name: Svastiman Spiritual Private Limited</p>
              <p>Brand: Svastiman</p>
              <p>Registered address: D 10/1, Basement, Okhla Industrial Area Phase 2, New Delhi 110020</p>
              <p>GSTIN: 07ABUCS3725Q1ZD</p>
              <p>Website: svastiman.com</p>
            </section>

            {/* 17. Changes to this policy */}
            <section className="space-y-3 text-sm sm:text-[15.5px] font-sans leading-relaxed text-[#122E46]/90">
              <h2 className="text-lg sm:text-xl font-sans font-semibold text-[#122E46]">
                17. Changes to this policy
              </h2>
              <p>
                Svastiman Spiritual Private Limited may update this policy from time to time, for example when the law, our services or our service providers change. Any change will be published on this page with a new &ldquo;Last updated&rdquo; date at the top. If a change materially affects how we use your personal data, we will tell you by email or WhatsApp, or by a notice on our website, and ask for fresh consent where the law requires.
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
