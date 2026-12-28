import { Sparkles } from "lucide-react";

const MARQUEE_ITEMS = [
  "End-to-End Digital Services",
  "From Development to Marketing — We Handle It All",
  "Next.js & React Web Apps",
  "Performance Marketing & Paid Ads",
  "React Native Mobile Apps",
  "SEO & Content Growth",
  "E-Commerce & SaaS Platforms",
  "Analytics, CRO & Scaling",
];

export const ServicesMarquee = () => {
  return (
    <div className="relative w-full overflow-hidden border-y border-white/10 bg-gradient-to-r from-[#071c3c] via-[#0b132b] to-[#071c3c] py-3.5 text-white">
      {/* Edge Fade Masks */}
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-[#071c3c] to-transparent sm:w-24" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-[#071c3c] to-transparent sm:w-24" />

      <div className="animate-marquee flex w-max items-center gap-4 whitespace-nowrap hover:[animation-play-state:paused]">
        {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, index) => (
          <div
            key={`${item}-${index}`}
            className="flex items-center gap-2.5 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-semibold tracking-wide text-slate-100 uppercase backdrop-blur-sm transition-colors hover:border-[#4be000]/40 hover:bg-white/10 sm:text-[13px]"
          >
            <Sparkles
              className="h-3.5 w-3.5 shrink-0 text-[#4be000]"
              aria-hidden="true"
            />
            <span>{item}</span>
          </div>
        ))}
      </div>
    </div>
  );
};
