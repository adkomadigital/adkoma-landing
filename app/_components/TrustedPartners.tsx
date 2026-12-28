import { Infinity as InfinityIcon } from "lucide-react";

const PARTNERS = [
  {
    name: "Meta",
    subtitle: "Business Partner",
    icon: null,
  },
  {
    name: "Google",
    subtitle: "Partner",
    icon: "https://skillicons.dev/icons?i=gcp&theme=light",
  },
  {
    name: "AWS",
    subtitle: "Partner",
    icon: "https://skillicons.dev/icons?i=aws&theme=light",
  },
  {
    name: "Amazon Ads",
    subtitle: "Verified Partner",
    icon: "https://skillicons.dev/icons?i=aws&theme=dark",
  },
  {
    name: "LinkedIn",
    subtitle: "Marketing Partner",
    icon: "https://skillicons.dev/icons?i=linkedin&theme=light",
  },
];

export const TrustedPartners = () => {
  return (
    <section className="w-full bg-white px-4 py-8 sm:px-6">
      <div className="mx-auto flex max-w-[1266px] flex-col items-center justify-between gap-6 rounded-2xl border border-[#e6eefc] bg-[#f5f8ff] px-6 py-5 sm:rounded-full lg:flex-row lg:px-10">
        <div className="shrink-0 text-center lg:border-r lg:border-[#dce6f7] lg:pr-8 lg:text-left">
          <p className="text-sm font-bold leading-snug text-[#111827] sm:text-base">
            Trusted by
            <br className="hidden lg:block" /> Growing Brands
          </p>
        </div>

        <div className="grid w-full grid-cols-2 gap-4 sm:flex sm:flex-wrap sm:items-center sm:justify-center sm:gap-8 lg:flex-1 lg:justify-around">
          {PARTNERS.map((partner, index) => (
            <div
              key={partner.name}
              className={`flex items-center gap-2.5 transition-transform duration-200 hover:-translate-y-0.5 ${
                index === PARTNERS.length - 1
                  ? "col-span-2 justify-self-center sm:col-span-1"
                  : ""
              }`}
            >
              {partner.icon ? (
                /* eslint-disable-next-line @next/next/no-img-element */
                <img
                  src={partner.icon}
                  alt={partner.name}
                  width={36}
                  height={36}
                  className="h-9 w-9 rounded-lg"
                />
              ) : (
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#e7f3ff] text-[#0081FB]">
                  <InfinityIcon className="h-6 w-6" aria-hidden="true" />
                </div>
              )}
              <div className="leading-tight">
                <p className="text-sm font-bold text-[#111827]">{partner.name}</p>
                <p className="text-[11px] font-medium text-[#4b5563]">
                  {partner.subtitle}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
