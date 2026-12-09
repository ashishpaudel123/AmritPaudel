import { Button } from "@/components/ui/button";
import { ArrowRight, Search, X } from "lucide-react";
import { useState, useMemo, useEffect } from "react";

interface BlogSectionProps {
  onPostClick?: (postId: number) => void;
}

const blogPosts = [
  {
    id: 1,
    title: "10 Digital Marketing Trends That Will Dominate 2025",
    excerpt:
      "Discover the latest trends in digital marketing that will shape the industry this year. From AI-powered campaigns to voice search optimization.",
    author: "Amritya",
    date: "2025-01-15",
    readTime: "8 min read",
    category: "Trends",
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=900&h=540&fit=crop",
    featured: true,
  },
  {
    id: 2,
    title: "How to Increase Your ROI with Advanced PPC Strategies",
    excerpt:
      "Learn proven techniques to maximize your return on investment through strategic pay-per-click advertising campaigns.",
    author: "Amritya",
    date: "2025-01-12",
    readTime: "12 min read",
    category: "PPC",
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=380&fit=crop",
    featured: false,
  },
  {
    id: 3,
    title: "The Complete Guide to SEO Content Strategy",
    excerpt:
      "Master the art of creating content that ranks high on search engines while providing genuine value to your audience.",
    author: "Amritya",
    date: "2025-01-08",
    readTime: "15 min read",
    category: "SEO",
    image:
      "https://images.unsplash.com/photo-1432888622747-4eb9a8efeb07?w=600&h=380&fit=crop",
    featured: false,
  },
  {
    id: 4,
    title: "Social Media Marketing: Building Authentic Connections",
    excerpt:
      "Explore strategies for creating meaningful relationships with your audience across all social media platforms.",
    author: "Amritya",
    date: "2025-01-05",
    readTime: "10 min read",
    category: "Social Media",
    image:
      "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=600&h=380&fit=crop",
    featured: false,
  },
  {
    id: 5,
    title: "Email Marketing Automation That Actually Converts",
    excerpt:
      "Discover how to set up email sequences that nurture leads and turn prospects into loyal customers.",
    author: "Amritya",
    date: "2025-01-02",
    readTime: "11 min read",
    category: "Email Marketing",
    image:
      "https://images.unsplash.com/photo-1596526131083-e8c633c948d2?w=600&h=380&fit=crop",
    featured: false,
  },
  {
    id: 6,
    title: "Analytics Deep Dive: Measuring What Really Matters",
    excerpt:
      "Learn to identify and track the metrics that actually impact your business growth and revenue.",
    author: "Amritya",
    date: "2024-12-28",
    readTime: "14 min read",
    category: "Analytics",
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=380&fit=crop",
    featured: false,
  },
];

export function BlogSection({ onPostClick }: BlogSectionProps = {}) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All Posts");
  const [visiblePosts, setVisiblePosts] = useState(6);

  useEffect(() => {
    setVisiblePosts(6);
  }, [searchQuery, selectedCategory]);

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    blogPosts.forEach((post) => {
      counts[post.category] = (counts[post.category] || 0) + 1;
    });
    return counts;
  }, []);

  const categories = [
    { name: "All Posts", count: blogPosts.length },
    { name: "Trends", count: categoryCounts["Trends"] || 0 },
    { name: "SEO", count: categoryCounts["SEO"] || 0 },
    { name: "PPC", count: categoryCounts["PPC"] || 0 },
    { name: "Social Media", count: categoryCounts["Social Media"] || 0 },
    { name: "Email Marketing", count: categoryCounts["Email Marketing"] || 0 },
    { name: "Analytics", count: categoryCounts["Analytics"] || 0 },
  ];

  const filteredPosts = useMemo(() => {
    return blogPosts.filter((post) => {
      const matchesSearch =
        searchQuery.trim() === "" ||
        post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        post.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
        post.category.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesCategory =
        selectedCategory === "All Posts" || post.category === selectedCategory;

      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, selectedCategory]);

  const isDefaultView =
    searchQuery.trim() === "" && selectedCategory === "All Posts";
  const featuredPost = isDefaultView
    ? filteredPosts.find((p) => p.featured)
    : undefined;
  const gridPosts = featuredPost
    ? filteredPosts.filter((p) => p.id !== featuredPost.id)
    : filteredPosts;

  const displayedPosts = gridPosts.slice(0, visiblePosts);
  const hasMorePosts = gridPosts.length > visiblePosts;

  const clearSearch = () => {
    setSearchQuery("");
    setSelectedCategory("All Posts");
  };

  return (
    <section
      id="blog"
      className="py-20 md:py-28 bg-white dark:bg-[#141412] border-t border-stone-200/80 dark:border-stone-800/80"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div
          className="grid lg:grid-cols-12 gap-6 lg:gap-12 items-end mb-12"
          data-aos="fade-up"
        >
          <div className="lg:col-span-7 space-y-3">
            <p className="font-mono-num text-xs uppercase tracking-widest text-[#E04D1F] dark:text-[#F06437]">
              05 / Journal & Insights
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold tracking-[-0.025em] leading-[1.12] text-stone-950 dark:text-[#F4F1EA]">
              Notes on marketing,{" "}
              <span className="font-serif-display italic font-normal text-[#E04D1F] dark:text-[#F06437]">
                strategy & growth.
              </span>
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-base text-stone-600 dark:text-stone-400 leading-relaxed">
              Practical guides on paid media, SEO content structure, and
              measuring the metrics that actually move the needle.
            </p>
          </div>
        </div>

        {/* Search & Filter Row */}
        <div
          className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-8 mb-10 border-b border-stone-200/80 dark:border-stone-800/80"
          data-aos="fade-up"
          data-aos-delay="60"
        >
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => {
              const active = selectedCategory === category.name;
              return (
                <button
                  key={category.name}
                  type="button"
                  onClick={() => setSelectedCategory(category.name)}
                  className={`px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                    active
                      ? "bg-stone-950 text-white dark:bg-[#F4F1EA] dark:text-stone-950"
                      : "bg-[#FAF8F5] dark:bg-[#1C1C19] text-stone-600 dark:text-stone-300 border border-stone-200 dark:border-stone-800 hover:border-stone-400 dark:hover:border-stone-600"
                  }`}
                >
                  {category.name}
                  {category.name !== "All Posts" && (
                    <span className="ml-1.5 opacity-65 font-mono-num text-[11px]">
                      {category.count}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-72">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400 w-4 h-4" />
            <input
              type="text"
              placeholder="Search articles..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-9 py-2 text-sm bg-[#FAF8F5] dark:bg-[#1C1C19] border border-stone-200 dark:border-stone-800 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#E04D1F]/40 focus:border-[#E04D1F] text-stone-900 dark:text-stone-100 placeholder-stone-400"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-700 dark:hover:text-stone-200 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Empty State */}
        {filteredPosts.length === 0 && (
          <div className="text-center py-16 rounded-2xl bg-[#FAF8F5] dark:bg-[#191917] border border-stone-200 dark:border-stone-800">
            <Search className="w-10 h-10 mx-auto text-stone-400 mb-4" />
            <h3 className="text-xl font-semibold text-stone-900 dark:text-stone-100 mb-2">
              No articles match your filter
            </h3>
            <p className="text-sm text-stone-600 dark:text-stone-400 mb-6">
              Try a different keyword or reset the category filter.
            </p>
            <Button onClick={clearSearch} variant="outline">
              Reset Filters
            </Button>
          </div>
        )}

        {/* Featured Editorial Lead Article */}
        {featuredPost && (
          <article
            onClick={() => onPostClick?.(featuredPost.id)}
            data-aos="fade-up"
            className="group cursor-pointer grid lg:grid-cols-12 gap-0 rounded-2xl overflow-hidden bg-[#FAF8F5] dark:bg-[#191917] border border-stone-200/90 dark:border-stone-800 hover:border-stone-400 dark:hover:border-stone-600 transition-colors mb-10"
          >
            <div className="lg:col-span-6 aspect-[16/10] lg:aspect-auto overflow-hidden bg-stone-200 dark:bg-stone-800">
              <img
                loading="lazy"
                src={featuredPost.image}
                alt={featuredPost.title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
            </div>
            <div className="lg:col-span-6 p-7 sm:p-10 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <div className="flex items-center gap-3 text-xs font-mono-num text-stone-500 dark:text-stone-400">
                  <span className="text-[#E04D1F] dark:text-[#F06437] font-medium uppercase">
                    Featured · {featuredPost.category}
                  </span>
                  <span>·</span>
                  <span>{featuredPost.readTime}</span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-semibold tracking-[-0.02em] leading-snug text-stone-950 dark:text-[#F4F1EA] group-hover:text-[#E04D1F] dark:group-hover:text-[#F06437] transition-colors">
                  {featuredPost.title}
                </h3>
                <p className="text-sm sm:text-base text-stone-600 dark:text-stone-400 leading-relaxed">
                  {featuredPost.excerpt}
                </p>
              </div>
              <div className="pt-4 border-t border-stone-200/80 dark:border-stone-800 flex items-center justify-between">
                <span className="text-xs font-mono-num text-stone-500 dark:text-stone-400">
                  {new Date(featuredPost.date).toLocaleDateString("en-US", {
                    month: "short",
                    day: "numeric",
                    year: "numeric",
                  })}
                </span>
                <span className="inline-flex items-center gap-1.5 text-sm font-medium text-stone-900 dark:text-stone-100 group-hover:text-[#E04D1F] dark:group-hover:text-[#F06437] transition-colors">
                  Read article
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                </span>
              </div>
            </div>
          </article>
        )}

        {/* Articles Grid */}
        {displayedPosts.length > 0 && (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-7">
            {displayedPosts.map((post, index) => (
              <article
                key={post.id}
                onClick={() => onPostClick?.(post.id)}
                data-aos="fade-up"
                data-aos-delay={(index % 3) * 70}
                className="group cursor-pointer flex flex-col justify-between rounded-2xl overflow-hidden bg-[#FAF8F5] dark:bg-[#191917] border border-stone-200/90 dark:border-stone-800 hover:border-stone-400 dark:hover:border-stone-600 transition-colors"
              >
                <div>
                  <div className="aspect-[16/10] overflow-hidden bg-stone-200 dark:bg-stone-800 border-b border-stone-200/80 dark:border-stone-800">
                    <img
                      loading="lazy"
                      src={post.image}
                      alt={post.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="p-6 space-y-3">
                    <div className="flex items-center gap-2.5 text-xs font-mono-num text-stone-500 dark:text-stone-400">
                      <span className="text-[#E04D1F] dark:text-[#F06437] font-medium uppercase">
                        {post.category}
                      </span>
                      <span>·</span>
                      <span>{post.readTime}</span>
                    </div>
                    <h3 className="text-lg sm:text-xl font-semibold tracking-[-0.015em] leading-snug text-stone-950 dark:text-[#F4F1EA] group-hover:text-[#E04D1F] dark:group-hover:text-[#F06437] transition-colors">
                      {post.title}
                    </h3>
                    <p className="text-sm text-stone-600 dark:text-stone-400 leading-relaxed line-clamp-3">
                      {post.excerpt}
                    </p>
                  </div>
                </div>

                <div className="px-6 py-4 border-t border-stone-200/80 dark:border-stone-800 flex items-center justify-between">
                  <span className="text-xs font-mono-num text-stone-500 dark:text-stone-400">
                    {new Date(post.date).toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                      year: "numeric",
                    })}
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-stone-900 dark:text-stone-100 group-hover:text-[#E04D1F] dark:group-hover:text-[#F06437] transition-colors">
                    Read
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </div>
              </article>
            ))}
          </div>
        )}

        {hasMorePosts && (
          <div className="mt-12 text-center">
            <Button
              size="lg"
              variant="outline"
              onClick={() => setVisiblePosts((prev) => prev + 6)}
              className="rounded-lg border-stone-300 dark:border-stone-700"
            >
              Load More Articles
              <ArrowRight className="w-4 h-4 ml-1" />
            </Button>
          </div>
        )}
      </div>
    </section>
  );
}
