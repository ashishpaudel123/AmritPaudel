import { useState, useEffect } from "react";
import { Button } from "./ui/button";
import { ArrowLeft, ArrowRight, Palette, X, Eye } from "lucide-react";
import { useContactModal } from "../hooks/use-contact-modal";

interface GraphicsDesignPortfolioProps {
  onBack: () => void;
}

export function GraphicsDesignPortfolio({
  onBack,
}: GraphicsDesignPortfolioProps) {
  const { openModal } = useContactModal();
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [previewItem, setPreviewItem] = useState<{
    title: string;
    description: string;
    image: string;
    categoryLabel: string;
  } | null>(null);

  useEffect(() => {
    if (!previewItem) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setPreviewItem(null);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [previewItem]);

  const categories = [
    { id: "all", label: "All Designs" },
    { id: "consultancy", label: "Consultancy" },
    { id: "recruitment", label: "Recruitment" },
    { id: "festival", label: "Festival" },
    { id: "ceremony", label: "Ceremony" },
    { id: "social-media", label: "Social Media" },
  ];

  const portfolioItems = [
    {
      id: 1,
      category: "consultancy",
      title: "Education Consultancy Campaign",
      image: "/hiring/1.png",
      description: "Promotional visual system for an education consultancy",
    },
    {
      id: 2,
      category: "recruitment",
      title: "Recruitment Agency Poster",
      image: "/hiring/2.png",
      description: "Hiring campaign creative designed for high clarity",
    },
    {
      id: 3,
      category: "consultancy",
      title: "Study Abroad Creative",
      image: "/hiring/3.png",
      description: "Information-driven social post for student inquiries",
    },
    {
      id: 4,
      category: "ceremony",
      title: "Ceremony Announcement Design",
      image: "/hiring/4.png",
      description: "Invitation and celebration artwork",
    },
    {
      id: 5,
      category: "consultancy",
      title: "Brand Campaign Visual",
      image: "/hiring/5.png",
      description: "Clean editorial promotional layout",
    },
    {
      id: 6,
      category: "consultancy",
      title: "Instagram Feed Graphic",
      image: "/hiring/6.png",
      description: "Cohesive social feed layout for consultancy services",
    },
    {
      id: 7,
      category: "consultancy",
      title: "Promotional Flyer",
      image: "/hiring/7.png",
      description: "Structured marketing visual for digital campaigns",
    },
    {
      id: 8,
      category: "social-media",
      title: "Social Media Spotlight",
      image: "/hiring/8.png",
      description: "Engagement-focused social post layout",
    },
    {
      id: 9,
      category: "consultancy",
      title: "Consultancy Feature Creative",
      image: "/hiring/9.png",
      description: "Clear visual hierarchy for service highlights",
    },
    {
      id: 10,
      category: "recruitment",
      title: "Hiring Spotlight Poster",
      image: "/hiring/10.png",
      description: "Recruitment visual built for fast readability",
    },
    {
      id: 11,
      category: "recruitment",
      title: "Job Vacancy Graphic",
      image: "/hiring/11.png",
      description: "Structured vacancy announcement card",
    },
    {
      id: 12,
      category: "social-media",
      title: "Tihar Festival Design",
      image: "/hiring/12.png",
      description: "Festive celebration graphics for brand channels",
    },
    {
      id: 13,
      category: "festival",
      title: "Festival Creative 01",
      image: "/festival/1.jpeg",
      description: "Festival celebration visual",
    },
    {
      id: 15,
      category: "festival",
      title: "Festival Creative 02",
      image: "/festival/3.jpeg",
      description: "Festival greeting artwork",
    },
    {
      id: 17,
      category: "festival",
      title: "Festival Creative 03",
      image: "/festival/5.jpeg",
      description: "Festival social media post",
    },
    {
      id: 18,
      category: "festival",
      title: "Festival Creative 04",
      image: "/festival/6.jpeg",
      description: "Festival greeting card",
    },
    {
      id: 19,
      category: "festival",
      title: "Festival Creative 05",
      image: "/festival/7.jpeg",
      description: "Festival celebration banner",
    },
    {
      id: 20,
      category: "festival",
      title: "Festival Creative 06",
      image: "/festival/8.jpeg",
      description: "Festival promotional visual",
    },
    {
      id: 21,
      category: "festival",
      title: "Festival Creative 07",
      image: "/festival/9.jpeg",
      description: "Festival celebration graphics",
    },
    {
      id: 22,
      category: "festival",
      title: "Festival Creative 08",
      image: "/festival/10.jpeg",
      description: "Festival social media design",
    },
    {
      id: 23,
      category: "festival",
      title: "Festival Creative 09",
      image: "/festival/11.jpeg",
      description: "Festival greeting design",
    },
  ];

  const filteredItems =
    selectedCategory === "all"
      ? portfolioItems
      : portfolioItems.filter((item) => item.category === selectedCategory);

  const tools = [
    "Adobe Photoshop",
    "Adobe Illustrator",
    "Canva Pro",
    "Adobe InDesign",
  ];

  return (
    <section
      id="graphics-design"
      className="py-12 md:py-16 bg-[#FAF8F5] dark:bg-[#0F0F0E] min-h-screen"
    >
      {/* Design Preview Lightbox */}
      {previewItem && (
        <div
          className="fixed inset-0 z-[210] bg-stone-950/90 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setPreviewItem(null)}
        >
          <div
            className="relative max-w-3xl w-full bg-white dark:bg-[#141412] rounded-2xl border border-stone-200 dark:border-stone-800 overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-4 border-b border-stone-200 dark:border-stone-800">
              <div>
                <p className="font-mono-num text-[11px] uppercase tracking-wider text-[#E04D1F]">
                  {previewItem.categoryLabel}
                </p>
                <h3 className="text-base font-semibold text-stone-950 dark:text-[#F4F1EA]">
                  {previewItem.title}
                </h3>
              </div>
              <Button
                variant="ghost"
                size="icon-sm"
                onClick={() => setPreviewItem(null)}
                aria-label="Close preview"
              >
                <X className="w-4 h-4" />
              </Button>
            </div>
            <div className="bg-[#FAF8F5] dark:bg-[#0F0F0E] p-4 flex items-center justify-center max-h-[75vh]">
              <img
                src={previewItem.image}
                alt={previewItem.title}
                className="max-h-[68vh] w-auto object-contain rounded-lg"
              />
            </div>
            <div className="px-5 py-3.5 border-t border-stone-200 dark:border-stone-800 text-sm text-stone-600 dark:text-stone-400">
              {previewItem.description}
            </div>
          </div>
        </div>
      )}

      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">
        <Button
          variant="outline"
          size="sm"
          onClick={onBack}
          className="mb-8 rounded-lg border-stone-300 dark:border-stone-700"
        >
          <ArrowLeft className="w-4 h-4 mr-1.5" />
          Back to Portfolio
        </Button>

        {/* Header */}
        <div className="max-w-3xl space-y-3 mb-10">
          <p className="font-mono-num text-xs uppercase tracking-widest text-[#E04D1F] dark:text-[#F06437]">
            Graphics Design Portfolio
          </p>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-[-0.025em] text-stone-950 dark:text-[#F4F1EA]">
            Visuals crafted with{" "}
            <span className="font-serif-display italic font-normal text-[#E04D1F] dark:text-[#F06437]">
              clarity & intent.
            </span>
          </h1>
          <p className="text-base sm:text-lg text-stone-600 dark:text-stone-400 leading-relaxed">
            Selected client designs spanning recruitment campaigns, education
            consultancy creatives, and festive social series. Click any artwork
            to inspect full-size.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap gap-2 pb-8 mb-10 border-b border-stone-200/80 dark:border-stone-800/80">
          {categories.map((category) => {
            const active = selectedCategory === category.id;
            return (
              <button
                key={category.id}
                type="button"
                onClick={() => setSelectedCategory(category.id)}
                className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                  active
                    ? "bg-stone-950 text-white dark:bg-[#F4F1EA] dark:text-stone-950"
                    : "bg-white dark:bg-[#141412] text-stone-600 dark:text-stone-300 border border-stone-200 dark:border-stone-800 hover:border-stone-400"
                }`}
              >
                {category.label}
              </button>
            );
          })}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-5 sm:gap-7 mb-16">
          {filteredItems.map((item) => {
            const categoryLabel =
              categories.find((c) => c.id === item.category)?.label || "";
            return (
              <article
                key={item.id}
                onClick={() =>
                  setPreviewItem({
                    title: item.title,
                    description: item.description,
                    image: item.image,
                    categoryLabel,
                  })
                }
                className="group cursor-pointer bg-white dark:bg-[#141412] rounded-2xl border border-stone-200/90 dark:border-stone-800 overflow-hidden hover:border-stone-400 dark:hover:border-stone-600 transition-colors"
              >
                <div className="relative aspect-square overflow-hidden bg-stone-100 dark:bg-stone-900">
                  <img
                    loading="lazy"
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors flex items-center justify-center">
                    <div className="opacity-0 group-hover:opacity-100 transition-opacity bg-white/95 dark:bg-[#141412]/95 rounded-full p-2.5 shadow-md">
                      <Eye className="w-4 h-4 text-stone-900 dark:text-stone-100" />
                    </div>
                  </div>
                </div>
                <div className="p-4 border-t border-stone-200/80 dark:border-stone-800">
                  <span className="font-mono-num text-[11px] uppercase tracking-wider text-[#E04D1F] dark:text-[#F06437]">
                    {categoryLabel}
                  </span>
                  <h3 className="text-sm sm:text-base font-semibold text-stone-950 dark:text-[#F4F1EA] truncate mt-0.5">
                    {item.title}
                  </h3>
                </div>
              </article>
            );
          })}
        </div>

        {filteredItems.length === 0 && (
          <div className="text-center py-16">
            <Palette className="w-12 h-12 mx-auto mb-4 text-stone-400" />
            <h3 className="text-xl font-semibold text-stone-900 dark:text-stone-100 mb-2">
              No designs in this category yet
            </h3>
            <p className="text-sm text-stone-600 dark:text-stone-400">
              Select another category to view work.
            </p>
          </div>
        )}

        {/* Tools & CTA Split */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center bg-white dark:bg-[#141412] rounded-2xl border border-stone-200/90 dark:border-stone-800 p-7 sm:p-10">
          <div className="md:col-span-7 space-y-3">
            <p className="font-mono-num text-xs uppercase tracking-wider text-stone-500 dark:text-stone-400">
              Tools & Production
            </p>
            <h3 className="text-2xl font-semibold text-stone-950 dark:text-[#F4F1EA]">
              Need campaign creatives or brand visuals?
            </h3>
            <div className="flex flex-wrap gap-2 pt-1">
              {tools.map((tool) => (
                <span
                  key={tool}
                  className="px-3 py-1 rounded-md text-xs font-medium bg-[#FAF8F5] dark:bg-[#1C1C19] border border-stone-200/80 dark:border-stone-800 text-stone-700 dark:text-stone-300"
                >
                  {tool}
                </span>
              ))}
            </div>
          </div>
          <div className="md:col-span-5 md:text-right">
            <Button
              size="lg"
              onClick={() => openModal("Start Design Project")}
              className="bg-[#1B6B3A] hover:bg-[#15552E] text-white"
            >
              Start a Design Project
              <ArrowRight className="w-4 h-4 ml-1.5" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
