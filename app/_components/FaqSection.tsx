"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

const FAQS = [
  {
    question: "How quickly can we launch our first campaign or website?",
    answer:
      "Performance marketing campaigns (Google & Meta Ads) typically go live within 3–5 business days after onboarding. Custom websites and landing pages take 1–3 weeks depending on scope.",
  },
  {
    question: "What is the minimum ad budget you recommend?",
    answer:
      "We work with growing brands starting from ₹30,000/month ($400/month) in ad spend so there is enough data for testing, optimization, and measurable ROI.",
  },
  {
    question: "Do you lock clients into long-term contracts?",
    answer:
      "No. We operate on flexible monthly retainers with transparent weekly and monthly reporting—you stay because of the results, not a lock-in.",
  },
  {
    question: "Can you handle both paid ads and website/app development?",
    answer:
      "Yes. Our in-house team handles full-funnel performance marketing alongside Next.js, React Native, SaaS, and e-commerce development so your ads and landing pages work together seamlessly.",
  },
  {
    question: "What tech stack do you use for websites and web apps?",
    answer:
      "We build fast, SEO-friendly websites and scalable web applications using Next.js, React, TypeScript, Tailwind CSS, Node.js, and AWS—ensuring high Core Web Vitals and conversion rates.",
  },
  {
    question: "Do you provide post-launch support and maintenance?",
    answer:
      "Yes. Every website and app we deliver includes post-launch support, performance monitoring, security updates, and optional ongoing feature development.",
  },
];

export const FaqSection = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="w-full bg-white px-4 py-14 sm:px-6 lg:py-20">
      <div className="mx-auto max-w-[860px]">
        <div className="mb-10 text-center">
          <span className="inline-flex items-center rounded-full bg-[#e8f1ff] px-3.5 py-1 text-xs font-semibold text-[#0d6efd]">
            FAQ
          </span>
          <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-[#0b132b] sm:text-3xl lg:text-4xl">
            Frequently Asked Questions
          </h2>
          <p className="mx-auto mt-2.5 max-w-[520px] text-sm text-[#4b5563] sm:text-base">
            Quick answers to common questions before we get started.
          </p>
        </div>

        <div className="space-y-3">
          {FAQS.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={faq.question}
                className="overflow-hidden rounded-2xl border border-gray-200/80 bg-[#f8fafc] transition-colors hover:border-[#dce6f7]"
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left sm:px-6"
                >
                  <span className="text-sm font-bold text-[#111827] sm:text-base">
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-[#4b5563] transition-transform duration-200 ${
                      isOpen ? "rotate-180 text-[#0d6efd]" : ""
                    }`}
                    aria-hidden="true"
                  />
                </button>

                {isOpen && (
                  <div className="border-t border-gray-200/60 bg-white px-5 py-4 text-sm leading-relaxed text-[#4b5563] sm:px-6">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
