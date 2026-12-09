import { Button } from "@/components/ui/button";
import {
  Calendar,
  Clock,
  ArrowLeft,
  Eye,
  MessageCircle,
  ThumbsUp,
  Bookmark,
  ChevronRight,
} from "lucide-react";
import { useState } from "react";

interface BlogDetailProps {
  postId?: number | null;
  onBackClick?: () => void;
  onPostClick?: (postId: number) => void;
}

export function BlogDetail({
  postId = 1,
  onBackClick,
  onPostClick,
}: BlogDetailProps) {
  const [isBookmarked, setIsBookmarked] = useState(false);
  const [isLiked, setIsLiked] = useState(false);
  const [likes, setLikes] = useState(247);

  const authorBio =
    "Digital marketing consultant and visual designer focused on Meta advertising, social strategy, and measurable brand growth.";

  const blogPosts = [
    {
      id: 1,
      title: "10 Digital Marketing Trends That Will Dominate 2025",
      excerpt:
        "Discover the latest trends in digital marketing that will shape the industry this year. From AI-powered campaigns to voice search optimization.",
      content: `
        <p>The digital marketing landscape is evolving at an unprecedented pace, and 2025 promises to bring revolutionary changes that will reshape how businesses connect with their audiences. As we navigate through this dynamic environment, understanding these emerging trends becomes crucial for maintaining competitive advantage.</p>

        <h2 id="ai-personalization">1. AI-Powered Personalization at Scale</h2>
        <p>Artificial Intelligence is no longer a futuristic concept—it's here and transforming how we approach marketing personalization. In 2025, we're seeing AI tools that can analyze customer behavior patterns in real-time, creating hyper-personalized experiences that feel almost telepathic in their accuracy.</p>
        
        <blockquote>
          "The future of marketing isn't about reaching everyone—it's about reaching the right person with the right message at the exact right moment."
        </blockquote>

        <p>Machine learning algorithms are becoming sophisticated enough to predict customer needs before customers themselves realize them. This level of predictive personalization is driving conversion rates up across industries.</p>

        <h2 id="voice-search">2. Voice Search Optimization Revolution</h2>
        <p>With smart speakers and mobile voice assistants now widespread, voice search optimization has moved from nice-to-have to essential. The way people search using voice differs dramatically from text-based queries, requiring a rethink of SEO strategies.</p>

        <h3>Key Voice Search Optimization Strategies:</h3>
        <ul>
          <li>Focus on conversational, long-tail keywords</li>
          <li>Optimize for local "near me" searches</li>
          <li>Create FAQ-style content that answers direct questions</li>
          <li>Implement schema markup for better search understanding</li>
        </ul>

        <h2 id="interactive-content">3. Interactive Content Experiences</h2>
        <p>Static content alone is rarely enough. Modern consumers respond to interactive experiences that provide immediate value:</p>

        <h3>Emerging Interactive Formats:</h3>
        <ul>
          <li>AR/VR product demonstrations</li>
          <li>Interactive infographics and data visualizations</li>
          <li>Gamified learning experiences</li>
          <li>Real-time polling and Q&A sessions</li>
        </ul>

        <h2 id="privacy-first">4. Privacy-First Marketing Strategies</h2>
        <p>As third-party cookies phase out and privacy regulations tighten globally, marketers must pivot to privacy-first strategies. This shift is driving innovation in how we collect, process, and utilize customer data.</p>

        <h3>Privacy-Compliant Approaches:</h3>
        <ul>
          <li>First-party data collection through value exchanges</li>
          <li>Contextual advertising renaissance</li>
          <li>Zero-party data strategies</li>
          <li>Transparent consent management</li>
        </ul>

        <h2 id="micro-influencer">5. Micro-Influencer Partnerships</h2>
        <p>The influencer marketing landscape is maturing, with brands shifting focus from mega-influencers to micro and nano-influencers who offer higher engagement rates and more authentic connections with niche audiences.</p>

        <h2>Conclusion: Preparing for the Future</h2>
        <p>Success in digital marketing requires agility, authenticity, and a clear understanding of evolving consumer behaviors. Start implementing these strategies gradually, testing and iterating based on your audience needs.</p>
      `,
      author: "Amritya",
      authorBio,
      date: "2025-01-15",
      readTime: "8 min read",
      views: 2450,
      comments: 23,
      category: "Trends",
      image:
        "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1000&h=540&fit=crop",
    },
    {
      id: 2,
      title: "How to Increase Your ROI with Advanced PPC Strategies",
      excerpt:
        "Learn proven techniques to maximize your return on investment through strategic pay-per-click advertising campaigns.",
      content: `
        <p>Pay-per-click advertising remains one of the most effective ways to drive immediate traffic and conversions. However, with increasing competition and rising ad costs, maximizing ROI requires structured strategies and careful measurement.</p>

        <h2 id="ppc-roi-fundamentals">Understanding PPC ROI Fundamentals</h2>
        <p>Before diving into advanced tactics, establish a clear view of what ROI means in your PPC campaigns. Return on Investment isn't only about immediate sales—it encompasses lead quality, customer acquisition cost, and repeat value.</p>

        <blockquote>
          "The best PPC campaigns don't just generate clicks—they generate profitable customer relationships that compound over time."
        </blockquote>

        <h2 id="advanced-bidding">Advanced Bidding Strategies</h2>
        <p>Modern ad platforms offer automated bidding options that improve performance when paired with clean conversion data.</p>

        <h3>Smart Bidding Techniques:</h3>
        <ul>
          <li>Target ROAS (Return on Ad Spend) optimization</li>
          <li>Maximize conversions with target CPA</li>
          <li>Enhanced CPC for tightly controlled campaigns</li>
          <li>Conversion value rules by audience segment</li>
        </ul>

        <h2 id="audience-targeting">Audience Segmentation and Targeting</h2>
        <p>Effective targeting goes beyond broad demographics, combining intent signals, custom audiences, and retargeting windows.</p>

        <h2 id="landing-page-optimization">Landing Page Optimization</h2>
        <p>Your landing page is where conversions happen. Message match, clear hierarchy, and fast load times can dramatically improve conversion rates.</p>

        <h2 id="performance-analysis">Performance Analysis and Optimization</h2>
        <p>Consistent weekly reviews of cost per result, frequency, and creative fatigue keep budgets focused on winning ad sets.</p>

        <h2 id="ppc-conclusion">Conclusion</h2>
        <p>Strong PPC performance comes from disciplined testing, creative iteration, and clear alignment between ad promise and landing experience.</p>
      `,
      author: "Amritya",
      authorBio,
      date: "2025-01-12",
      readTime: "12 min read",
      views: 1890,
      comments: 31,
      category: "PPC",
      image:
        "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1000&h=540&fit=crop",
    },
    {
      id: 3,
      title: "The Complete Guide to SEO Content Strategy",
      excerpt:
        "Master the art of creating content that ranks high on search engines while providing genuine value to your audience.",
      content: `
        <p>Search Engine Optimization has evolved far beyond keyword stuffing and meta tags. Today's SEO requires a holistic approach that combines technical clarity, content depth, and genuine user utility.</p>

        <h2 id="modern-seo">Understanding Modern SEO</h2>
        <p>Modern SEO is about creating content that answers real search intent while remaining easy for search engines to crawl and structure.</p>

        <blockquote>
          "The best SEO strategy is to create content so useful that people naturally reference and share it."
        </blockquote>

        <h2 id="keyword-research">Keyword Research and Intent Mapping</h2>
        <p>Effective keyword research goes beyond raw search volume—understanding informational, navigational, and commercial intent ensures you attract the right visitors.</p>

        <h3>Core Keyword Research Steps:</h3>
        <ul>
          <li>Semantic topic clustering</li>
          <li>Competitor content gap review</li>
          <li>Long-tail question mining</li>
          <li>Search intent verification</li>
        </ul>

        <h2 id="content-structure">Content Structure and Optimization</h2>
        <p>Clear headings, scannable sections, and thoughtful internal links help readers and search engines navigate your insights effortlessly.</p>

        <h2 id="technical-seo">Technical SEO Fundamentals</h2>
        <p>Fast page speeds, mobile usability, clean metadata, and logical URL structure form the foundation every content strategy relies on.</p>

        <h2 id="link-building">Content Promotion and Authority</h2>
        <p>Publishing is only half the work—sharing insights across relevant communities and earning credible citations steadily grows domain authority.</p>

        <h2 id="seo-conclusion">Conclusion</h2>
        <p>Sustainable SEO comes from consistency, clarity, and solving real reader problems better than generic summaries.</p>
      `,
      author: "Amritya",
      authorBio,
      date: "2025-01-08",
      readTime: "15 min read",
      views: 3200,
      comments: 45,
      category: "SEO",
      image:
        "https://images.unsplash.com/photo-1432888622747-4eb9a8efeb07?w=1000&h=540&fit=crop",
    },
    {
      id: 4,
      title: "Social Media Marketing: Building Authentic Connections",
      excerpt:
        "Explore strategies for creating meaningful relationships with your audience across all social media platforms.",
      content: `
        <p>Social media marketing has evolved from one-way broadcasting into ongoing community building. Growth depends on visual consistency, relevance, and genuine audience interaction.</p>

        <h2 id="authenticity-imperative">The Authenticity Imperative</h2>
        <p>Audiences recognize generic templates immediately. Brands that stand out speak clearly, share real work, and respond thoughtfully.</p>

        <blockquote>
          "Effective social media isn't about shouting louder—it's about showing up consistently with something worth seeing."
        </blockquote>

        <h2 id="platform-strategies">Platform-Specific Formats</h2>
        <ul>
          <li>Instagram & Facebook: Visual storytelling, carousels, and short-form reels</li>
          <li>LinkedIn: Case studies, process breakdowns, and industry insights</li>
          <li>Community channels: Direct replies, polls, and timely follow-up</li>
        </ul>

        <h2 id="content-creation">Content Mix & Cadence</h2>
        <p>Balancing educational, behind-the-scenes, and promotional posts keeps followers engaged without causing offer fatigue.</p>

        <h2 id="social-analytics">Measuring What Works</h2>
        <p>Tracking saves, shares, watch time, and link clicks reveals which topics genuinely resonate rather than relying on vanity likes alone.</p>

        <h2 id="social-conclusion">Conclusion</h2>
        <p>Consistent creative craft paired with steady audience feedback turns social channels into dependable growth assets.</p>
      `,
      author: "Amritya",
      authorBio,
      date: "2025-01-05",
      readTime: "10 min read",
      views: 1560,
      comments: 19,
      category: "Social Media",
      image:
        "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=1000&h=540&fit=crop",
    },
    {
      id: 5,
      title: "Email Marketing Automation That Actually Converts",
      excerpt:
        "Discover how to set up email sequences that nurture leads and turn prospects into loyal customers.",
      content: `
        <p>Email marketing remains one of the highest-leverage channels because you own the relationship directly—free from sudden algorithm shifts.</p>

        <h2 id="email-automation-foundation">The Foundation of Email Automation</h2>
        <p>Effective flows start with clear segmentation: sending relevant follow-ups based on what a subscriber actually asked for or viewed.</p>

        <blockquote>
          "The most effective emails don't feel automated—they feel like timely, helpful notes from someone who understands your problem."
        </blockquote>

        <h2 id="email-sequences">Core Sequences That Work</h2>
        <ul>
          <li>Welcome series introducing your approach and best resources</li>
          <li>Lead-nurture follow-ups answering common buyer questions</li>
          <li>Post-inquiry check-ins with clear next steps</li>
        </ul>

        <h2 id="email-testing">Continuous Refinement</h2>
        <p>Testing subject clarity, concise copy, and single clear calls to action steadily lifts open and reply rates.</p>

        <h2 id="email-conclusion">Conclusion</h2>
        <p>Keep every automated sequence focused on clarity and usefulness, and conversions follow naturally.</p>
      `,
      author: "Amritya",
      authorBio,
      date: "2025-01-02",
      readTime: "11 min read",
      views: 2100,
      comments: 28,
      category: "Email Marketing",
      image:
        "https://images.unsplash.com/photo-1596526131083-e8c633c948d2?w=1000&h=540&fit=crop",
    },
    {
      id: 6,
      title: "Analytics Deep Dive: Measuring What Really Matters",
      excerpt:
        "Learn to identify and track the metrics that actually impact your business growth and revenue.",
      content: `
        <p>In an era of endless dashboards, the real challenge isn't collecting numbers—it's isolating the few metrics that guide smart decisions.</p>

        <h2 id="vanity-metrics">Beyond Vanity Metrics</h2>
        <p>Raw impressions look impressive in reports, yet cost per qualified lead, click-through rate, and conversion rate tell the true story of campaign health.</p>

        <blockquote>
          "If a metric doesn't change what you do next Monday morning, it's probably noise."
        </blockquote>

        <h2 id="kpi-indicators">Metrics Worth Tracking</h2>
        <ul>
          <li>Cost per qualified conversation or lead</li>
          <li>Click-through rate (CTR) across ad creatives</li>
          <li>Watch time and saves on organic video content</li>
          <li>Conversion rate from inquiry to client</li>
        </ul>

        <h2 id="analytics-conclusion">Conclusion</h2>
        <p>Clean tracking turns marketing from guesswork into an iterative, measurable craft.</p>
      `,
      author: "Amritya",
      authorBio,
      date: "2024-12-28",
      readTime: "14 min read",
      views: 1750,
      comments: 22,
      category: "Analytics",
      image:
        "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1000&h=540&fit=crop",
    },
  ];

  const currentPost =
    blogPosts.find((post) => post.id === postId) || blogPosts[0];

  const handleLike = () => {
    setIsLiked(!isLiked);
    setLikes((prev) => (isLiked ? prev - 1 : prev + 1));
  };

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const headerOffset = 96;
      const offsetPosition =
        element.getBoundingClientRect().top + window.pageYOffset - headerOffset;
      window.scrollTo({ top: offsetPosition, behavior: "smooth" });
    }
  };

  const tocMap: Record<number, { id: string; title: string }[]> = {
    1: [
      { id: "ai-personalization", title: "1. AI Personalization" },
      { id: "voice-search", title: "2. Voice Search" },
      { id: "interactive-content", title: "3. Interactive Content" },
      { id: "privacy-first", title: "4. Privacy-First Marketing" },
      { id: "micro-influencer", title: "5. Micro-Influencers" },
    ],
    2: [
      { id: "ppc-roi-fundamentals", title: "PPC ROI Fundamentals" },
      { id: "advanced-bidding", title: "Advanced Bidding" },
      { id: "audience-targeting", title: "Audience Targeting" },
      { id: "landing-page-optimization", title: "Landing Page Optimization" },
      { id: "ppc-conclusion", title: "Conclusion" },
    ],
    3: [
      { id: "modern-seo", title: "Modern SEO" },
      { id: "keyword-research", title: "Keyword Research" },
      { id: "content-structure", title: "Content Structure" },
      { id: "technical-seo", title: "Technical Fundamentals" },
      { id: "seo-conclusion", title: "Conclusion" },
    ],
    4: [
      { id: "authenticity-imperative", title: "The Authenticity Imperative" },
      { id: "platform-strategies", title: "Platform Formats" },
      { id: "content-creation", title: "Content Mix & Cadence" },
      { id: "social-analytics", title: "Measuring What Works" },
      { id: "social-conclusion", title: "Conclusion" },
    ],
    5: [
      { id: "email-automation-foundation", title: "Automation Foundation" },
      { id: "email-sequences", title: "Core Sequences" },
      { id: "email-testing", title: "Continuous Refinement" },
      { id: "email-conclusion", title: "Conclusion" },
    ],
    6: [
      { id: "vanity-metrics", title: "Beyond Vanity Metrics" },
      { id: "kpi-indicators", title: "Metrics Worth Tracking" },
      { id: "analytics-conclusion", title: "Conclusion" },
    ],
  };

  const tocItems = tocMap[currentPost.id] || [];
  const relatedPosts = blogPosts
    .filter((post) => post.id !== currentPost.id)
    .slice(0, 3);

  return (
    <div className="min-h-screen bg-[#FAF8F5] dark:bg-[#0F0F0E] py-10 md:py-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Breadcrumb */}
        <div className="flex items-center gap-3 mb-8">
          <Button
            variant="outline"
            size="sm"
            onClick={() => onBackClick?.()}
            className="rounded-lg border-stone-300 dark:border-stone-700"
          >
            <ArrowLeft className="w-4 h-4 mr-1.5" />
            Back
          </Button>
          <nav className="flex items-center text-xs sm:text-sm text-stone-500 dark:text-stone-400">
            <button
              type="button"
              onClick={() => onBackClick?.()}
              className="hover:text-[#E04D1F] dark:hover:text-[#F06437] cursor-pointer"
            >
              Journal
            </button>
            <ChevronRight className="w-3.5 h-3.5 mx-1.5" />
            <span className="text-stone-900 dark:text-stone-100 font-medium">
              {currentPost.category}
            </span>
          </nav>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Article Column */}
          <article className="lg:col-span-8 min-w-0 space-y-8">
            <header className="bg-white dark:bg-[#141412] rounded-2xl border border-stone-200/90 dark:border-stone-800 overflow-hidden">
              <div className="aspect-[16/9] overflow-hidden bg-stone-200 dark:bg-stone-800">
                <img
                  src={currentPost.image}
                  alt={currentPost.title}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="p-7 sm:p-10 space-y-6">
                <div className="flex flex-wrap items-center gap-3 text-xs font-mono-num text-stone-500 dark:text-stone-400">
                  <span className="text-[#E04D1F] dark:text-[#F06437] font-medium uppercase">
                    {currentPost.category}
                  </span>
                  <span>·</span>
                  <span className="inline-flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5" />
                    {new Date(currentPost.date).toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                      year: "numeric",
                    })}
                  </span>
                  <span>·</span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" />
                    {currentPost.readTime}
                  </span>
                  <span>·</span>
                  <span className="inline-flex items-center gap-1">
                    <Eye className="w-3.5 h-3.5" />
                    {currentPost.views.toLocaleString()}
                  </span>
                </div>

                <h1 className="text-3xl sm:text-4xl font-semibold tracking-[-0.025em] leading-[1.15] text-stone-950 dark:text-[#F4F1EA]">
                  {currentPost.title}
                </h1>

                <div className="pt-5 border-t border-stone-200/80 dark:border-stone-800 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-[#F4EFE8] dark:bg-stone-800 border border-stone-200 dark:border-stone-700 overflow-hidden flex-shrink-0">
                      <img
                        src="/hero.png"
                        alt={currentPost.author}
                        className="w-full h-full object-cover object-top"
                      />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-stone-900 dark:text-stone-100">
                        {currentPost.author}
                      </p>
                      <p className="text-xs text-stone-500 dark:text-stone-400">
                        Digital Marketing Consultant
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-1">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={handleLike}
                      className={
                        isLiked
                          ? "text-[#E04D1F]"
                          : "text-stone-600 dark:text-stone-400"
                      }
                    >
                      <ThumbsUp
                        className={`w-4 h-4 mr-1.5 ${isLiked ? "fill-current" : ""}`}
                      />
                      {likes}
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="text-stone-600 dark:text-stone-400"
                    >
                      <MessageCircle className="w-4 h-4 mr-1.5" />
                      {currentPost.comments}
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon-sm"
                      onClick={() => setIsBookmarked(!isBookmarked)}
                      aria-label="Bookmark article"
                      className={
                        isBookmarked
                          ? "text-amber-500"
                          : "text-stone-600 dark:text-stone-400"
                      }
                    >
                      <Bookmark
                        className={`w-4 h-4 ${isBookmarked ? "fill-current" : ""}`}
                      />
                    </Button>
                  </div>
                </div>
              </div>
            </header>

            <div className="bg-white dark:bg-[#141412] rounded-2xl border border-stone-200/90 dark:border-stone-800 p-7 sm:p-10">
              <div
                className="prose max-w-none"
                dangerouslySetInnerHTML={{ __html: currentPost.content }}
              />
            </div>

            <div className="bg-white dark:bg-[#141412] rounded-2xl border border-stone-200/90 dark:border-stone-800 p-7 flex items-start gap-5">
              <div className="w-14 h-14 rounded-full bg-[#F4EFE8] dark:bg-stone-800 border border-stone-200 dark:border-stone-700 overflow-hidden flex-shrink-0">
                <img
                  src="/hero.png"
                  alt={currentPost.author}
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div>
                <p className="font-mono-num text-xs uppercase tracking-wider text-stone-400 mb-1">
                  Written by
                </p>
                <h3 className="text-lg font-semibold text-stone-950 dark:text-[#F4F1EA] mb-1">
                  {currentPost.author}
                </h3>
                <p className="text-sm text-stone-600 dark:text-stone-400 leading-relaxed">
                  {currentPost.authorBio}
                </p>
              </div>
            </div>
          </article>

          {/* Sidebar */}
          <aside className="lg:col-span-4 min-w-0">
            <div className="sticky top-24 space-y-6">
              {tocItems.length > 0 && (
                <div className="bg-white dark:bg-[#141412] rounded-2xl border border-stone-200/90 dark:border-stone-800 p-6">
                  <p className="font-mono-num text-xs uppercase tracking-wider text-stone-400 mb-4">
                    In This Article
                  </p>
                  <nav className="space-y-1.5">
                    {tocItems.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => scrollToSection(item.id)}
                        className="block w-full text-left text-sm text-stone-600 dark:text-stone-400 hover:text-[#E04D1F] dark:hover:text-[#F06437] transition-colors py-1 cursor-pointer"
                      >
                        {item.title}
                      </button>
                    ))}
                  </nav>
                </div>
              )}

              <div className="bg-white dark:bg-[#141412] rounded-2xl border border-stone-200/90 dark:border-stone-800 p-6">
                <p className="font-mono-num text-xs uppercase tracking-wider text-stone-400 mb-4">
                  More Articles
                </p>
                <div className="divide-y divide-stone-200/80 dark:divide-stone-800">
                  {relatedPosts.map((post) => (
                    <article
                      key={post.id}
                      onClick={() => onPostClick?.(post.id)}
                      className="group cursor-pointer py-3.5 first:pt-0 last:pb-0"
                    >
                      <span className="font-mono-num text-[11px] uppercase text-[#E04D1F] dark:text-[#F06437]">
                        {post.category}
                      </span>
                      <h4 className="text-sm font-semibold text-stone-900 dark:text-stone-100 group-hover:text-[#E04D1F] dark:group-hover:text-[#F06437] transition-colors mt-0.5 line-clamp-2">
                        {post.title}
                      </h4>
                      <span className="text-xs font-mono-num text-stone-500 dark:text-stone-400 mt-1 block">
                        {post.readTime}
                      </span>
                    </article>
                  ))}
                </div>

                <Button
                  variant="outline"
                  size="sm"
                  className="w-full mt-5 rounded-lg border-stone-300 dark:border-stone-700"
                  onClick={() => onBackClick?.()}
                >
                  View All Articles
                </Button>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
