import { Button } from "./ui/button";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { useContactModal } from "../hooks/use-contact-modal";

export function HeroSection() {
  const { openModal } = useContactModal();

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative bg-[#FAF8F5] dark:bg-[#0F0F0E] pt-10 pb-14 md:pt-16 md:pb-20">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Editorial Column */}
          <div className="lg:col-span-7 min-w-0 order-2 lg:order-1 space-y-7">
            {/* Eyebrow */}
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs sm:text-sm font-medium text-stone-600 dark:text-stone-400">
              <span className="h-2 w-2 rounded-full bg-[#1B6B3A] dark:bg-[#38A866] flex-shrink-0" />
              <span>Digital Marketing Consultant & Visual Designer</span>
              <span className="text-stone-300 dark:text-stone-700 hidden sm:inline">
                ·
              </span>
              <span className="text-stone-500 dark:text-stone-500">
                Kathmandu
              </span>
            </div>

            {/* Display Headline */}
            <div className="space-y-4">
              <h1 className="text-[2.35rem] sm:text-5xl lg:text-[3.65rem] font-semibold tracking-[-0.03em] leading-[1.08] text-stone-950 dark:text-[#F4F1EA]">
                I’m Amritya —{" "}
                <span className="block mt-1">
                  turning attention into{" "}
                  <span className="font-serif-display italic font-normal text-[#1B6B3A] dark:text-[#38A866] tracking-[-0.01em]">
                    measurable growth.
                  </span>
                </span>
              </h1>

              <p className="text-base sm:text-lg text-stone-600 dark:text-stone-300 max-w-[58ch] leading-[1.7]">
                I partner with growing businesses across social media strategy,
                Meta advertising, and brand design—combining creative clarity
                with Ads Manager analytics and SEO to improve reach,
                engagement, and qualified leads.
              </p>
            </div>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-3.5">
              <Button
                size="lg"
                onClick={() => openModal("Get Free Consultation")}
                className="bg-[#1B6B3A] hover:bg-[#15552E] dark:bg-[#238249] dark:hover:bg-[#1B6B3A] text-white h-12 px-7 text-sm sm:text-base font-medium rounded-lg"
              >
                Get Free Consultation
                <ArrowRight className="w-4 h-4 ml-1" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                onClick={() => scrollToSection("portfolio")}
                className="h-12 px-7 text-sm sm:text-base font-medium rounded-lg border-stone-300 dark:border-stone-700 hover:bg-stone-200/50 dark:hover:bg-stone-800/70"
              >
                Explore Selected Work
                <ArrowUpRight className="w-4 h-4 ml-1 text-stone-500" />
              </Button>
            </div>

            {/* Quiet Discipline Strip */}
            <div className="pt-7 border-t border-stone-200/90 dark:border-stone-800 grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 max-w-2xl">
              <div>
                <p className="font-mono-num text-[11px] text-stone-400 dark:text-stone-500 mb-1">
                  01 / PAID MEDIA
                </p>
                <p className="text-sm font-medium text-stone-800 dark:text-stone-200">
                  Meta Ads & Lead Funnels
                </p>
              </div>
              <div>
                <p className="font-mono-num text-[11px] text-stone-400 dark:text-stone-500 mb-1">
                  02 / CREATIVE
                </p>
                <p className="text-sm font-medium text-stone-800 dark:text-stone-200">
                  Brand & Social Design
                </p>
              </div>
              <div>
                <p className="font-mono-num text-[11px] text-stone-400 dark:text-stone-500 mb-1">
                  03 / ORGANIC
                </p>
                <p className="text-sm font-medium text-stone-800 dark:text-stone-200">
                  SEO & Performance Analytics
                </p>
              </div>
            </div>
          </div>

          {/* Right Art-Directed Visual Frame */}
          <div className="lg:col-span-5 min-w-0 order-1 lg:order-2">
            <div className="rounded-2xl bg-[#F2EDE6] dark:bg-[#171715] border border-stone-200/90 dark:border-stone-800 p-5 sm:p-7">
              <div className="flex items-center justify-between gap-2 text-[11px] font-mono-num text-stone-500 dark:text-stone-400 pb-3.5 mb-4 border-b border-stone-200/80 dark:border-stone-800">
                <span>STRATEGY · DESIGN · EXECUTION</span>
                <span className="text-[#1B6B3A] dark:text-[#38A866] font-medium flex-shrink-0">
                  OPEN FOR PROJECTS
                </span>
              </div>

              <div className="relative aspect-[4/3] flex items-center justify-center rounded-xl bg-white/90 dark:bg-[#FAF8F5] p-5 overflow-hidden">
                <img
                  src="/video/hero.gif"
                  alt="Amritya working on digital marketing strategy and design"
                  className="max-h-full max-w-full object-contain"
                />
              </div>

              <div className="mt-4 pt-4 border-t border-stone-200/80 dark:border-stone-800 grid grid-cols-2 gap-4 items-center">
                <div>
                  <span className="text-[11px] font-mono-num uppercase text-stone-500 dark:text-stone-400 block">
                    Organic Peak
                  </span>
                  <span className="text-sm sm:text-base font-semibold text-stone-950 dark:text-stone-100">
                    75.3K Views
                  </span>
                </div>
                <div className="flex items-center justify-between gap-2 border-l border-stone-200/80 dark:border-stone-800 pl-4">
                  <div>
                    <span className="text-[11px] font-mono-num uppercase text-stone-500 dark:text-stone-400 block">
                      Meta CPL
                    </span>
                    <span className="text-sm sm:text-base font-semibold text-stone-950 dark:text-stone-100">
                      $0.30 / Lead
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => scrollToSection("portfolio")}
                    aria-label="See campaign insights"
                    className="w-8 h-8 rounded-full border border-stone-300 dark:border-stone-700 flex items-center justify-center text-stone-700 dark:text-stone-300 hover:border-[#1B6B3A] hover:text-[#1B6B3A] transition-colors cursor-pointer flex-shrink-0"
                  >
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
