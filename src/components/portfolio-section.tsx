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
  const handleCategoryClick = (action: PortfolioCategory) => {
    if (action === "digital-marketing") {
      onDigitalMarketingClick();
    } else if (action === "graphics-design") {
      onGraphicsDesignClick();
    }
  };

  return (
    <section
      id="portfolio"
      className="py-20 md:py-28 bg-white dark:bg-[#141412] border-t border-stone-200/80 dark:border-stone-800/80"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div
          className="grid lg:grid-cols-12 gap-6 lg:gap-12 items-end mb-14"
          data-aos="fade-up"
        >
          <div className="lg:col-span-7 space-y-3">
            <p className="font-mono-num text-xs uppercase tracking-widest text-[#E04D1F] dark:text-[#F06437]">
              03 / Selected Work
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold tracking-[-0.025em] leading-[1.12] text-stone-950 dark:text-[#F4F1EA]">
              Work backed by{" "}
              <span className="font-serif-display italic font-normal text-[#E04D1F] dark:text-[#F06437]">
                real numbers
              </span>{" "}
              & craft.
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-base text-stone-600 dark:text-stone-400 leading-relaxed">
              Explore campaign case studies with verified Meta Business Suite
              insights alongside my graphic design showcase.
            </p>
          </div>
        </div>

        {/* Two Editorial Showcase Panels */}
        <div className="grid lg:grid-cols-2 gap-8">
          {portfolioCategories.map((category, index) => {
            const Icon = category.icon;
            return (
              <article
                key={category.id}
                onClick={() => handleCategoryClick(category.action)}
                data-aos="fade-up"
                data-aos-delay={index * 100}
                className="group cursor-pointer rounded-2xl bg-[#FAF8F5] dark:bg-[#191917] border border-stone-200/90 dark:border-stone-800 overflow-hidden transition-colors duration-200 hover:border-stone-400 dark:hover:border-stone-600 flex flex-col"
              >
                {/* Real Preview Image Container */}
                <div className="relative aspect-[16/10] bg-[#EFE9E0] dark:bg-[#22221F] overflow-hidden border-b border-stone-200/80 dark:border-stone-800">
                  <img
                    src={category.previewImage}
                    alt={`${category.title} preview`}
                    className="w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent" />
                  <div className="absolute top-4 left-4 flex items-center gap-2 bg-white/95 dark:bg-[#141412]/95 px-3 py-1.5 rounded-md border border-stone-200/80 dark:border-stone-700/80 text-xs font-mono-num text-stone-800 dark:text-stone-200">
                    <Icon className="w-3.5 h-3.5 text-[#E04D1F] dark:text-[#F06437]" />
                    <span>{category.index}</span>
                  </div>
                </div>

                {/* Editorial Body */}
                <div className="p-7 sm:p-9 flex-1 flex flex-col justify-between space-y-6">
                  <div className="space-y-4">
                    <div>
                      <h3 className="text-2xl sm:text-3xl font-semibold tracking-[-0.02em] text-stone-950 dark:text-[#F4F1EA]">
                        {category.title}
                      </h3>
                      <p className="text-sm sm:text-base font-medium text-[#E04D1F] dark:text-[#F06437] mt-1">
                        {category.tagline}
                      </p>
                    </div>

                    <p className="text-sm sm:text-base text-stone-600 dark:text-stone-400 leading-relaxed">
                      {category.description}
                    </p>

                    <div className="grid grid-cols-2 gap-x-4 gap-y-2 pt-2">
                      {category.features.map((feature, idx) => (
                        <div
                          key={idx}
                          className="flex items-center gap-2 text-xs sm:text-sm text-stone-700 dark:text-stone-300"
                        >
                          <span className="h-1.5 w-1.5 rounded-full bg-[#1B6B3A] dark:bg-[#38A866] flex-shrink-0" />
                          <span className="truncate">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="pt-5 border-t border-stone-200/80 dark:border-stone-800 flex items-center justify-between">
                    <span className="text-sm font-semibold text-stone-950 dark:text-[#F4F1EA] group-hover:text-[#E04D1F] dark:group-hover:text-[#F06437] transition-colors">
                      {category.ctaLabel}
                    </span>
                    <span className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-stone-300 dark:border-stone-700 text-stone-800 dark:text-stone-200 group-hover:bg-[#E04D1F] group-hover:border-[#E04D1F] group-hover:text-white transition-colors">
                      <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                    </span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
