import { useState } from "react";
import { ArrowUpRight, Plus, Minus } from "lucide-react";
import { Button } from "./ui/button";
import { services } from "@/lib/utils";
import { useContactModal } from "../hooks/use-contact-modal";

interface ServicesSectionProps {
  onServiceClick?: (serviceId: number) => void;
}

export function ServicesSection({ onServiceClick }: ServicesSectionProps) {
  void onServiceClick;
  const [visibleCount, setVisibleCount] = useState(6);
  const { openModal } = useContactModal();
  const isExpanded = visibleCount >= services.length;

  const toggleServices = () => {
    setVisibleCount(isExpanded ? 6 : services.length);
  };

  const processSteps = [
    {
      step: "01",
      title: "Discovery & Strategy",
      description:
        "We start with your goals, audience, and current channels to define a focused roadmap built around real outcomes.",
    },
    {
      step: "02",
      title: "Design & Content",
      description:
        "Clean visual systems and purposeful copy crafted to match your brand voice and earn attention.",
    },
    {
      step: "03",
      title: "Campaign Execution",
      description:
        "Structured launch across social channels, Meta Ads Manager, and search—configured for clean tracking.",
    },
    {
      step: "04",
      title: "Optimization & Support",
      description:
        "Ongoing performance analysis, creative iteration, and transparent reporting to compound your growth.",
    },
  ];

  return (
    <section
      id="services"
      className="py-20 md:py-28 bg-[#FAF8F5] dark:bg-[#0F0F0E] border-t border-stone-200/80 dark:border-stone-800/80"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Asymmetric Section Header */}
        <div
          className="grid lg:grid-cols-12 gap-6 lg:gap-12 items-end mb-14"
          data-aos="fade-up"
        >
          <div className="lg:col-span-7 space-y-3">
            <p className="font-mono-num text-xs uppercase tracking-widest text-[#E04D1F] dark:text-[#F06437]">
              02 / Services
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold tracking-[-0.025em] leading-[1.12] text-stone-950 dark:text-[#F4F1EA]">
              Focused digital marketing &{" "}
              <span className="font-serif-display italic font-normal text-[#E04D1F] dark:text-[#F06437]">
                design solutions.
              </span>
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-base text-stone-600 dark:text-stone-400 leading-relaxed">
              From initial strategy to campaign execution, each engagement is
              structured around clarity, brand consistency, and measurable
              business growth.
            </p>
          </div>
        </div>

        {/* Architectural Hairline Services Grid */}
        <div
          className="grid md:grid-cols-2 lg:grid-cols-3 border-t border-l border-stone-200 dark:border-stone-800 bg-white dark:bg-[#141412]"
          data-aos="fade-up"
          data-aos-delay="80"
        >
          {services.slice(0, visibleCount).map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={service.id}
                className="group flex flex-col justify-between p-7 sm:p-8 border-r border-b border-stone-200 dark:border-stone-800 transition-colors duration-200 hover:bg-[#FAF8F5] dark:hover:bg-[#191917]"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span className="font-mono-num text-xs text-stone-400 dark:text-stone-500">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div className="w-9 h-9 rounded-lg bg-stone-100 dark:bg-stone-800/80 flex items-center justify-center text-stone-700 dark:text-stone-300 group-hover:text-[#E04D1F] dark:group-hover:text-[#F06437] transition-colors">
                      <Icon className="w-4 h-4" />
                    </div>
                  </div>

                  <h3 className="text-xl font-semibold tracking-[-0.015em] text-stone-950 dark:text-[#F4F1EA] mb-2.5">
                    {service.title}
                  </h3>
                  <p className="text-sm text-stone-600 dark:text-stone-400 leading-relaxed mb-6">
                    {service.description}
                  </p>

                  <ul className="space-y-2 mb-7">
                    {service.features.map((feature, featureIndex) => (
                      <li
                        key={featureIndex}
                        className="flex items-start gap-2.5 text-sm text-stone-700 dark:text-stone-300"
                      >
                        <span className="text-[#1B6B3A] dark:text-[#38A866] font-mono-num text-xs mt-1">
                          —
                        </span>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 border-t border-stone-100 dark:border-stone-800/80 flex items-center justify-between">
                  <span className="font-mono-num text-xs text-stone-500 dark:text-stone-400">
                    {service.price}
                  </span>
                  <button
                    type="button"
                    onClick={() => openModal(`Inquiry: ${service.title}`)}
                    className="inline-flex items-center gap-1 text-xs font-medium text-stone-900 dark:text-stone-100 group-hover:text-[#E04D1F] dark:group-hover:text-[#F06437] transition-colors cursor-pointer"
                  >
                    Inquire
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Expand / Collapse All Services */}
        {services.length > 6 && (
          <div className="mt-8 flex justify-center">
            <Button
              variant="outline"
              size="lg"
              onClick={toggleServices}
              className="rounded-lg border-stone-300 dark:border-stone-700 px-6"
            >
              {isExpanded ? (
                <>
                  <Minus className="w-4 h-4 mr-1.5" />
                  Show Fewer Services
                </>
              ) : (
                <>
                  <Plus className="w-4 h-4 mr-1.5" />
                  View All {services.length} Services
                </>
              )}
            </Button>
          </div>
        )}

        {/* Proven Process — Editorial Horizontal Timeline */}
        <div
          className="mt-20 pt-16 border-t border-stone-200/80 dark:border-stone-800/80"
          data-aos="fade-up"
        >
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div>
              <p className="font-mono-num text-xs uppercase tracking-widest text-stone-500 dark:text-stone-400 mb-2">
                How We Work
              </p>
              <h3 className="text-2xl sm:text-3xl font-semibold tracking-[-0.02em] text-stone-950 dark:text-[#F4F1EA]">
                A clear, four-stage workflow.
              </h3>
            </div>
            <p className="text-sm text-stone-600 dark:text-stone-400 max-w-md">
              Built to keep strategy, creative production, and campaign tracking
              aligned without unnecessary complexity.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6">
            {processSteps.map((process) => (
              <div
                key={process.step}
                className="pt-5 border-t-2 border-stone-900/15 dark:border-stone-700/80"
              >
                <span className="font-mono-num text-xs font-medium text-[#E04D1F] dark:text-[#F06437] block mb-3">
                  STEP {process.step}
                </span>
                <h4 className="text-lg font-semibold text-stone-950 dark:text-[#F4F1EA] mb-2">
                  {process.title}
                </h4>
                <p className="text-sm text-stone-600 dark:text-stone-400 leading-relaxed">
                  {process.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
