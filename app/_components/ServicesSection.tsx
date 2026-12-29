import {
  BarChart3,
  ArrowRight,
  FileText,
  Megaphone,
  MessageCircle,
  Search,
  Share2,
  Sparkles,
  Target,
  TrendingUp,
} from "lucide-react";

const MARKETING_SERVICES = [
  {
    title: "Performance Marketing",
    description: "Full-funnel paid media engineered for measurable ROI.",
    icon: TrendingUp,
    accent: "text-[#16a34a] bg-[#f0fdf4]",
  },
  {
    title: "SEO & Content Growth",
    description: "Search authority and editorial engines that compound.",
    icon: Search,
    accent: "text-[#0d6efd] bg-[#eff6ff]",
  },
  {
    title: "Google Ads Management",
    description:
      "High-intent Search, Shopping & Performance Max campaigns.",
    icon: Target,
    accent: "text-[#0d6efd] bg-[#eff6ff]",
  },
  {
    title: "Meta Ads Management",
    description:
      "Creative-led paid social & full-funnel Facebook/Instagram scaling.",
    icon: Megaphone,
    accent: "text-[#16a34a] bg-[#f0fdf4]",
  },
  {
    title: "Social Media Marketing",
    description: "Campaigns and content built for modern cultural momentum.",
    icon: Share2,
    accent: "text-[#0d6efd] bg-[#eff6ff]",
  },
  {
    title: "Content Marketing",
    description: "Editorial thought leadership & high-converting landing copy.",
    icon: FileText,
    accent: "text-[#16a34a] bg-[#f0fdf4]",
  },
  {
    title: "Brand Strategy & Identity",
    description:
      "Positioning, narrative, and visual systems built to stand apart.",
    icon: Sparkles,
    accent: "text-[#0d6efd] bg-[#eff6ff]",
  },
  {
    title: "Analytics & CRO",
    description: "Attribution modeling, testing, and conversion optimization.",
    icon: BarChart3,
    accent: "text-[#16a34a] bg-[#f0fdf4]",
  },
];

const DEV_SERVICES = [
  {
    title: "Full-Stack Web & React Native",
    description:
      "Web apps & iOS/Android mobile apps built with React Native, Next.js, Node & AWS.",
    icon: "https://skillicons.dev/icons?i=react&theme=light",
  },
  {
    title: "Custom Website Development",
    description:
      "Bespoke, fast, SEO-friendly business websites & high-converting landing pages.",
    icon: "https://skillicons.dev/icons?i=js&theme=light",
  },
  {
    title: "SaaS Development",
    description:
      "Multi-tenant SaaS platforms, billing, APIs & companion React Native apps.",
    icon: "https://skillicons.dev/icons?i=nextjs&theme=dark",
  },
  {
    title: "E-commerce Development",
    description:
      "High-converting custom online stores, checkouts & React Native shopping apps.",
    icon: "https://skillicons.dev/icons?i=ts&theme=light",
  },
];

export const ServicesSection = () => {
  return (
    <section
      id="all-services"
      className="w-full bg-white px-4 py-14 sm:px-6 lg:py-20"
    >
      <div className="mx-auto grid max-w-[1266px] grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Left: Digital Marketing & Growth */}
        <div className="lg:col-span-8">
          <div className="mb-6 flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-[#0d6efd]" />
            <h2 className="text-xs font-bold tracking-[0.14em] text-[#4b5563] uppercase">
              Digital Marketing &amp; Growth
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-x-8 sm:gap-y-7">
            {MARKETING_SERVICES.map((service) => {
              const Icon = service.icon;
              return (
                <div
                  key={service.title}
                  className="group flex items-start gap-4 rounded-xl p-3 transition-colors hover:bg-[#f8faff]"
                >
                  <div
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-gray-100 shadow-2xs transition-transform duration-200 group-hover:scale-105 ${service.accent}`}
                  >
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-[15px] font-bold text-[#111827]">
                      {service.title}
                    </h3>
                    <p className="mt-1 text-[13px] leading-relaxed text-[#4b5563]">
                      {service.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right: Development & Tech */}
        <div className="lg:col-span-4 lg:border-l lg:border-gray-100 lg:pl-10">
          <div className="mb-6 flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-[#35db20]" />
            <h2 className="text-xs font-bold tracking-[0.14em] text-[#4b5563] uppercase">
              Development &amp; Tech
            </h2>
          </div>

          <div className="flex flex-col gap-3.5">
            {DEV_SERVICES.map((service) => (
              <div
                key={service.title}
                className="group flex items-start gap-3.5 rounded-2xl border border-gray-100 bg-[#f8fafc] p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#dce6f7] hover:bg-white hover:shadow-md"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={service.icon}
                  alt={service.title}
                  width={38}
                  height={38}
                  className="h-9 w-9 shrink-0 rounded-lg"
                />
                <div>
                  <h3 className="text-[15px] font-bold text-[#111827]">
                    {service.title}
                  </h3>
                  <p className="mt-1 text-[13px] leading-relaxed text-[#4b5563]">
                    {service.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-10 flex justify-center lg:col-span-12">
          <a
            href="https://wa.me/919386936652"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex h-14 w-full max-w-[300px] items-center justify-between gap-3 rounded-full bg-gradient-to-r from-[#128C7E] via-[#19b85b] to-[#25D366] px-5 text-sm font-bold text-white shadow-[0_10px_25px_rgba(37,211,102,0.28)] ring-1 ring-white/70 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_16px_34px_rgba(37,211,102,0.38)] active:translate-y-0 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#25D366]/35"
          >
            <span className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/20 ring-1 ring-white/25">
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
              </span>
              <span>Get a Free Consultation</span>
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
