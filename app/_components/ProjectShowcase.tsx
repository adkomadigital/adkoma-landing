"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight, MessageCircle } from "lucide-react";

const PROJECTS = [
  {
    id: "fashion",
    title: "Fashion & Apparel Store",
    category: "E-Commerce",
    image: "/mockups/fashion.png",
  },
  {
    id: "electronic",
    title: "Electronics & Tech Mart",
    category: "E-Commerce",
    image: "/mockups/electronic.png",
  },
  {
    id: "medical",
    title: "Healthcare & Medical Portal",
    category: "Web Platform",
    image: "/mockups/medical.png",
  },
  {
    id: "automation",
    title: "Business Automation Suite",
    category: "SaaS & AI",
    image: "/mockups/automation.png",
  },
  {
    id: "cms",
    title: "Custom CMS Platform",
    category: "Web Application",
    image: "/mockups/cms.png",
  },
  {
    id: "marketing",
    title: "Performance Marketing Hub",
    category: "Digital Marketing",
    image: "/mockups/marketing.png",
  },
];

export const ProjectShowcase = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const prevIndex = (activeIndex - 1 + PROJECTS.length) % PROJECTS.length;
  const nextIndex = (activeIndex + 1) % PROJECTS.length;

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % PROJECTS.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [isPaused]);

  const handlePrev = () =>
    setActiveIndex((prev) => (prev - 1 + PROJECTS.length) % PROJECTS.length);
  const handleNext = () =>
    setActiveIndex((prev) => (prev + 1) % PROJECTS.length);

  return (
    <section
      id="services"
      className="w-full overflow-hidden bg-gradient-to-b from-white via-[#f8faff] to-white px-4 py-14 sm:px-6 lg:py-20"
    >
      <div className="mx-auto max-w-[1266px]">
        <div className="mb-10 text-center">
          <span className="inline-flex items-center rounded-full bg-[#e8f1ff] px-3.5 py-1 text-xs font-semibold text-[#0d6efd]">
            Our Work
          </span>
          <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-[#0b132b] sm:text-3xl lg:text-4xl">
            Projects Built for Growth
          </h2>
          <p className="mx-auto mt-2.5 max-w-[560px] text-sm text-[#4b5563] sm:text-base">
            High-converting websites, e-commerce stores, and automation platforms
            crafted for modern brands.
          </p>
        </div>

        <div
          className="relative flex items-center justify-center"
          onPointerEnter={(e) => {
            if (e.pointerType === "mouse") setIsPaused(true);
          }}
          onPointerLeave={(e) => {
            if (e.pointerType === "mouse") setIsPaused(false);
          }}
        >
          {/* Left Arrow */}
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous project"
            className="absolute left-0 z-40 flex h-10 w-10 touch-manipulation items-center justify-center rounded-full border border-gray-200 bg-white text-[#111827] shadow-md transition-all hover:scale-105 hover:bg-gray-50 active:scale-95 sm:left-2 sm:h-11 sm:w-11"
          >
            <ArrowLeft className="h-5 w-5" aria-hidden="true" />
          </button>

          {/* 3-Card Showcase Stage */}
          <div className="flex w-full items-center justify-center px-10 sm:px-14">
            {/* Previous Card (Desktop/Tablet) */}
            <button
              type="button"
              onClick={handlePrev}
              aria-label={`View ${PROJECTS[prevIndex].title}`}
              className="z-10 -mr-10 hidden w-[28%] shrink-0 scale-90 opacity-75 transition-all duration-500 hover:opacity-95 md:block"
            >
              <Image
                src={PROJECTS[prevIndex].image}
                alt={PROJECTS[prevIndex].title}
                width={600}
                height={420}
                unoptimized
                className="h-auto w-full rounded-2xl object-contain drop-shadow-lg"
              />
            </button>

            {/* Active Center Card (Brought to Top) */}
            <div
              key={PROJECTS[activeIndex].id}
              className="animate-hero-slide-in z-30 w-full max-w-[700px] shrink-0 md:w-[56%]"
            >
              <Image
                src={PROJECTS[activeIndex].image}
                alt={PROJECTS[activeIndex].title}
                width={900}
                height={620}
                priority
                unoptimized
                className="h-auto w-full rounded-2xl object-contain drop-shadow-2xl"
              />
            </div>

            {/* Next Card (Desktop/Tablet) */}
            <button
              type="button"
              onClick={handleNext}
              aria-label={`View ${PROJECTS[nextIndex].title}`}
              className="z-10 -ml-10 hidden w-[28%] shrink-0 scale-90 opacity-75 transition-all duration-500 hover:opacity-95 md:block"
            >
              <Image
                src={PROJECTS[nextIndex].image}
                alt={PROJECTS[nextIndex].title}
                width={600}
                height={420}
                unoptimized
                className="h-auto w-full rounded-2xl object-contain drop-shadow-lg"
              />
            </button>
          </div>

          {/* Right Arrow */}
          <button
            type="button"
            onClick={handleNext}
            aria-label="Next project"
            className="absolute right-0 z-40 flex h-10 w-10 touch-manipulation items-center justify-center rounded-full border border-gray-200 bg-white text-[#111827] shadow-md transition-all hover:scale-105 hover:bg-gray-50 active:scale-95 sm:right-2 sm:h-11 sm:w-11"
          >
            <ArrowRight className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Active Project Caption & Dots */}
        <div className="mt-6 flex flex-col items-center gap-3">
          <div className="text-center">
            <p className="text-base font-bold text-[#111827]">
              {PROJECTS[activeIndex].title}
            </p>
            <p className="text-xs font-medium text-[#0d6efd]">
              {PROJECTS[activeIndex].category}
            </p>
          </div>

          <div className="flex items-center gap-2">
            {PROJECTS.map((project, index) => (
              <button
                key={project.id}
                type="button"
                onClick={() => setActiveIndex(index)}
                aria-label={`Select ${project.title}`}
                className={`h-2 rounded-full transition-all ${
                  index === activeIndex
                    ? "w-7 bg-[#0d6efd]"
                    : "w-2 bg-gray-300 hover:bg-gray-400"
                }`}
              />
            ))}
          </div>

          <a
            href="https://wa.me/919386936652"
            target="_blank"
            rel="noopener noreferrer"
            className="group mt-3 inline-flex h-14 w-full max-w-[300px] items-center justify-between gap-3 rounded-full bg-gradient-to-r from-[#128C7E] via-[#19b85b] to-[#25D366] px-5 text-sm font-bold text-white shadow-[0_10px_25px_rgba(37,211,102,0.28)] ring-1 ring-white/70 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_16px_34px_rgba(37,211,102,0.38)] active:translate-y-0 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#25D366]/35"
          >
            <span className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/20 ring-1 ring-white/25">
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
              </span>
              <span>Discuss Your Project</span>
            </span>
            <ArrowRight
              className="h-4 w-4 shrink-0 transition-transform duration-300 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </a>
        </div>
      </div>
    </section>
  );
};
