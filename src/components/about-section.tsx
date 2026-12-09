import { Button } from "./ui/button";
import { ArrowRight, BookOpen } from "lucide-react";
import { useContactModal } from "../hooks/use-contact-modal";

export function AboutSection() {
  const { openModal } = useContactModal();

  const certifications = [
    "Digital Marketing Institute Certified",
    "Graphics Design Institute Certified",
  ];

  const principles = [
    {
      index: "01",
      title: "Consultation & Planning",
      description:
        "Every engagement begins with a focused conversation around your business goals, audience behavior, and competitive landscape.",
    },
    {
      index: "02",
      title: "Data-Driven Outcomes",
      description:
        "Campaign budgets, creative direction, and channel priorities are grounded in your actual requirements and measurable targets.",
    },
    {
      index: "03",
      title: "End-to-End Execution",
      description:
        "From visual design and ad setup to ongoing optimization and reporting, I handle the practical execution consistently.",
    },
  ];

  return (
    <section
      id="about"
      className="py-14 md:py-20 bg-white dark:bg-[#141412] border-t border-stone-200/80 dark:border-stone-800/80"
    >
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          {/* Portrait Frame */}
          <div className="lg:col-span-5 min-w-0">
            <div className="rounded-2xl bg-[#F4EFE8] dark:bg-[#1C1C19] border border-stone-200/80 dark:border-stone-800 overflow-hidden pt-8 px-6 sm:px-8">
              <img
                src="/hero.png"
                alt="Amrit Paudel — Digital Marketing Consultant"
                className="w-full max-w-[340px] mx-auto h-auto object-contain block"
              />
              <div className="border-t border-stone-200/80 dark:border-stone-800 py-3.5 mt-2 flex items-center justify-between gap-3 text-xs text-stone-600 dark:text-stone-400">
                <span className="font-medium text-stone-900 dark:text-stone-100">
                  Amrit Paudel (Amritya)
                </span>
                <span className="font-mono-num">Kathmandu, Nepal</span>
              </div>
            </div>
          </div>

          {/* Editorial Narrative */}
          <div className="lg:col-span-7 min-w-0 space-y-7">
            <div className="space-y-3.5">
              <p className="font-mono-num text-xs uppercase tracking-widest text-[#1B6B3A] dark:text-[#38A866]">
                01 / About Me
              </p>
              <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold tracking-[-0.025em] leading-[1.12] text-stone-950 dark:text-[#F4F1EA]">
                Your partner in{" "}
                <span className="font-serif-display italic font-normal text-[#1B6B3A] dark:text-[#38A866]">
                  purposeful
                </span>{" "}
                digital growth.
              </h2>
              <p className="text-base sm:text-[17px] text-stone-600 dark:text-stone-300 leading-[1.7] max-w-[60ch]">
                Working across digital marketing and social media design, I have
                helped travel, education, and recruitment businesses strengthen
                their brand identity, maintain consistent online visibility, and
                turn social attention into real inquiries.
              </p>
            </div>

            {/* Principles List */}
            <div className="divide-y divide-stone-200/80 dark:divide-stone-800 border-y border-stone-200/80 dark:border-stone-800">
              {principles.map((item) => (
                <div
                  key={item.index}
                  className="py-4 flex items-start gap-4 sm:gap-5"
                >
                  <span className="font-mono-num text-xs font-medium text-[#E04D1F] dark:text-[#F06437] pt-1 flex-shrink-0">
                    {item.index}
                  </span>
                  <div>
                    <h3 className="text-base font-semibold text-stone-900 dark:text-stone-100 mb-1">
                      {item.title}
                    </h3>
                    <p className="text-sm text-stone-600 dark:text-stone-400 leading-relaxed max-w-[58ch]">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Certifications & CTA */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5 pt-1">
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-stone-500 dark:text-stone-400">
                  <BookOpen className="w-3.5 h-3.5 text-[#1B6B3A] dark:text-[#38A866]" />
                  <span>Certifications</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {certifications.map((cert, index) => (
                    <span
                      key={index}
                      className="inline-flex items-center px-3 py-1 rounded-md text-xs font-medium bg-stone-100 dark:bg-stone-800/80 text-stone-700 dark:text-stone-300 border border-stone-200/80 dark:border-stone-700/80"
                    >
                      {cert}
                    </span>
                  ))}
                </div>
              </div>

              <Button
                size="lg"
                onClick={() => openModal("Request Resume & Portfolio")}
                className="bg-stone-900 hover:bg-stone-800 dark:bg-[#F4F1EA] dark:hover:bg-stone-200 dark:text-stone-950 text-white rounded-lg px-6 flex-shrink-0"
              >
                Request Resume
                <ArrowRight className="w-4 h-4 ml-1" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
