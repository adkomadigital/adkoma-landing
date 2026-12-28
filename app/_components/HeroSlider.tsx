"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ArrowUpRight, Target, TrendingUp, Users } from "lucide-react";

const SLIDES = [
  {
    id: 1,
    badge: "E-Commerce & Web Solutions",
    titleStart: "Grow Your Business With Performance Marketing & ",
    titleHighlight: "Digital Solutions",
    description:
      "We help brands generate leads, increase sales and build scalable digital products with data-driven marketing, modern web development and growth strategies.",
    image: "/hero-slide-1.jpg",
    alt: "E-commerce and modern web development showcase",
  },
  {
    id: 2,
    badge: "PPC & Performance Marketing",
    titleStart: "Scale Your Revenue With Data-Driven ",
    titleHighlight: "PPC & Growth Ads",
    description:
      "Reach high-intent customers across Google, Meta, LinkedIn, and TikTok with conversion-focused campaigns, audience targeting, and measurable ROI.",
    image: "/hero-slide-2.jpg",
    alt: "PPC marketing dashboard and social ad platforms showcase",
  },
];

const SLIDE_INTERVAL_MS = 3000;

export const HeroSlider = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % SLIDES.length);
    }, SLIDE_INTERVAL_MS);

    return () => clearInterval(timer);
  }, []);

  const currentSlide = SLIDES[activeIndex];

  return (
    <section className="flex w-full items-center bg-gradient-to-b from-[#f8faff] to-white px-4 py-8 sm:px-6 lg:h-[calc(100vh-70px)] lg:py-0">
      <div className="mx-auto grid w-full max-w-[1266px] grid-cols-1 items-center gap-8 lg:grid-cols-2 lg:gap-10">

        <div key={`text-${currentSlide.id}`} className="animate-hero-slide-in flex flex-col items-start">


          <h1 className="text-2xl font-extrabold leading-[1.2] tracking-tight text-[#0b132b] sm:text-3xl lg:text-[36px]">
            {currentSlide.titleStart}
            <span className="relative inline-block text-[#0d6efd]">
              {currentSlide.titleHighlight}
              <span className="mt-1 block h-1 w-full rounded-full bg-[#35db20]" />
            </span>
          </h1>

          <p className="mt-5 max-w-[540px] text-[15px] leading-relaxed text-[#4b5563] sm:text-base">
            {currentSlide.description}
          </p>

          <div className="mt-7 flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
            <a
              href="https://wa.me/919386936652"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-[44px] w-full items-center justify-center gap-2 rounded-full bg-[#0b132b] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#10255a] sm:w-auto"
            >
              <span>Get a Free Consultation</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href="https://adkoma.com/"
              className="inline-flex h-[44px] w-full items-center justify-center rounded-full border border-gray-200 bg-white px-6 text-sm font-semibold text-[#111827] shadow-xs transition-colors hover:bg-gray-50 sm:w-auto"
            >
              Explore Services
            </a>
          </div>

          <div className="mt-8 grid w-full max-w-[520px] grid-cols-3 gap-2 border-t border-gray-100 pt-5 sm:mt-9 sm:gap-4 sm:pt-6">
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#ecfdf3] text-[#35db20]">
                <Target className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <p className="text-base font-extrabold leading-none text-[#111827]">
                  500+
                </p>
                <p className="mt-1 text-xs text-[#6b7280]">Campaigns Run</p>
              </div>
            </div>

            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#ecfdf3] text-[#35db20]">
                <TrendingUp className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <p className="text-base font-extrabold leading-none text-[#111827]">
                  3.4x
                </p>
                <p className="mt-1 text-xs text-[#6b7280]">Avg. ROI.</p>
              </div>
            </div>

            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#ecfdf3] text-[#35db20]">
                <Users className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <p className="text-base font-extrabold leading-none text-[#111827]">
                  200+
                </p>
                <p className="mt-1 text-xs text-[#6b7280]">Businesses Served</p>
              </div>
            </div>
          </div>

          {/* Slide Indicators */}
          <div className="mt-6 flex items-center gap-2">
            {SLIDES.map((slide, index) => (
              <button
                key={slide.id}
                type="button"
                onClick={() => setActiveIndex(index)}
                aria-label={`Go to slide ${index + 1}`}
                className={`h-2 rounded-full transition-all ${index === activeIndex
                  ? "w-7 bg-[#0d6efd]"
                  : "w-2 bg-gray-300 hover:bg-gray-400"
                  }`}
              />
            ))}
          </div>
        </div>

        {/* Right Div: Image */}
        <div key={`img-${currentSlide.id}`} className="animate-hero-slide-in flex w-full items-center justify-center">
          <Image
            key={currentSlide.id}
            src={currentSlide.image}
            alt={currentSlide.alt}
            width={800}
            height={600}
            priority
            unoptimized
            className="h-auto max-h-[calc(100vh-130px)] w-full object-contain transition-opacity duration-500"
          />
        </div>
      </div>
    </section>
  );
};
