import { Quote, Star } from "lucide-react";

const TESTIMONIALS = [
  {
    quote:
      "Adkoma Digital scaled our Meta and Google Ads from 1.8x to 3.9x ROAS within 60 days while cutting our cost per lead by 34%.",
    author: "Rahul Sharma",
    role: "Founder, ShopVerse",
    metric: "3.9x ROAS",
  },
  {
    quote:
      "They rebuilt our entire e-commerce store on Next.js and optimized our checkout flow. Our conversion rate jumped from 1.4% to 3.1%.",
    author: "Priya Nair",
    role: "Director, UrbanStore",
    metric: "+121% Conversions",
  },
  {
    quote:
      "Transparent reporting, fast execution, and a team that actually understands performance marketing and full-stack tech.",
    author: "Arjun Mehta",
    role: "CEO, MedCare Portal",
    metric: "240+ Leads/Mo",
  },
];

export const TestimonialsSection = () => {
  return (
    <section className="w-full bg-[#f8faff] px-4 py-14 sm:px-6 lg:py-20">
      <div className="mx-auto max-w-[1266px]">
        <div className="mb-10 text-center">
          <span className="inline-flex items-center rounded-full bg-[#e8f1ff] px-3.5 py-1 text-xs font-semibold text-[#0d6efd]">
            Client Results
          </span>
          <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-[#0b132b] sm:text-3xl lg:text-4xl">
            Trusted by Founders &amp; Growth Teams
          </h2>
          <p className="mx-auto mt-2.5 max-w-[540px] text-sm text-[#4b5563] sm:text-base">
            Real numbers and feedback from brands we&apos;ve helped scale.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((item) => (
            <div
              key={item.author}
              className="flex flex-col justify-between rounded-2xl border border-gray-100 bg-white p-6 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
            >
              <div>
                <div className="mb-4 flex items-center justify-between">
                  <div className="flex items-center gap-1 text-[#f59e0b]">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className="h-4 w-4 fill-current"
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                  <span className="rounded-full bg-[#ecfdf3] px-3 py-1 text-xs font-bold text-[#16a34a]">
                    {item.metric}
                  </span>
                </div>

                <Quote
                  className="mb-2 h-5 w-5 text-[#0d6efd]/30"
                  aria-hidden="true"
                />
                <p className="text-sm leading-relaxed text-[#374151]">
                  &ldquo;{item.quote}&rdquo;
                </p>
              </div>

              <div className="mt-6 border-t border-gray-100 pt-4">
                <p className="text-sm font-bold text-[#111827]">{item.author}</p>
                <p className="text-xs text-[#6b7280]">{item.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
