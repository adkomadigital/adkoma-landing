"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { MessageCircle, Phone } from "lucide-react";

export const Header = () => {
  const [isVisible, setIsVisible] = useState(true);
  const lastScrollY = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      if (currentScrollY <= 80) {
        setIsVisible(true);
      } else if (currentScrollY > lastScrollY.current) {
        setIsVisible(false);
      } else {
        setIsVisible(true);
      }

      lastScrollY.current = currentScrollY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 h-[70px] w-full border-b border-gray-200/50 bg-white/75 px-4 shadow-[0_4px_30px_rgba(0,0,0,0.03)] backdrop-blur-md transition-transform duration-300 ease-out sm:px-6 ${isVisible ? "translate-y-0" : "-translate-y-full"
        }`}
    >
      <div className="mx-auto flex h-full max-w-[1266px] items-center justify-between gap-4">
        <a
          href="https://adkoma.com/"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Adkoma Digital"
          className="flex h-[52px] w-[130px] shrink-0 items-center sm:h-[64px] sm:w-[170px]"
        >
          <Image
            src="/logo.png"
            alt="Adkoma Digital"
            width={170}
            height={64}
            priority
            className="h-[52px] w-[130px] origin-left -translate-x-[42px] scale-[1.35] object-contain sm:h-[64px] sm:w-[170px] sm:-translate-x-[96px] sm:scale-[1.75]"
          />
        </a>

        <div className="flex items-center gap-4 sm:gap-[22px]">
          <a
            href="tel:+919386936652"
            className="flex items-center gap-2 text-[14px] font-bold leading-none text-[#111827] transition-colors hover:text-[#10255a]"
          >
            <Phone className="h-5 w-5 text-[#35db20]" aria-hidden="true" />
            <span className="hidden sm:inline">+91 93869 36652</span>
          </a>

          <a
            href="https://wa.me/919386936652"
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-[38px] items-center gap-2 rounded-full bg-[#25D366] px-5 text-[13px] font-semibold text-white transition-colors hover:bg-[#1ebe5d]"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span>WhatsApp</span>
          </a>
        </div>
      </div>
    </header>
  );
};
