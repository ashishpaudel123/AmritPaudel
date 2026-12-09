import { useState, useEffect } from "react";
import { Button } from "./ui/button";
import {
  TrendingUp,
  Eye,
  ArrowRight,
  ExternalLink,
  BarChart3,
  X,
  ArrowLeft,
} from "lucide-react";
import { useContactModal } from "../hooks/use-contact-modal";

interface DigitalMarketingPortfolioProps {
  onBack: () => void;
}

export function DigitalMarketingPortfolio({
  onBack,
}: DigitalMarketingPortfolioProps) {
  const { openModal } = useContactModal();
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedAnalytics, setSelectedAnalytics] = useState<number | null>(
    null
  );
  const [fullScreenImage, setFullScreenImage] = useState<string | null>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (fullScreenImage) setFullScreenImage(null);
        else if (selectedAnalytics !== null) setSelectedAnalytics(null);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [fullScreenImage, selectedAnalytics]);

  useEffect(() => {
    if (selectedAnalytics !== null || fullScreenImage !== null) {
      const scrollY = window.scrollY;
      document.body.style.position = "fixed";
      document.body.style.top = `-${scrollY}px`;
      document.body.style.width = "100%";

      return () => {
        document.body.style.position = "";
        document.body.style.top = "";
        document.body.style.width = "";
        window.scrollTo(0, scrollY);
      };
    }
  }, [selectedAnalytics, fullScreenImage]);

  const categories = [
    { id: "all", label: "All Projects" },
    { id: "organic", label: "Social Media Optimization" },
    { id: "paid", label: "Meta Ads (Engagement)" },
    { id: "paidEngagement", label: "Paid Awareness" },
    { id: "paidLeads", label: "Paid Leads" },
  ];

  const projects = [
    {
      id: 1,
      category: "organic",
      type: "Organic + Paid",
      title: "Local Business Initial Growth",
      description:
        "Achieved strong organic reach and audience growth for a local business through strategic social media optimization.",
      metaInsights: {
        views: "75.3K",
        viewers: "60.2K",
        contentInteraction: "2.4K",
        linkClicks: "1.1K",
        followers: "956",
        insightImages: [
          "/project/project1.png",
          "/project/project11.png",
          "/project/project111.png",
        ],
        detailedMetrics: {
          viewsGrowth: "+94.7%",
          avgEngagementRate: "7.8%",
          peakReachDay: "Friday",
          postFrequency: "7/week",
          shares: "639",
          comments: "1.3K",
          likes: "2.4K",
          saves: "0.1K",
          clickThroughRate: "8.25%",
          followerGrowthRate: "+161.7%",
          topAgeGroup: "25–34",
          topGender: "57.2% Male",
          topLocation: "Kathmandu, Nepal",
          videoViews: "75.3K",
          avgWatchTime: "25s",
        },
      },
      timeline: "4 weeks",
      services: ["Social Media Optimization", "Lead Generation"],
      note: "Based on verified campaign data. Specific client identifiers are omitted under confidentiality agreements.",
    },
    {
      id: 2,
      category: "paid",
      type: "Paid: Engagement",
      title: "Scalable Lead Growth via Meta Advertising",
      description:
        "Scaled high-intent inquiries for an education consultancy by targeting relevant student segments through Meta Ads.",
      metaInsights: {
        messagingConversations: "140",
        cpm: "$0.05",
        amountSpent: "$7.15",
        days: "4 days",
        age: "18–44 years",
        insightImages: [
          "/project/project2.png",
          "/project/project22.png",
          "/project/project222.png",
        ],
        detailedMetrics: {
          viewsGrowth: "+128%",
          avgEngagementRate: "6.5%",
          topAgeGroup: "18–34",
          topGender: "60% Female",
          location: "Nepal",
        },
      },
      timeline: "4 days",
      services: [
        "35–45% CPL efficiency gain",
        "Conversion-focused messaging",
        "Audience segmentation",
      ],
      note: "Based on a single Meta Ads campaign. Specific client details are withheld for privacy.",
    },
    {
      id: 3,
      category: "paidEngagement",
      type: "Paid: Awareness",
      title: "Brand Awareness Campaign Setup",
      description:
        "Designed and executed brand visibility campaigns using structured targeting and optimized creatives to maximize reach.",
      metaInsights: {
        reach: "93,658",
        cpr: "$0.02",
        amountSpent: "$2.08",
        age: "18–54",
        genderSplit: "57% Male",
        insightImages: [
          "/project/project3.png",
          "/project/project33.png",
          "/project/project333.png",
        ],
        detailedMetrics: {
          viewsGrowth: "+185%",
          avgEngagementRate: "8.2%",
          topAgeGroup: "35–44",
          topGender: "57% Male",
          location: "Nepal",
        },
      },
      timeline: "2 days",
      services: [
        "Brand Awareness Setup",
        "Reach & Frequency Tuning",
        "Insights & Reporting",
      ],
      note: "Based on short-window campaign data. Client details omitted under NDA.",
    },
    {
      id: 4,
      category: "paidLeads",
      type: "Paid: Leads",
      title: "Meta Ads — Lead Generation",
      description:
        "Generated high-intent leads through instant forms and conversion-focused Meta advertising creatives.",
      metaInsights: {
        leads: "52",
        perMetaLeads: "$0.30",
        amountSpent: "$18.60",
        duration: "6 days",
        targetAge: "18–34 years",
        insightImages: [
          "/project/project4.png",
          "/project/project44.png",
          "/project/project444.png",
        ],
        detailedMetrics: {
          topAgeGroup: "18–54 years",
          topGender: "51% Female",
          location: "Nepal",
        },
      },
      timeline: "6 days",
      services: [
        "Instant Forms & Message Setup",
        "CPL Optimization",
        "Ad Creative Testing",
        "Lead Reporting",
      ],
      note: "Based on verified campaign metrics within a defined sprint window. Client details kept confidential.",
    },
  ];

  const getSummaryStats = (project: (typeof projects)[number]) => {
    if (project.category === "paid") {
      return [
        { label: "Conversations", value: project.metaInsights.messagingConversations },
        { label: "CPM", value: project.metaInsights.cpm },
        { label: "Spent", value: project.metaInsights.amountSpent },
        { label: "Duration", value: project.metaInsights.days },
        { label: "Target Age", value: project.metaInsights.age },
      ];
    }
    if (project.category === "paidEngagement") {
      return [
        { label: "Reach", value: project.metaInsights.reach },
        { label: "CPR", value: project.metaInsights.cpr },
        { label: "Spent", value: project.metaInsights.amountSpent },
        { label: "Age", value: project.metaInsights.age },
        { label: "Audience", value: project.metaInsights.genderSplit },
      ];
    }
    if (project.category === "paidLeads") {
      return [
        { label: "Leads", value: project.metaInsights.leads },
        { label: "Cost / Lead", value: project.metaInsights.perMetaLeads },
        { label: "Spent", value: project.metaInsights.amountSpent },
        { label: "Duration", value: project.metaInsights.duration },
        { label: "Target Age", value: project.metaInsights.targetAge },
      ];
    }
    return [
      { label: "Views", value: project.metaInsights.views },
      { label: "Unique Viewers", value: project.metaInsights.viewers },
      { label: "Interactions", value: project.metaInsights.contentInteraction },
      { label: "Link Clicks", value: project.metaInsights.linkClicks },
      { label: "New Followers", value: project.metaInsights.followers },
    ];
  };

  const filteredProjects =
    selectedCategory === "all"
      ? projects
      : projects.filter((project) => project.category === selectedCategory);

  const selectedProject =
    selectedAnalytics !== null
      ? projects.find((p) => p.id === selectedAnalytics)
      : null;

  return (
    <section
      id="digital-marketing"
      className="py-12 md:py-16 bg-[#FAF8F5] dark:bg-[#0F0F0E] min-h-screen"
    >
      {/* Full-Screen Screenshot Lightbox */}
      {fullScreenImage && (
        <div
          className="fixed inset-0 z-[220] bg-stone-950/95 flex items-center justify-center p-4"
          onClick={() => setFullScreenImage(null)}
        >
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setFullScreenImage(null)}
            aria-label="Close full screen image"
            className="absolute top-4 right-4 text-white hover:bg-white/15"
          >
            <X className="w-5 h-5" />
          </Button>
          <img
            src={fullScreenImage}
            alt="Meta Business Insights Screenshot"
            className="max-w-full max-h-[88vh] object-contain rounded-lg"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}

      {/* Analytics Detail Modal */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-[200] bg-stone-950/65 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setSelectedAnalytics(null)}
        >
          <div
            className="bg-white dark:bg-[#141412] rounded-2xl border border-stone-200 dark:border-stone-800 shadow-2xl max-w-5xl w-full max-h-[88vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 bg-white dark:bg-[#141412] border-b border-stone-200 dark:border-stone-800 px-6 py-5 flex items-start justify-between gap-4 z-10">
              <div>
                <p className="font-mono-num text-xs uppercase tracking-wider text-[#E04D1F] dark:text-[#F06437] mb-1">
                  Meta Business Suite · {selectedProject.type} ·{" "}
                  {selectedProject.timeline}
                </p>
                <h3 className="text-xl sm:text-2xl font-semibold text-stone-950 dark:text-[#F4F1EA]">
                  {selectedProject.title}
                </h3>
              </div>
              <Button
                variant="ghost"
                size="icon-sm"
                onClick={() => setSelectedAnalytics(null)}
                aria-label="Close modal"
              >
                <X className="w-4 h-4" />
              </Button>
            </div>

            <div className="p-6 sm:p-8 space-y-8">
              {/* Primary Metrics */}
              <div>
                <h4 className="font-mono-num text-xs uppercase tracking-wider text-stone-500 dark:text-stone-400 mb-3">
                  Primary Metrics
                </h4>
                <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
                  {getSummaryStats(selectedProject).map((stat, i) => (
                    <div
                      key={i}
                      className="rounded-xl bg-[#FAF8F5] dark:bg-[#191917] border border-stone-200/80 dark:border-stone-800 p-4"
                    >
                      <p className="font-mono-num text-xl sm:text-2xl font-semibold text-stone-950 dark:text-[#F4F1EA]">
                        {stat.value}
                      </p>
                      <p className="text-xs text-stone-500 dark:text-stone-400 mt-1">
                        {stat.label}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Engagement Breakdown (for organic case study) */}
              {selectedProject.category === "organic" && (
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="rounded-xl bg-[#FAF8F5] dark:bg-[#191917] border border-stone-200/80 dark:border-stone-800 p-5 space-y-3">
                    <h4 className="font-mono-num text-xs uppercase tracking-wider text-stone-500 dark:text-stone-400">
                      Engagement Breakdown
                    </h4>
                    <div className="grid grid-cols-2 gap-3 text-sm">
                      <div className="flex justify-between py-1.5 border-b border-stone-200/60 dark:border-stone-800">
                        <span className="text-stone-500">Likes</span>
                        <span className="font-mono-num font-semibold">
                          {selectedProject.metaInsights.detailedMetrics.likes}
                        </span>
                      </div>
                      <div className="flex justify-between py-1.5 border-b border-stone-200/60 dark:border-stone-800">
                        <span className="text-stone-500">Comments</span>
                        <span className="font-mono-num font-semibold">
                          {selectedProject.metaInsights.detailedMetrics.comments}
                        </span>
                      </div>
                      <div className="flex justify-between py-1.5 border-b border-stone-200/60 dark:border-stone-800">
                        <span className="text-stone-500">Shares</span>
                        <span className="font-mono-num font-semibold">
                          {selectedProject.metaInsights.detailedMetrics.shares}
                        </span>
                      </div>
                      <div className="flex justify-between py-1.5 border-b border-stone-200/60 dark:border-stone-800">
                        <span className="text-stone-500">Saves</span>
                        <span className="font-mono-num font-semibold">
                          {selectedProject.metaInsights.detailedMetrics.saves}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="rounded-xl bg-[#FAF8F5] dark:bg-[#191917] border border-stone-200/80 dark:border-stone-800 p-5 space-y-3">
                    <h4 className="font-mono-num text-xs uppercase tracking-wider text-stone-500 dark:text-stone-400">
                      Publishing Velocity
                    </h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between py-1 border-b border-stone-200/60 dark:border-stone-800">
                        <span className="text-stone-500">Post Frequency</span>
                        <span className="font-mono-num font-semibold">
                          {selectedProject.metaInsights.detailedMetrics.postFrequency}
                        </span>
                      </div>
                      <div className="flex justify-between py-1 border-b border-stone-200/60 dark:border-stone-800">
                        <span className="text-stone-500">Peak Reach Day</span>
                        <span className="font-semibold">
                          {selectedProject.metaInsights.detailedMetrics.peakReachDay}
                        </span>
                      </div>
                      <div className="flex justify-between py-1">
                        <span className="text-stone-500">Follower Growth</span>
                        <span className="font-mono-num font-semibold text-[#1B6B3A] dark:text-[#38A866]">
                          {selectedProject.metaInsights.detailedMetrics.followerGrowthRate}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Audience Demographics */}
              <div>
                <h4 className="font-mono-num text-xs uppercase tracking-wider text-stone-500 dark:text-stone-400 mb-3">
                  Audience Demographics
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="rounded-xl bg-[#FAF8F5] dark:bg-[#191917] border border-stone-200/80 dark:border-stone-800 p-4">
                    <p className="text-xs text-stone-500 mb-1">Age Group</p>
                    <p className="text-lg font-semibold text-stone-950 dark:text-[#F4F1EA]">
                      {selectedProject.metaInsights.detailedMetrics.topAgeGroup}
                    </p>
                  </div>
                  <div className="rounded-xl bg-[#FAF8F5] dark:bg-[#191917] border border-stone-200/80 dark:border-stone-800 p-4">
                    <p className="text-xs text-stone-500 mb-1">Gender Split</p>
                    <p className="text-lg font-semibold text-stone-950 dark:text-[#F4F1EA]">
                      {selectedProject.metaInsights.detailedMetrics.topGender}
                    </p>
                  </div>
                  <div className="rounded-xl bg-[#FAF8F5] dark:bg-[#191917] border border-stone-200/80 dark:border-stone-800 p-4">
                    <p className="text-xs text-stone-500 mb-1">Primary Location</p>
                    <p className="text-lg font-semibold text-stone-950 dark:text-[#F4F1EA]">
                      {selectedProject.category === "organic"
                        ? selectedProject.metaInsights.detailedMetrics.topLocation
                        : selectedProject.metaInsights.detailedMetrics.location}
                    </p>
                  </div>
                </div>
              </div>

              {/* Screenshots Gallery */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <h4 className="font-mono-num text-xs uppercase tracking-wider text-stone-500 dark:text-stone-400 flex items-center gap-1.5">
                    <TrendingUp className="w-3.5 h-3.5 text-[#E04D1F]" />
                    Verified Insights Screenshots (Click to enlarge)
                  </h4>
                  <span className="font-mono-num text-xs text-stone-400">
                    {selectedProject.metaInsights.insightImages.length} images
                  </span>
                </div>
                <div className="grid sm:grid-cols-3 gap-4">
                  {selectedProject.metaInsights.insightImages.map(
                    (image, index) => (
                      <button
                        key={index}
                        type="button"
                        onClick={() => setFullScreenImage(image)}
                        className="group relative aspect-video rounded-xl overflow-hidden border border-stone-200 dark:border-stone-800 bg-stone-100 dark:bg-stone-900 cursor-pointer text-left"
                      >
                        <img
                          src={image}
                          alt={`${selectedProject.title} Insight ${index + 1}`}
                          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/35 transition-colors flex items-center justify-center">
                          <Eye className="w-5 h-5 text-white opacity-0 group-hover:opacity-100 transition-opacity" />
                        </div>
                      </button>
                    )
                  )}
                </div>
              </div>

              {/* Modal Footer */}
              <div className="pt-5 border-t border-stone-200 dark:border-stone-800 flex flex-wrap gap-3 justify-end">
                <Button
                  variant="outline"
                  onClick={() => setSelectedAnalytics(null)}
                >
                  Close
                </Button>
                <Button
                  onClick={() => openModal("Request Full Analytics Report")}
                  className="bg-[#1B6B3A] hover:bg-[#15552E] text-white"
                >
                  Request Full Report
                  <ExternalLink className="w-4 h-4 ml-1.5" />
                </Button>
              </div>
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
            Digital Marketing Case Studies
          </p>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-[-0.025em] text-stone-950 dark:text-[#F4F1EA]">
            Campaigns measured by{" "}
            <span className="font-serif-display italic font-normal text-[#E04D1F] dark:text-[#F06437]">
              real results.
            </span>
          </h1>
          <p className="text-base sm:text-lg text-stone-600 dark:text-stone-400 leading-relaxed">
            Explore organic growth and paid Meta Ads campaigns backed by
            verified Meta Business Suite metrics.
          </p>
        </div>

        {/* Category Filter */}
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

        {/* Case Studies Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-14">
          {filteredProjects.map((project) => {
            const stats = getSummaryStats(project);
            return (
              <article
                key={project.id}
                className="bg-white dark:bg-[#141412] rounded-2xl border border-stone-200/90 dark:border-stone-800 p-7 flex flex-col justify-between space-y-6"
              >
                <div className="space-y-5">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="font-mono-num text-xs text-[#E04D1F] dark:text-[#F06437] mb-1">
                        {project.type} · {project.timeline}
                      </p>
                      <h2 className="text-xl sm:text-2xl font-semibold tracking-[-0.015em] text-stone-950 dark:text-[#F4F1EA]">
                        {project.title}
                      </h2>
                    </div>
                  </div>

                  <p className="text-sm sm:text-base text-stone-600 dark:text-stone-400 leading-relaxed">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {project.services.map((service, index) => (
                      <span
                        key={index}
                        className="px-2.5 py-1 rounded-md text-xs bg-[#FAF8F5] dark:bg-[#1C1C19] border border-stone-200/80 dark:border-stone-800 text-stone-700 dark:text-stone-300"
                      >
                        {service}
                      </span>
                    ))}
                  </div>

                  {/* Clean Metrics Panel */}
                  <div
                    onClick={() => setSelectedAnalytics(project.id)}
                    className="group cursor-pointer rounded-xl bg-[#FAF8F5] dark:bg-[#191917] border border-stone-200/90 dark:border-stone-800 hover:border-[#E04D1F]/60 dark:hover:border-[#F06437]/60 p-5 transition-colors"
                  >
                    <div className="flex items-center justify-between mb-4">
                      <span className="inline-flex items-center gap-2 text-xs font-semibold text-stone-900 dark:text-stone-100">
                        <BarChart3 className="w-4 h-4 text-[#E04D1F] dark:text-[#F06437]" />
                        Meta Business Insights
                      </span>
                      <span className="font-mono-num text-[11px] text-[#1B6B3A] dark:text-[#38A866]">
                        VERIFIED
                      </span>
                    </div>

                    <div className="grid grid-cols-3 sm:grid-cols-5 gap-3 pb-4 border-b border-stone-200/80 dark:border-stone-800">
                      {stats.map((stat, idx) => (
                        <div key={idx}>
                          <p className="font-mono-num text-sm sm:text-base font-semibold text-stone-950 dark:text-[#F4F1EA]">
                            {stat.value}
                          </p>
                          <p className="text-[11px] text-stone-500 dark:text-stone-400 truncate">
                            {stat.label}
                          </p>
                        </div>
                      ))}
                    </div>

                    <div className="pt-3 flex items-center justify-between text-xs font-medium text-[#E04D1F] dark:text-[#F06437]">
                      <span>View detailed breakdown & screenshots</span>
                      <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                    </div>
                  </div>
                </div>

                <p className="text-xs text-stone-500 dark:text-stone-400 border-l-2 border-stone-300 dark:border-stone-700 pl-3 italic">
                  {project.note}
                </p>
              </article>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="rounded-2xl bg-white dark:bg-[#141412] border border-stone-200/90 dark:border-stone-800 p-8 sm:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-1.5">
            <h3 className="text-2xl font-semibold text-stone-950 dark:text-[#F4F1EA]">
              Ready to scale your campaigns?
            </h3>
            <p className="text-sm sm:text-base text-stone-600 dark:text-stone-400">
              Let’s map out a paid and organic strategy tailored to your goals.
            </p>
          </div>
          <Button
            size="lg"
            onClick={() => openModal("Digital Marketing Consultation")}
            className="bg-[#1B6B3A] hover:bg-[#15552E] text-white flex-shrink-0"
          >
            Get Started Today
            <ArrowRight className="w-4 h-4 ml-1.5" />
          </Button>
        </div>
      </div>
    </section>
  );
}
