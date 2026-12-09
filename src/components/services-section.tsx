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
  const [showAll, setShowAll] = useState(false);
  const { openModal } = useContactModal();

  // Feature flagship offerings first to establish clear visual hierarchy
  const flagshipIds = [3, 2]; // Digital Growth Package, Meta Ads
  const flagshipServices = flagshipIds
    .map((id) => services.find((s) => s.id === id))
    .filter((s): s is (typeof services)[number] => Boolean(s));

  const coreServices = services.filter((s) => !flagshipIds.includes(s.id));
  const displayedCoreServices = showAll
    ? coreServices
    : coreServices.slice(0, 4);

  const processSteps = [
    {
      step: "01",
      title: "Discovery & Strategy",
      description:
        "We align on your business goals, target audience, and current channels to map a focused growth plan.",
    },
    {
      step: "02",
      title: "Design & Content",
      description:
        "Cohesive visual creatives and clear messaging built to match your brand voice and earn engagement.",
    },
    {
      step: "03",
      title: "Campaign Execution",
      description:
        "Structured launch across Meta Ads Manager, social feeds, and search with clean conversion tracking.",
    },
    {
      step: "04",
      title: "Optimization & Support",
      description:
        "Ongoing performance review, creative iteration, and clear reporting to sustain steady results.",
    },
  ];

  return (
    <section
      id="services"
      className="py-14 md:py-20 bg-[#FAF8F5] dark:bg-[#0F0F0E] border-t border-stone-200/80 dark:border-stone-800/80"
    >
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Split Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-end mb-12">
          <div className="lg:col-span-7 min-w-0 space-y-3">
            <p className="font-mono-num text-xs uppercase tracking-widest text-[#1B6B3A] dark:text-[#38A866]">
              02 / Services
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold tracking-[-0.025em] leading-[1.12] text-stone-950 dark:text-[#F4F1EA]">
              Focused digital marketing &{" "}
              <span className="font-serif-display italic font-normal text-[#1B6B3A] dark:text-[#38A866]">
                design solutions.
              </span>
            </h2>
          </div>
          <div className="lg:col-span-5 min-w-0">
            <p className="text-base text-stone-600 dark:text-stone-400 leading-relaxed max-w-[50ch]">
              Structured around clarity, brand consistency, and measurable
              outcomes—from flagship full-funnel retainers to specialized
              creative sprints.
            </p>
          </div>
        </div>

        {/* Flagship Offerings — Elevated 2-Column Tier */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {flagshipServices.map((service, idx) => {
            const Icon = service.icon;
            return (
              <div
                key={service.id}
                className="group relative rounded-2xl bg-white dark:bg-[#141412] border border-stone-200/90 dark:border-stone-800 p-7 sm:p-9 flex flex-col justify-between transition-colors hover:border-[#1B6B3A]/50 dark:hover:border-[#38A866]/50"
              >
                <div>
                  <div className="flex items-center justify-between gap-4 mb-6">
                    <span className="inline-flex items-center gap-2 text-[11px] font-mono-num uppercase tracking-wider text-[#1B6B3A] dark:text-[#38A866] font-medium">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#1B6B3A] dark:bg-[#38A866]" />
                      {idx === 0 ? "Core Partnership" : "Performance Focus"}
                    </span>
                    <div className="w-10 h-10 rounded-lg bg-[#1B6B3A]/8 dark:bg-[#38A866]/10 flex items-center justify-center text-[#1B6B3A] dark:text-[#38A866]">
                      <Icon className="w-5 h-5" />
                    </div>
                  </div>

                  <h3 className="text-2xl font-semibold tracking-[-0.02em] text-stone-950 dark:text-[#F4F1EA] mb-2.5">
                    {service.title}
                  </h3>
                  <p className="text-sm sm:text-base text-stone-600 dark:text-stone-400 leading-relaxed mb-6 max-w-[54ch]">
                    {service.description}
                  </p>

                  <ul className="grid sm:grid-cols-2 gap-x-4 gap-y-2.5 mb-7">
                    {service.features.map((feature, featureIndex) => (
                      <li
                        key={featureIndex}
                        className="flex items-start gap-2 text-sm text-stone-700 dark:text-stone-300"
                      >
                        <span className="text-[#1B6B3A] dark:text-[#38A866] font-mono-num text-xs mt-0.5 flex-shrink-0">
                          —
                        </span>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 border-t border-stone-200/80 dark:border-stone-800 flex items-center justify-between gap-4">
                  <span className="font-mono-num text-xs font-medium text-stone-600 dark:text-stone-400">
                    {service.price}
                  </span>
                  <button
                    type="button"
                    onClick={() => openModal(`Inquiry: ${service.title}`)}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1B6B3A] dark:text-[#38A866] hover:underline cursor-pointer"
                  >
                    Discuss scope
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Specialized Services — Hairline Divided Architectural Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 border-t border-l border-stone-200 dark:border-stone-800 bg-white dark:bg-[#141412] rounded-2xl overflow-hidden">
          {displayedCoreServices.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={service.id}
                className="group flex flex-col justify-between p-6 sm:p-8 border-r border-b border-stone-200 dark:border-stone-800 transition-colors hover:bg-[#FAF8F5] dark:hover:bg-[#181816]"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-mono-num text-xs text-stone-400 dark:text-stone-500">
                      {String(index + 3).padStart(2, "0")}
                    </span>
                    <Icon className="w-4 h-4 text-stone-500 dark:text-stone-400 group-hover:text-[#1B6B3A] dark:group-hover:text-[#38A866] transition-colors" />
                  </div>

                  <h3 className="text-lg sm:text-xl font-semibold tracking-[-0.015em] text-stone-950 dark:text-[#F4F1EA] mb-2">
                    {service.title}
                  </h3>
                  <p className="text-sm text-stone-600 dark:text-stone-400 leading-relaxed mb-5 max-w-[52ch]">
                    {service.description}
                  </p>

                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {service.features.map((feature, featureIndex) => (
                      <span
                        key={featureIndex}
                        className="text-xs px-2.5 py-1 rounded-md bg-[#FAF8F5] dark:bg-[#1C1C19] border border-stone-200/80 dark:border-stone-800 text-stone-700 dark:text-stone-300"
                      >
                        {feature}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-3.5 border-t border-stone-100 dark:border-stone-800/80 flex items-center justify-between">
                  <span className="font-mono-num text-xs text-stone-500 dark:text-stone-400">
                    {service.price}
                  </span>
                  <button
                    type="button"
                    onClick={() => openModal(`Inquiry: ${service.title}`)}
                    className="inline-flex items-center gap-1 text-xs font-medium text-stone-900 dark:text-stone-100 group-hover:text-[#1B6B3A] dark:group-hover:text-[#38A866] transition-colors cursor-pointer"
                  >
                    Inquire
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Toggle Remaining Services */}
        {coreServices.length > 4 && (
          <div className="mt-7 flex justify-center">
            <Button
              variant="outline"
              size="lg"
              onClick={() => setShowAll(!showAll)}
              className="rounded-lg border-stone-300 dark:border-stone-700 px-6"
            >
              {showAll ? (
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

        {/* Connected Process Workflow */}
        <div className="mt-16 pt-14 border-t border-stone-200/80 dark:border-stone-800/80">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <p className="font-mono-num text-xs uppercase tracking-widest text-stone-500 dark:text-stone-400 mb-2">
                Process
              </p>
              <h3 className="text-2xl sm:text-3xl font-semibold tracking-[-0.02em] text-stone-950 dark:text-[#F4F1EA]">
                A connected four-stage workflow.
              </h3>
            </div>
            <p className="text-sm text-stone-600 dark:text-stone-400 max-w-md">
              Each stage flows into the next so strategy, visual craft, and
              campaign reporting stay tightly aligned.
            </p>
          </div>

          <div className="relative">
            {/* Horizontal Progression Line on Desktop */}
            <div
              className="hidden lg:block absolute top-[18px] left-6 right-6 h-px bg-stone-300 dark:bg-stone-700"
              aria-hidden="true"
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-7 relative">
              {processSteps.map((process) => (
                <div key={process.step} className="space-y-3.5">
                  <div className="flex items-center gap-3">
                    <span className="relative z-10 inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#FAF8F5] dark:bg-[#0F0F0E] border border-[#1B6B3A]/40 dark:border-[#38A866]/50 font-mono-num text-xs font-semibold text-[#1B6B3A] dark:text-[#38A866]">
                      {process.step}
                    </span>
                    <span className="h-px flex-1 bg-stone-200 dark:bg-stone-800 lg:hidden" />
                  </div>
                  <h4 className="text-base sm:text-lg font-semibold text-stone-950 dark:text-[#F4F1EA]">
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
      </div>
    </section>
  );
}
