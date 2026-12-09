import { Button } from "./ui/button";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { useContactModal } from "../hooks/use-contact-modal";

export function HeroSection() {
  const { openModal } = useContactModal();

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="relative bg-[#FAF8F5] dark:bg-[#0F0F0E] pt-12 pb-20 md:pt-20 md:pb-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Left Editorial Column */}
          <div
            className="lg:col-span-7 order-2 lg:order-1 space-y-8"
            data-aos="fade-up"
          >
            {/* Eyebrow */}
            <div className="inline-flex items-center gap-2.5 text-xs sm:text-sm font-medium text-stone-600 dark:text-stone-400">
              <span className="h-2 w-2 rounded-full bg-[#1B6B3A] dark:bg-[#38A866]" />
              <span>Digital Marketing Consultant & Visual Designer</span>
              <span className="text-stone-300 dark:text-stone-700">·</span>
              <span className="text-stone-500 dark:text-stone-500">
                Kathmandu
              </span>
            </div>

            {/* Display Headline */}
            <div className="space-y-5">
              <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-semibold tracking-[-0.03em] leading-[1.08] text-stone-950 dark:text-[#F4F1EA]">
                I’m Amritya —{" "}
                <span className="block mt-1">
                  turning attention into{" "}
                  <span className="font-serif-display italic font-normal text-[#E04D1F] dark:text-[#F06437] tracking-[-0.01em]">
                    measurable growth.
                  </span>
                </span>
              </h1>

              <p className="text-base sm:text-lg text-stone-600 dark:text-stone-300 max-w-xl leading-relaxed">
                With hands-on experience across social media marketing, Meta
                advertising, branding, and graphic design, I build cohesive
                campaigns and visuals that improve reach, audience engagement,
                and real conversions—backed by Ads Manager, Adobe Creative
                Suite, analytics, and on-page SEO.
              </p>
            </div>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-3.5 pt-1">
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
            <div className="pt-8 border-t border-stone-200/90 dark:border-stone-800 grid grid-cols-3 gap-4 sm:gap-8 max-w-xl">
              <div>
                <p className="font-mono-num text-xs text-stone-400 dark:text-stone-500 mb-1">
                  01 / PAID MEDIA
                </p>
                <p className="text-sm font-medium text-stone-800 dark:text-stone-200">
                  Meta Ads & Leads
                </p>
              </div>
              <div>
                <p className="font-mono-num text-xs text-stone-400 dark:text-stone-500 mb-1">
                  02 / CREATIVE
                </p>
                <p className="text-sm font-medium text-stone-800 dark:text-stone-200">
                  Brand & Social Design
                </p>
              </div>
              <div>
                <p className="font-mono-num text-xs text-stone-400 dark:text-stone-500 mb-1">
                  03 / ORGANIC
                </p>
                <p className="text-sm font-medium text-stone-800 dark:text-stone-200">
                  SEO & Analytics
                </p>
              </div>
            </div>
          </div>

          {/* Right Art-Directed Visual Frame */}
          <div
            className="lg:col-span-5 order-1 lg:order-2"
            data-aos="fade-up"
            data-aos-delay="120"
          >
            <div className="relative rounded-2xl bg-[#F2EDE6] dark:bg-[#171715] border border-stone-200/90 dark:border-stone-800 p-6 sm:p-8">
              <div className="flex items-center justify-between text-xs font-mono-num text-stone-500 dark:text-stone-400 pb-4 mb-4 border-b border-stone-200/80 dark:border-stone-800">
                <span>STRATEGY · DESIGN · EXECUTION</span>
                <span className="text-[#1B6B3A] dark:text-[#38A866] font-medium">
                  AVAILABLE FOR WORK
                </span>
              </div>

              <div className="relative aspect-[4/3] sm:aspect-square flex items-center justify-center rounded-xl bg-white/80 dark:bg-[#FAF8F5]/95 p-6">
                <img
                  src="video/hero.gif"
                  alt="Amritya working on digital marketing strategy and design"
                  className="max-h-full max-w-full object-contain"
                />
              </div>

              <div className="mt-5 pt-4 border-t border-stone-200/80 dark:border-stone-800 flex items-center justify-between gap-4 text-xs sm:text-sm">
                <div>
                  <span className="text-stone-500 dark:text-stone-400 block text-xs">
                    Campaign Snapshot
                  </span>
                  <span className="font-medium text-stone-900 dark:text-stone-100">
                    75.3K views · $0.30 cost/lead
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => scrollToSection("portfolio")}
                  className="text-xs font-medium text-[#E04D1F] dark:text-[#F06437] hover:underline inline-flex items-center gap-1 cursor-pointer flex-shrink-0"
                >
                  See insights
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
