"use client";

import { useState } from "react";
import Link from "next/link";
import { PiCheckCircleFill } from "react-icons/pi";
import Navbar from "@/components/Navbar";

const plans = [
  {
    index: 0,
    name: "Basic",
    price: "US $998",
    description:
      "Get a stunning, high-converting online presence — fast. Ideal for professionals, consultants, or small teams needing impact without the wait.",
    tag: null,
    features: [
      "Fully responsive design for all devices",
      "Conversion-optimized design + expert development",
      "Foundational SEO setup to help clients find you",
      "Fast, clean, and modern UI",
      "Private communication channel with our team",
      "Delivery in just 10–15 business days",
      "3 revisions for complete customization",
    ],
    ctaLabel: "Buy Now",
    ctaLink: "https://wa.me/254705429463?text=Hello!%20I'd%20like%20to%20pay%20for%20the%20Basic%20plan%20via%20M-Pesa.",
    ctaGradient: "from-emerald-500 to-blue-300",
  },
  {
    index: 1,
    tag: "Popular",
    name: "Premium",
    price: "US $3,299",
    description:
      "Perfect for growing businesses that can’t afford to look average. A powerful website built for conversion, speed, and trust — ready to help you scale.",
    features: [
      "Fully responsive on all screens",
      "Next.js + Tailwind CSS + blazing-fast performance",
      "Custom UI/UX design + full-stack development",
      "Complete SEO optimization (on-page + technical)",
      "24-hour support response time",
      "Private collaboration channel with dedicated updates",
      "Dedicated Project Manager to handle everything",
      "5 revisions for complete customization",
    ],
    ctaLabel: "Buy Now",
    ctaLink: "https://wa.me/254705429463?text=Hello!%20I'm%20ready%20to%20pay%20for%20the%20Premium%20plan%20via%20M-Pesa.",
    ctaGradient: "from-emerald-500 to-blue-300",
  },
  {
    index: 2,
    name: "Enterprise",
    price: "Let's Talk!",
    description:
      "Designed for serious founders and businesses ready to dominate. You get an elite-level web presence, strategy, and execution — all handled by our senior team.",
    tag: "Contact",
    features: [
      "Fully responsive on all screens — pixel-perfect",
      "Next.js + Tailwind CSS + custom CMS or backend",
      "Bespoke UI/UX design tailored to your brand",
      "Unlimited revisions for complete customization",
      "24-hour response support",
      "Private Slack/WhatsApp channel with our team",
      "Priority queue — your project takes the front seat",
      "Dedicated Project Manager to handle everything",
    ],
    ctaLabel: "Book a Discovery Call",
    ctaLink: "/book",
    ctaGradient: "from-orange-300 to-silver-100",
  },
];

const Pricing = () => {
  return (
    <div className="w-full md:items-center md:justify-center bg-black/[0.96] antialiased bg-grid-white/[0.02] relative overflow-hidden">
      <Navbar
        scrollToWebsiteDesign={() => {}}
        scrollToGraphicDesign={() => {}}
        scrollToDigitalMarketing={() => {}}
        scrollToBrands={() => {}}
        scrollToServices={() => {}}
      />

      <div className="flex items-center justify-center flex-col">
        <div className="text-5xl pb-10 md:pb-20 text-slate-300 px-6 text-center bg-clip-text text-transparent bg-gradient-to-b from-neutral-50 to-neutral-500 bg-opacity-50">
          Simple Pricing <br /> Choose your plan
        </div>

        <div className="grid md:grid-cols-3 gap-6 px-6 md:w-4/5 2xl:w-3/4 cursor-pointer pb-20 items-start">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className="h-full transition-transform duration-300 hover:scale-[1.02] hover:shadow-xl border border-neutral-800 bg-black/10 backdrop-blur-md flex flex-col justify-between rounded-3xl px-6 py-10 bg-clip-text bg-gradient-to-b from-orange-300 to-sky-100 bg-opacity-50"
            >
              <div className="bg-clip-text text-transparent bg-gradient-to-b from-neutral-300 to-neutral-50">
                <div className="text-4xl flex items-center font-medium">
                  {plan.name}
                  {plan.tag === "Popular" && (
                    <div className="text-sm font-medium text-white bg-gradient-to-r from-orange-300 to-silver-100 px-3 py-1 rounded-3xl ml-4">
                      {plan.tag}
                    </div>
                  )}
                  {plan.tag === "Contact" && (
                    <div className="text-sm font-medium text-blue-600 bg-blue-100 px-2 py-1 rounded-full ml-4">
                      {plan.tag}
                    </div>
                  )}
                </div>

                <div className="text-3xl pt-6 bg-clip-text bg-gradient-to-b from-orange-400 to-sky-100 bg-opacity-50">
                  {plan.price}
                </div>
                <div className="py-6">{plan.description}</div>

                <ul>
                  {plan.features.map((feature) => (
                    <li
                      key={feature}
                      className="text-lg py-2 flex space-x-2 items-center"
                    >
                      <PiCheckCircleFill
                        className={`${
                          plan.tag === "Popular" ? "text-blue-400" : "text-green-400"
                        } mr-2 text-xl`}
                      />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

              <Link
                href={plan.ctaLink}
                className={`rounded-3xl my-4 py-2 text-white w-full mx-auto items-center flex justify-center bg-gradient-to-r ${plan.ctaGradient}`}
              >
                {plan.ctaLabel}
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Pricing;
