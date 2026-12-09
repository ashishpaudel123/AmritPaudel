import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import {
  Search,
  MousePointer,
  Users,
  Mail,
  PenTool,
  BarChart,
  FileText,
  PackageSearch,
  Palette,
  Megaphone,
} from "lucide-react";
import type { PortfolioCategory } from "@/components/portfolio-section";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const services = [
  {
    id: 1,
    icon: PenTool,
    route: "#services",
    slug: "graphics-design",
    title: "Graphics Design",
    description:
      "Visually compelling designs that sharpen brand identity and engage audiences across digital and print.",
    features: [
      "Social Media & Campaign Creatives",
      "Print & Digital Marketing Assets",
      "Brand Identity Systems",
    ],
    price: "Starting at $800/mo",
  },
  {
    id: 2,
    icon: MousePointer,
    route: "#services",
    slug: "digital-marketing",
    title: "Meta Ads",
    description:
      "Targeted paid social campaigns built to lower acquisition cost, generate qualified leads, and maximize ROAS.",
    features: [
      "High-Converting Ad Creative Design",
      "Audience Research & Segmentation",
      "Campaign Setup, Testing & Scaling",
    ],
    price: "Starting at $800/mo",
  },
  {
    id: 3,
    icon: PackageSearch,
    route: "#services",
    slug: "digital-growth-package",
    title: "Digital Growth Package",
    description:
      "An all-in-one partnership combining design, paid media, content strategy, and community handling.",
    features: [
      "Full Graphic Design Suite",
      "Paid Advertising Management",
      "Content Strategy & Copywriting",
      "Audience Engagement & Inbox Handling",
    ],
    price: "Starting at $900/mo",
  },
  {
    id: 4,
    icon: Users,
    route: "#services",
    slug: "social-media-marketing",
    title: "Social Media Marketing",
    description:
      "Consistent content calendars and organic growth strategies that build lasting brand presence.",
    features: [
      "Social Media Strategy & Planning",
      "Content Creation & Page Management",
      "Influencer & Creator Collaborations",
      "Community Management & Support",
    ],
    price: "Starting at $600/mo",
  },
  {
    id: 5,
    icon: Mail,
    route: "#services",
    slug: "strategic-marketing-consultation",
    title: "Strategic Consultation",
    description:
      "Hands-on marketing audits and tailored roadmaps to clarify positioning, channels, and growth priorities.",
    features: [
      "Comprehensive Marketing Audits",
      "Channel & Funnel Diagnostics",
      "Custom Growth Action Plans",
      "Ongoing Advisory & Reviews",
    ],
    price: "Starting at $400/mo",
  },
  {
    id: 6,
    icon: Search,
    route: "#services",
    slug: "seo-services",
    title: "SEO Optimization",
    description:
      "Search visibility built on keyword intent, clean on-page architecture, and steady organic authority.",
    features: [
      "Keyword Research & Intent Mapping",
      "Technical SEO & Site Health",
      "On-Page Structure & Internal Links",
      "Off-Page Authority & Backlinks",
    ],
    price: "Starting at $300/mo",
  },
  {
    id: 7,
    icon: Palette,
    route: "#services",
    slug: "logo-design",
    title: "Logo Design",
    description:
      "Distinctive, versatile brand marks crafted from concept exploration through production-ready delivery.",
    features: [
      "Concept Exploration & Sketches",
      "Refined Vector Mark Development",
      "Typography & Color Pairing",
      "Complete Brand File Variations",
    ],
    price: "Starting at $300",
  },
  {
    id: 8,
    icon: BarChart,
    route: "#services",
    slug: "analytics-reporting",
    title: "Analytics & Reporting",
    description:
      "Clear performance tracking and custom reporting so every marketing decision is grounded in data.",
    features: [
      "Google Analytics Setup",
      "Conversion & Event Tracking",
      "Custom Performance Dashboards",
      "Monthly Insights & Reporting",
    ],
    price: "Starting at $250/mo",
  },
  {
    id: 9,
    icon: FileText,
    route: "#services",
    slug: "content-strategy-writing",
    title: "Content Strategy & Writing",
    description:
      "Cohesive storytelling and conversion-minded copy across blogs, social channels, and campaigns.",
    features: [
      "Editorial Calendar Planning",
      "Search-Optimized Blog Writing",
      "Social & Campaign Copywriting",
      "Brand Voice & Messaging",
    ],
    price: "Starting at $300",
  },
];

export const portfolioCategories = [
  {
    id: 1,
    index: "01",
    title: "Digital Marketing",
    tagline: "Campaigns measured by leads, reach & efficiency.",
    description:
      "Case studies backed by verified Meta Business Suite insights—showing real campaign metrics, audience breakdowns, and conversion outcomes.",
    icon: Megaphone,
    previewImage: "/project/project1.png",
    features: [
      "Organic Growth Campaigns",
      "Meta Ads Performance",
      "Lead Generation Funnels",
      "Brand Awareness Strategies",
    ],
    ctaLabel: "View 4 Case Studies",
    action: "digital-marketing" as PortfolioCategory,
  },
  {
    id: 2,
    index: "02",
    title: "Graphics Design",
    tagline: "Visual systems crafted to stop the scroll.",
    description:
      "Selected social creatives, recruitment campaigns, consultancy branding, and festive visual series designed for real client audiences.",
    icon: Palette,
    previewImage: "/hiring/1.png",
    features: [
      "Consultancy & Corporate Creatives",
      "Recruitment Campaign Posters",
      "Festival & Cultural Series",
      "Social Media Visual Systems",
    ],
    ctaLabel: "Browse Design Gallery",
    action: "graphics-design" as PortfolioCategory,
  },
];

export const testimonials = [
  {
    id: 1,
    name: "Tushant Adhikari",
    position: "Reservation Manager",
    company: "Makalu Adventure",
    avatar: "TA",
    rating: 4,
    text: "We worked with him on social media marketing and graphic designs for Makalu Adventure. He created clean visuals and helped manage our online content regularly. His work was reliable and well-suited for our brand, especially considering his 1 year of experience.",
    industry: "Tourism & Travel",
  },
  {
    id: 2,
    name: "Pankaj Panthi",
    position: "CEO",
    company: "Education Consultancy",
    avatar: "PP",
    rating: 5,
    text: "He supported our consultancy with digital marketing and graphic design work. From social media posts to promotional designs, his work was simple, clear, and effective. He understands how to present educational services professionally.",
    industry: "Education",
  },
  {
    id: 3,
    name: "Saroj Baral",
    position: "Manager",
    company: "Education Consultancy",
    avatar: "SB",
    rating: 4,
    text: "We collaborated on marketing materials and online promotions. His graphic designs were clean and his digital marketing support helped maintain our online presence. He is consistent, open to feedback, and improving steadily.",
    industry: "Education",
  },
  {
    id: 4,
    name: "Santi Chetri",
    position: "Senior HR Manager",
    company: "Recruitment Company",
    avatar: "SC",
    rating: 5,
    text: "He helped us with social media creatives and basic digital marketing support for recruitment campaigns. His designs were professional and aligned with our hiring needs. A dedicated and responsible marketer for his experience level.",
    industry: "Recruitment & HR",
  },
];
