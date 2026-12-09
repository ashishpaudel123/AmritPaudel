import { useState, useEffect } from "react";
import { Star, ChevronLeft, ChevronRight } from "lucide-react";
import { testimonials } from "@/lib/utils";

export function TestimonialsSection() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % testimonials.length);
    }, 7000);
    return () => clearInterval(timer);
  }, [isPaused]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % testimonials.length);
  };

  const prevSlide = () => {
    setCurrentSlide(
      (prev) => (prev - 1 + testimonials.length) % testimonials.length
    );
  };

  const active = testimonials[currentSlide];

  return (
    <section
      id="testimonials"
      className="py-20 md:py-28 bg-[#FAF8F5] dark:bg-[#0F0F0E]"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14"
          data-aos="fade-up"
        >
          <div className="space-y-3 max-w-2xl">
            <p className="font-mono-num text-xs uppercase tracking-widest text-[#E04D1F] dark:text-[#F06437]">
              04 / Client Feedback
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold tracking-[-0.025em] leading-[1.12] text-stone-950 dark:text-[#F4F1EA]">
              What clients say about{" "}
              <span className="font-serif-display italic font-normal text-[#E04D1F] dark:text-[#F06437]">
                working together.
              </span>
            </h2>
          </div>

          {/* Controls */}
          <div className="flex items-center gap-2">
            <span className="font-mono-num text-xs text-stone-500 dark:text-stone-400 mr-2">
              {String(currentSlide + 1).padStart(2, "0")} /{" "}
              {String(testimonials.length).padStart(2, "0")}
            </span>
            <button
              type="button"
              onClick={prevSlide}
              aria-label="Previous testimonial"
              className="w-10 h-10 rounded-lg border border-stone-300 dark:border-stone-700 bg-white dark:bg-[#171715] flex items-center justify-center text-stone-700 dark:text-stone-300 hover:border-stone-500 dark:hover:border-stone-500 transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={nextSlide}
              aria-label="Next testimonial"
              className="w-10 h-10 rounded-lg border border-stone-300 dark:border-stone-700 bg-white dark:bg-[#171715] flex items-center justify-center text-stone-700 dark:text-stone-300 hover:border-stone-500 dark:hover:border-stone-500 transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Editorial Featured Quote */}
        <div
          className="rounded-2xl bg-white dark:bg-[#141412] border border-stone-200/90 dark:border-stone-800 p-8 sm:p-12 lg:p-14 mb-6"
          data-aos="fade-up"
          data-aos-delay="80"
        >
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-4 space-y-5 lg:border-r lg:border-stone-200/80 lg:dark:border-stone-800 lg:pr-8">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-[#E04D1F]/10 dark:bg-[#F06437]/15 border border-[#E04D1F]/25 text-[#E04D1F] dark:text-[#F06437] flex items-center justify-center font-semibold text-sm flex-shrink-0">
                  {active.avatar}
                </div>
                <div>
                  <h3 className="text-base font-semibold text-stone-950 dark:text-[#F4F1EA]">
                    {active.name}
                  </h3>
                  <p className="text-sm text-stone-600 dark:text-stone-400">
                    {active.position}
                  </p>
                  <p className="text-xs font-medium text-[#1B6B3A] dark:text-[#38A866] mt-0.5">
                    {active.company}
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-stone-100 dark:border-stone-800/80">
                <div
                  className="flex items-center gap-1"
                  aria-label={`Rated ${active.rating} out of 5 stars`}
                >
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-4 h-4 ${
                        i < active.rating
                          ? "fill-amber-400 text-amber-400"
                          : "text-stone-300 dark:text-stone-700"
                      }`}
                    />
                  ))}
                </div>
                <span className="text-xs text-stone-500 dark:text-stone-400">
                  {active.industry}
                </span>
              </div>
            </div>

            <div className="lg:col-span-8">
              <blockquote className="font-serif-display text-2xl sm:text-3xl lg:text-[2.15rem] leading-[1.35] text-stone-900 dark:text-[#F4F1EA]">
                “{active.text}”
              </blockquote>
            </div>
          </div>
        </div>

        {/* Client Selector Strip */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {testimonials.map((item, index) => {
            const isActive = index === currentSlide;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setCurrentSlide(index)}
                className={`text-left rounded-xl p-4 border transition-colors cursor-pointer ${
                  isActive
                    ? "bg-white dark:bg-[#191917] border-[#E04D1F] dark:border-[#F06437]"
                    : "bg-white/60 dark:bg-[#141412]/70 border-stone-200/80 dark:border-stone-800/80 hover:border-stone-300 dark:hover:border-stone-700"
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-1">
                  <span className="text-sm font-semibold text-stone-900 dark:text-stone-100 truncate">
                    {item.name}
                  </span>
                  <span className="font-mono-num text-[11px] text-stone-400">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>
                <p className="text-xs text-stone-500 dark:text-stone-400 truncate">
                  {item.position} · {item.company}
                </p>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
