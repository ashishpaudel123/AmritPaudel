import { ArrowRight } from "lucide-react";
import { portfolioCategories } from "@/lib/utils";

export interface PortfolioSectionProps {
  onDigitalMarketingClick: () => void;
  onGraphicsDesignClick: () => void;
}

export type PortfolioCategory = "digital-marketing" | "graphics-design";

export function PortfolioSection({
  onDigitalMarketingClick,
  onGraphicsDesignClick,
}: PortfolioSectionProps) {
  const digitalMarketing = portfolioCategories[0];
  const graphicsDesign = portfolioCategories[1];

  return (
    <section
      id="portfolio"
      className="py-14 md:py-20 bg-white dark:bg-[#141412] border-t border-stone-200/80 dark:border-stone-800/80"
    >
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-end mb-12">
          <div className="lg:col-span-7 min-w-0 space-y-3">
            <p className="font-mono-num text-xs uppercase tracking-widest text-[#1B6B3A] dark:text-[#38A866]">
              03 / Selected Work
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold tracking-[-0.025em] leading-[1.12] text-stone-950 dark:text-[#F4F1EA]">
              Curated work backed by{" "}
              <span className="font-serif-display italic font-normal text-[#1B6B3A] dark:text-[#38A866]">
                real numbers
              </span>{" "}
              & craft.
            </h2>
          </div>
          <div className="lg:col-span-5 min-w-0">
            <p className="text-base text-stone-600 dark:text-stone-400 leading-relaxed max-w-[50ch]">
              Two distinct bodies of work: verified Meta Business Suite growth
              campaigns and visual design systems produced for client brands.
            </p>
          </div>
        </div>

        {/* Curated Alternating Editorial Presentations */}
        <div className="space-y-8">
          {/* Showcase 01: Digital Marketing (Image Left 7 cols, Copy Right 5 cols) */}
          <article
            onClick={onDigitalMarketingClick}
            className="group cursor-pointer grid grid-cols-1 lg:grid-cols-12 rounded-2xl bg-[#FAF8F5] dark:bg-[#191917] border border-stone-200/90 dark:border-stone-800 hover:border-stone-400 dark:hover:border-stone-600 overflow-hidden transition-colors"
          >
            <div className="lg:col-span-7 min-w-0 bg-[#EFEAE2] dark:bg-[#20201D] p-5 sm:p-7 border-b lg:border-b-0 lg:border-r border-stone-200/80 dark:border-stone-800 flex flex-col justify-between gap-5">
              <div className="flex items-center justify-between text-xs font-mono-num text-stone-500 dark:text-stone-400">
                <span>01 / META BUSINESS SUITE INSIGHTS</span>
                <span className="text-[#1B6B3A] dark:text-[#38A866] font-medium">
                  4 CASE STUDIES
                </span>
              </div>

              <div className="rounded-xl overflow-hidden border border-stone-200 dark:border-stone-700 bg-white">
                <img
                  src="/project/project1.png"
                  alt="Meta Business Suite verified organic reach and engagement analytics"
                  className="w-full h-auto object-contain block transition-transform duration-500 group-hover:scale-[1.015]"
                />
              </div>

              <div className="grid grid-cols-3 gap-3 pt-1">
                <div className="rounded-lg bg-white/80 dark:bg-[#141412] border border-stone-200/80 dark:border-stone-800 px-3 py-2.5">
                  <p className="font-mono-num text-sm sm:text-base font-semibold text-stone-950 dark:text-[#F4F1EA]">
                    75.3K
                  </p>
                  <p className="text-[11px] text-stone-500 dark:text-stone-400">
                    Organic Views
                  </p>
                </div>
                <div className="rounded-lg bg-white/80 dark:bg-[#141412] border border-stone-200/80 dark:border-stone-800 px-3 py-2.5">
                  <p className="font-mono-num text-sm sm:text-base font-semibold text-stone-950 dark:text-[#F4F1EA]">
                    93,658
                  </p>
                  <p className="text-[11px] text-stone-500 dark:text-stone-400">
                    Awareness Reach
                  </p>
                </div>
                <div className="rounded-lg bg-white/80 dark:bg-[#141412] border border-stone-200/80 dark:border-stone-800 px-3 py-2.5">
                  <p className="font-mono-num text-sm sm:text-base font-semibold text-stone-950 dark:text-[#F4F1EA]">
                    $0.30
                  </p>
                  <p className="text-[11px] text-stone-500 dark:text-stone-400">
                    Cost per Lead
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 min-w-0 p-7 sm:p-10 flex flex-col justify-between space-y-8">
              <div className="space-y-4">
                <span className="font-mono-num text-xs text-[#E04D1F] dark:text-[#F06437] uppercase tracking-wider block">
                  Paid & Organic Growth
                </span>
                <h3 className="text-2xl sm:text-3xl font-semibold tracking-[-0.02em] text-stone-950 dark:text-[#F4F1EA]">
                  {digitalMarketing.title}
                </h3>
                <p className="text-sm font-medium text-[#1B6B3A] dark:text-[#38A866]">
                  {digitalMarketing.tagline}
                </p>
                <p className="text-sm sm:text-base text-stone-600 dark:text-stone-400 leading-relaxed">
                  {digitalMarketing.description}
                </p>

                <ul className="space-y-2 pt-2">
                  {digitalMarketing.features.map((feature, idx) => (
                    <li
                      key={idx}
                      className="flex items-center gap-2.5 text-sm text-stone-700 dark:text-stone-300"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-[#1B6B3A] dark:bg-[#38A866] flex-shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-5 border-t border-stone-200/80 dark:border-stone-800 flex items-center justify-between">
                <span className="text-sm font-semibold text-stone-950 dark:text-[#F4F1EA] group-hover:text-[#1B6B3A] dark:group-hover:text-[#38A866] transition-colors">
                  {digitalMarketing.ctaLabel}
                </span>
                <span className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-stone-300 dark:border-stone-700 text-stone-800 dark:text-stone-200 group-hover:bg-[#1B6B3A] group-hover:border-[#1B6B3A] group-hover:text-white transition-colors">
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                </span>
              </div>
            </div>
          </article>

          {/* Showcase 02: Graphics Design (Copy Left 5 cols, Square Diptych Right 7 cols) */}
          <article
            onClick={onGraphicsDesignClick}
            className="group cursor-pointer grid grid-cols-1 lg:grid-cols-12 rounded-2xl bg-[#FAF8F5] dark:bg-[#191917] border border-stone-200/90 dark:border-stone-800 hover:border-stone-400 dark:hover:border-stone-600 overflow-hidden transition-colors"
          >
            <div className="lg:col-span-5 min-w-0 order-2 lg:order-1 p-7 sm:p-10 flex flex-col justify-between space-y-8">
              <div className="space-y-4">
                <span className="font-mono-num text-xs text-[#E04D1F] dark:text-[#F06437] uppercase tracking-wider block">
                  Visual Identity & Social Creatives
                </span>
                <h3 className="text-2xl sm:text-3xl font-semibold tracking-[-0.02em] text-stone-950 dark:text-[#F4F1EA]">
                  {graphicsDesign.title}
                </h3>
                <p className="text-sm font-medium text-[#1B6B3A] dark:text-[#38A866]">
                  {graphicsDesign.tagline}
                </p>
                <p className="text-sm sm:text-base text-stone-600 dark:text-stone-400 leading-relaxed">
                  {graphicsDesign.description}
                </p>

                <ul className="space-y-2 pt-2">
                  {graphicsDesign.features.map((feature, idx) => (
                    <li
                      key={idx}
                      className="flex items-center gap-2.5 text-sm text-stone-700 dark:text-stone-300"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-[#1B6B3A] dark:bg-[#38A866] flex-shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-5 border-t border-stone-200/80 dark:border-stone-800 flex items-center justify-between">
                <span className="text-sm font-semibold text-stone-950 dark:text-[#F4F1EA] group-hover:text-[#1B6B3A] dark:group-hover:text-[#38A866] transition-colors">
                  {graphicsDesign.ctaLabel}
                </span>
                <span className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-stone-300 dark:border-stone-700 text-stone-800 dark:text-stone-200 group-hover:bg-[#1B6B3A] group-hover:border-[#1B6B3A] group-hover:text-white transition-colors">
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                </span>
              </div>
            </div>

            <div className="lg:col-span-7 min-w-0 order-1 lg:order-2 bg-[#EFEAE2] dark:bg-[#20201D] p-5 sm:p-7 border-b lg:border-b-0 lg:border-l border-stone-200/80 dark:border-stone-800 flex flex-col justify-between gap-5">
              <div className="flex items-center justify-between text-xs font-mono-num text-stone-500 dark:text-stone-400">
                <span>02 / CLIENT DESIGN GALLERY</span>
                <span className="text-[#1B6B3A] dark:text-[#38A866] font-medium">
                  21 ARTWORKS
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="aspect-square rounded-xl overflow-hidden border border-stone-200 dark:border-stone-700 bg-white">
                  <img
                    src="/hiring/1.png"
                    alt="Study Global social media creative for VizaNation"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                </div>
                <div className="aspect-square rounded-xl overflow-hidden border border-stone-200 dark:border-stone-700 bg-white">
                  <img
                    src="/hiring/2.png"
                    alt="Hiring poster creative series for recruitment company"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                </div>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
