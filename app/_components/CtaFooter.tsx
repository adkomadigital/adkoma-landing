import { MessageCircle, Phone } from "lucide-react";

export const CtaFooter = () => {
  return (
    <footer className="w-full border-t border-gray-100 bg-[#f8faff] px-4 py-12 sm:px-6">
      <div className="mx-auto flex max-w-[1266px] flex-col items-center justify-between gap-6 text-center md:flex-row md:text-left">
        <div>
          <h2 className="text-xl font-extrabold text-[#0b132b] sm:text-2xl">
            Ready to Scale Your Brand?
          </h2>
          <p className="mt-1 text-sm text-[#4b5563]">
            Talk directly with our growth team today.
          </p>
        </div>

        <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:items-center">
          <a
            href="https://wa.me/919386936652"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-[44px] w-full items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 text-sm font-semibold text-white shadow-sm transition-all hover:bg-[#1ebe5d] sm:w-auto"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span>Chat on WhatsApp</span>
          </a>

          <a
            href="tel:+919386936652"
            className="inline-flex h-[44px] w-full items-center justify-center gap-2 rounded-full border border-gray-200 bg-white px-6 text-sm font-semibold text-[#111827] transition-colors hover:bg-gray-50 sm:w-auto"
          >
            <Phone className="h-4 w-4 text-[#35db20]" aria-hidden="true" />
            <span>+91 93869 36652</span>
          </a>
        </div>
      </div>

      <div className="mx-auto mt-8 flex max-w-[1266px] flex-col items-center justify-between gap-4 border-t border-gray-200/60 pt-6 text-xs text-[#6b7280] sm:flex-row">
        <p>&copy; 2026 Adkoma Digital. All rights reserved.</p>

        <div className="flex items-center gap-3">
          <a
            href="https://www.instagram.com/adkomadigital/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            className="transition-transform duration-200 hover:-translate-y-0.5"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="https://skillicons.dev/icons?i=instagram"
              alt="Instagram"
              width={32}
              height={32}
              className="h-8 w-8 rounded-lg"
            />
          </a>
          <a
            href="https://www.linkedin.com/company/adkoma-digital/posts/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="transition-transform duration-200 hover:-translate-y-0.5"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="https://skillicons.dev/icons?i=linkedin"
              alt="LinkedIn"
              width={32}
              height={32}
              className="h-8 w-8 rounded-lg"
            />
          </a>
          <a
            href="mailto:sunil@adkoma.com"
            aria-label="Email"
            className="transition-transform duration-200 hover:-translate-y-0.5"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="https://skillicons.dev/icons?i=gmail"
              alt="Email"
              width={32}
              height={32}
              className="h-8 w-8 rounded-lg"
            />
          </a>
          <a
            href="https://youtube.com/@adkomadigital?si=JxDEDG_ldM4bWxX5"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="YouTube"
            className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#FF0000] text-white transition-transform duration-200 hover:-translate-y-0.5"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              className="h-4 w-4 fill-current"
            >
              <path d="M8 5v14l11-7z" />
            </svg>
          </a>
        </div>
      </div>
    </footer>
  );
};
