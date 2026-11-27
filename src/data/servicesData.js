import { FaGoogle, FaTiktok, FaSnapchat } from "react-icons/fa6";
import { IoLogoFacebook } from "react-icons/io5";
import {
  HiOutlineChartPie,
  HiOutlineCodeBracket,
  HiOutlinePaintBrush,
} from "react-icons/hi2";

// Images
import tiktokImg from "@/assets/services/tiktok.jpg";
import snapchatImg from "@/assets/services/snapchat.jpg";
import metaImg from "@/assets/services/meta-ads.jpg";
import googleImg from "@/assets/services/google-ads.jpg";
import seoImg from "@/assets/services/seo.jpg";
import webDevImg from "@/assets/services/web-dev.jpg";
import brandingImg from "@/assets/services/branding.jpg";

// Clean text-free wide banners matching reference screenshot 1
import bannerGrowth from "@/assets/services/banner-growth.jpg";
import bannerCreative from "@/assets/services/banner-creative.jpg";
import bannerContent from "@/assets/services/banner-content.jpg";
import bannerWeb from "@/assets/services/banner-web.jpg";

/**
 * Service Categories matching Image 1:
 * - Paid Advertising & Performance Media (Meta Ads, Google Ads, TikTok Ads, Snapchat Ads)
 * - Organic Growth & Search Marketing (SEO Services)
 * - Branding & Creative Design (Graphic Designing)
 * - Web & Development (Website Development)
 */
export const serviceCategories = [
  {
    id: "performance-ads",
    title: "Growth & Paid Advertising",
    subtitle: "High-performance paid acquisition across the world's most lucrative ad channels.",
    image: bannerGrowth,
    serviceSlugs: ["meta-ads", "google-ads", "tiktok-marketing", "snapchat-marketing"],
  },
  {
    id: "organic-growth",
    title: "Organic Search Authority",
    subtitle: "Technical search rankings and content systems that capture sustained, high-intent traffic.",
    image: bannerCreative,
    serviceSlugs: ["seo"],
  },
  {
    id: "branding-creative",
    title: "Branding & Creative Design",
    subtitle: "Distinct visual identities, direct-response ad creatives, and high-impact social designs.",
    image: bannerContent,
    serviceSlugs: ["graphic-design"],
  },
  {
    id: "web-development",
    title: "Web & Development",
    subtitle: "High-speed storefronts, landing page funnels, and conversion rate optimization.",
    image: bannerWeb,
    serviceSlugs: ["website-development"],
  },
];

export const servicesData = [
  {
    slug: "meta-ads",
    title: "Meta Ads (Facebook & Instagram)",
    navTitle: "Meta Ads",
    brandTitle: "Meta Ads",
    subheadline: "Maximize ROI on Every Ad Dollar",
    indexNum: "01",
    icon: IoLogoFacebook,
    image: metaImg,
    heroBanner: bannerGrowth,
    category: "performance-ads",
    categoryTitle: "Growth & Paid Advertising",
    shortDesc:
      "Scale customer acquisition profitably with data-driven Meta ad campaigns engineered for blended ROAS, dynamic creative testing, and lowest CPA.",
    headline:
      "High-converting ad creatives and hyper-targeted campaigns built to lower your cost per acquisition and predictably scale enterprise revenue.",
    whatYouGet: [
      "Meta Ads (Facebook & Instagram Feeds, Reels, Stories)",
      "Direct-Response Ad Creative & Video Hooks",
      "Server-Side Meta CAPI & Pixel Setup",
      "Lookalike & In-Market Custom Audience Scaling",
      "Dynamic Product Catalog & Retargeting Funnels",
      "Landing Page Conversion Rate Optimization (CRO)",
    ],
    processSteps: [
      {
        num: "01",
        step: "Campaign Audit",
        desc: "Analyze past account performance, tracking integrity, and competitor positioning.",
      },
      {
        num: "02",
        step: "Strategy & Setup",
        desc: "Define audience personas, produce direct-response creative briefs, and configure CAPI.",
      },
      {
        num: "03",
        step: "Launch & Monitor",
        desc: "Deploy structured dynamic testing campaigns with daily real-time bid monitoring.",
      },
      {
        num: "04",
        step: "Optimize & Scale",
        desc: "Iterate on winning creatives, eliminate wasted budget, and scale ad spend profitably.",
      },
    ],
    faqs: [
      {
        question: "What is the recommended minimum ad budget for Meta Ads?",
        answer:
          "We recommend an ad budget of at least $1,500 to $3,000/month for testing and algorithmic optimization, though exact requirements vary by industry and average order value.",
      },
      {
        question: "How quickly will I see measurable results?",
        answer:
          "Meta campaigns typically generate initial traffic and conversions within the first 48 to 72 hours, with peak algorithmic optimization reached by weeks 2 to 3.",
      },
      {
        question: "Do you provide creative design and ad copy?",
        answer:
          "Yes! Our in-house creative team writes high-CTR copy, designs custom statics, and edits short-form video hooks tailored specifically for your target audience.",
      },
    ],
  },
  {
    slug: "google-ads",
    title: "Google Ads & PPC",
    navTitle: "Google Ads",
    brandTitle: "Google Ads",
    subheadline: "Capture High-Intent Buyers at the Exact Moment of Search",
    indexNum: "02",
    icon: FaGoogle,
    image: googleImg,
    heroBanner: googleImg,
    category: "performance-ads",
    categoryTitle: "Growth & Paid Advertising",
    shortDesc:
      "Put your brand in front of customers actively looking to buy with search, shopping, Performance Max, and YouTube campaigns engineered for maximum ROAS.",
    headline:
      "Search, Shopping, and Performance Max campaigns that put your brand in front of high-intent buyers actively searching for your solutions.",
    whatYouGet: [
      "Google Search Campaigns (High-Intent Commercial Keywords)",
      "Performance Max (PMax) & Smart Shopping Feeds",
      "YouTube Video & Display Remarketing Campaigns",
      "Negative Keyword Pruning to Eliminate Waste",
      "Server-Side GA4 Enhanced Conversion Tracking",
      "Target CPA & Target ROAS Smart Bidding Setup",
    ],
    processSteps: [
      {
        num: "01",
        step: "Keyword & Market Audit",
        desc: "Deep-dive into commercial search volume, competitor CPCs, and search intent gaps.",
      },
      {
        num: "02",
        step: "Campaign Architecture",
        desc: "Build tightly themed ad groups, responsive search ads, sitelinks, and dedicated landing pages.",
      },
      {
        num: "03",
        step: "Launch & Smart Bidding",
        desc: "Launch campaigns with conversion value rules and AI-assisted smart bidding strategies.",
      },
      {
        num: "04",
        step: "Prune & Scale",
        desc: "Continuously review search term reports, add negative keywords, and reallocate budget to top keywords.",
      },
    ],
    faqs: [
      {
        question: "How do Google Ads differ from SEO?",
        answer:
          "Google Ads gives you immediate top-of-page visibility and instant traffic for competitive keywords, while SEO is a long-term compounding organic strategy.",
      },
      {
        question: "How do you prevent wasted ad budget on clicks?",
        answer:
          "We use strict keyword match types, aggressive negative keyword lists, negative location targeting, and continuously audit search term queries.",
      },
      {
        question: "Do you handle Google Merchant Center and Shopping feeds?",
        answer:
          "Yes! For e-commerce clients, we manage GMC setup, feed optimization, title tag enhancements, and automated inventory sync.",
      },
    ],
  },
  {
    slug: "tiktok-marketing",
    title: "TikTok Ads & Marketing",
    navTitle: "TikTok Ads",
    brandTitle: "TikTok Ads",
    subheadline: "Scale Viral Attention and Conversions on the World's Fastest Growing Platform",
    indexNum: "03",
    icon: FaTiktok,
    image: tiktokImg,
    heroBanner: bannerCreative,
    category: "performance-ads",
    categoryTitle: "Growth & Paid Advertising",
    shortDesc:
      "Build explosive brand presence with viral short-form hooks, direct-response UGC creator ads, and TikTok Spark Ad campaigns optimized for rapid customer acquisition.",
    headline:
      "Turn everyday attention into high-volume sales with platform-native video ads, creator UGC seeding, and hyper-targeted TikTok bidding algorithms.",
    whatYouGet: [
      "TikTok In-Feed & Spark Ads Management",
      "Platform-Native UGC Video Scripting & Production",
      "Trending Audio & Viral Hook Testing Framework",
      "TikTok Events API & Pixel Server-Side Setup",
      "Interest, Behavior & Hashtag Demographic Targeting",
      "Direct-Response Landing Page CRO for Mobile",
    ],
    processSteps: [
      {
        num: "01",
        step: "Trend & Creative Audit",
        desc: "Audit industry benchmarks, viral sound patterns, and competitor video ads on TikTok.",
      },
      {
        num: "02",
        step: "Creative Production",
        desc: "Script, record, and edit authentic UGC creator hooks and high-energy product demonstrations.",
      },
      {
        num: "03",
        step: "Launch & Hook Testing",
        desc: "Deploy campaigns with multiple opening 3-second hook variations to find winning combinations.",
      },
      {
        num: "04",
        step: "Scale Winning Assets",
        desc: "Scale winning creative concepts into Spark Ads and lookalike audiences without creative fatigue.",
      },
    ],
    faqs: [
      {
        question: "Does TikTok Ads work for B2B or only B2C?",
        answer:
          "While TikTok is legendary for consumer brands, we also run high-converting lead generation campaigns for software, consulting, and education businesses using founder story angles.",
      },
      {
        question: "Do we need to record the videos ourselves?",
        answer:
          "No, we can collaborate with our vetted network of direct-response content creators and UGC talent to script and produce all video assets for you.",
      },
    ],
  },
  {
    slug: "snapchat-marketing",
    title: "Snapchat Ads & Marketing",
    navTitle: "Snapchat Ads",
    brandTitle: "Snapchat Ads",
    subheadline: "Reach Engaged Gen Z and Millennial Shoppers with Full-Screen Formats",
    indexNum: "04",
    icon: FaSnapchat,
    image: snapchatImg,
    heroBanner: snapchatImg,
    category: "performance-ads",
    categoryTitle: "Growth & Paid Advertising",
    shortDesc:
      "Connect with high-intent mobile audiences through immersive full-screen vertical video ads, Spotlight promotions, and dynamic product catalogs with industry-low CPAs.",
    headline:
      "Connect with mobile-first shoppers through immersive full-screen vertical ad formats, dynamic catalog ads, and high swipe-up conversion funnels.",
    whatYouGet: [
      "Full-Screen Vertical Video Ads & Commercials",
      "Snapchat Dynamic Product Ads (DPA) Setup",
      "Story Ads & Spotlight Promotion Strategy",
      "Snap Pixel & Conversions API (CAPI) Integration",
      "High-Value Gen Z & Millennial Demographics",
      "Automated Retargeting & Cart Recovery Funnels",
    ],
    processSteps: [
      {
        num: "01",
        step: "Audience Analysis",
        desc: "Evaluate demographic alignment and vertical video creative benchmarks for Snapchat.",
      },
      {
        num: "02",
        step: "Creative Formatting",
        desc: "Design fast-paced 6-second vertical assets with swipe-up cues and clear value propositions.",
      },
      {
        num: "03",
        step: "Launch & Targeting",
        desc: "Deploy collection and story ads with precise device, demographic, and interest targeting.",
      },
      {
        num: "04",
        step: "Optimize & Retarget",
        desc: "Optimize for lowest cost-per-swipe and cost-per-acquisition while scaling top cohorts.",
      },
    ],
    faqs: [
      {
        question: "Why should a brand advertise on Snapchat?",
        answer:
          "Snapchat offers significantly lower CPMs and CPAs compared to Meta and Google, with an extremely active daily user base that is often under-targeted by competitors.",
      },
      {
        question: "What types of businesses perform best on Snapchat?",
        answer:
          "E-commerce, fashion, beauty, gaming, mobile apps, local food/entertainment, and tech accessories thrive on Snapchat's visual format.",
      },
    ],
  },
  {
    slug: "seo",
    title: "SEO Services & Growth",
    navTitle: "SEO",
    brandTitle: "SEO Services",
    subheadline: "Dominate Search Rankings and Build Compounding Organic Traffic",
    indexNum: "05",
    icon: HiOutlineChartPie,
    image: seoImg,
    heroBanner: bannerGrowth,
    category: "organic-growth",
    categoryTitle: "Organic Search Authority",
    shortDesc:
      "Dominate search rankings, capture high-intent organic traffic, and secure long-term digital authority with technical SEO, keyword architecture, and backlink outreach.",
    headline:
      "Rank at the top of Google for revenue-generating search queries with comprehensive technical audits, high-intent content strategy, and authority backlinks.",
    whatYouGet: [
      "Comprehensive Technical SEO & Core Web Vitals Audit",
      "High-Intent Commercial Keyword Architecture",
      "On-Page Optimization (Metadata, Headers, Schema Markup)",
      "High-Authority Contextual Backlink Building",
      "Content Strategy & Commercial Landing Page Copy",
      "Google Search Console & GA4 Ranking Reports",
    ],
    processSteps: [
      {
        num: "01",
        step: "Technical & Competitor Audit",
        desc: "Crawl your site architecture, fix crawl errors, and analyze competitor keyword strengths.",
      },
      {
        num: "02",
        step: "Keyword Roadmap",
        desc: "Identify high-intent commercial keywords and plan content gap closures.",
      },
      {
        num: "03",
        step: "On-Page & Technical Remediation",
        desc: "Implement schema markup, improve page load speeds, and optimize heading structures.",
      },
      {
        num: "04",
        step: "Authority & Link Outreach",
        desc: "Earn high-DR editorial backlinks and monitor search ranking trajectory month-over-month.",
      },
    ],
    faqs: [
      {
        question: "How long does it take for SEO to show results?",
        answer:
          "Most websites begin seeing initial ranking improvements within 60 to 90 days, with significant traffic growth and compounding ROI achieved between months 4 to 8.",
      },
      {
        question: "Do you guarantee #1 rankings on Google?",
        answer:
          "No ethical agency guarantees #1 rankings since Google's algorithms evolve constantly. However, our data-backed methodology consistently places clients on Page 1 for high-intent queries.",
      },
    ],
  },
  {
    slug: "website-development",
    title: "Website Development & CRO",
    navTitle: "Web Development",
    brandTitle: "Web Development",
    subheadline: "High-Converting Storefronts, Landing Pages, and Custom Web Architectures",
    indexNum: "06",
    icon: HiOutlineCodeBracket,
    image: webDevImg,
    heroBanner: webDevImg,
    category: "web-development",
    categoryTitle: "Web & Development",
    shortDesc:
      "Fast, modern, high-converting digital storefronts, custom landing pages, and interactive sales funnels engineered to convert paid traffic into customers.",
    headline:
      "Lightning-fast, visually stunning, conversion-focused websites engineered with modern React, Next.js, and Shopify to turn traffic into paying clients.",
    whatYouGet: [
      "Custom Modern Frontend (React, Next.js, Tailwind CSS)",
      "High-Converting Landing Pages & Lead Gen Funnels",
      "Sub-Second Page Load Speed (<1s) & 95+ PageSpeed Scores",
      "Full Mobile & Tablet Responsive Architecture",
      "Shopify Plus, WordPress, or Headless CMS Integration",
      "Integrated Conversion Tracking & Event Analytics",
    ],
    processSteps: [
      {
        num: "01",
        step: "Discovery & UX Wireframes",
        desc: "Map out user conversion flows, information hierarchy, and mobile layout prototypes.",
      },
      {
        num: "02",
        step: "UI Design & Prototyping",
        desc: "Design luxury high-fidelity mockups with interactive states and branded visual polish.",
      },
      {
        num: "03",
        step: "Clean Development",
        desc: "Code responsive, semantic frontend with optimized asset delivery and zero bloat.",
      },
      {
        num: "04",
        step: "Speed Tuning & Launch",
        desc: "Audit Core Web Vitals, test form submissions and tracking, and launch seamlessly.",
      },
    ],
    faqs: [
      {
        question: "How long does a custom website build take?",
        answer:
          "A high-converting landing page takes about 1 to 2 weeks, while a full corporate website or e-commerce storefront typically takes 3 to 6 weeks.",
      },
      {
        question: "Will our website be mobile-friendly and fast?",
        answer:
          "Absolutely. We build mobile-first and optimize every asset to guarantee sub-second load times and 90+ Google PageSpeed performance scores.",
      },
    ],
  },
  {
    slug: "graphic-design",
    title: "Graphic Designing & Creative",
    navTitle: "Graphic Designing",
    brandTitle: "Graphic Designing",
    subheadline: "Compelling Brand Aesthetics, Direct-Response Creatives, and Visual Identity",
    indexNum: "07",
    icon: HiOutlinePaintBrush,
    image: brandingImg,
    heroBanner: brandingImg,
    category: "branding-creative",
    categoryTitle: "Branding & Creative Design",
    shortDesc:
      "Transform your market perception with high-converting social media creatives, ad banners, logo identity systems, packaging, and marketing collateral.",
    headline:
      "Compelling brand aesthetics, high-CTR performance ad designs, and cohesive visual identities that make your business instantly recognizable.",
    whatYouGet: [
      "High-CTR Performance Ad Banners (Meta, Google, Display)",
      "Social Media Content Templates & Carousel Designs",
      "Logo Identity, Typography & Color Palette Systems",
      "Brand Style Guidelines & Vector Master Files",
      "Brochures, Pitch Decks & Marketing Collateral",
      "Packaging, Merchandise & Print-Ready Artwork",
    ],
    processSteps: [
      {
        num: "01",
        step: "Creative Brief & Moodboard",
        desc: "Define your aesthetic direction, visual references, and brand tone of voice.",
      },
      {
        num: "02",
        step: "Concept Exploration",
        desc: "Develop diverse creative variations and direct-response layout concepts.",
      },
      {
        num: "03",
        step: "Refinement & Polish",
        desc: "Incorporate client feedback and fine-tune typography, color harmony, and contrast.",
      },
      {
        num: "04",
        step: "Master Asset Delivery",
        desc: "Deliver web-optimized and print-ready files in all required formats (AI, PSD, SVG, PNG).",
      },
    ],
    faqs: [
      {
        question: "What files and formats do we receive?",
        answer:
          "You receive full source files (Figma, Adobe Illustrator, Photoshop) along with web-optimized PNG, JPG, and vector SVG files ready for immediate use.",
      },
      {
        question: "Do you design ad creatives for paid campaigns?",
        answer:
          "Yes! A large part of our design work focuses on direct-response ad creative, static banners, and carousel graphics engineered to drive clicks and conversions.",
      },
    ],
  },
];

export const getServiceBySlug = (slug) => {
  // Alias mapping to support legacy or alternative URLs gracefully
  const normalized = slug === "creative-branding" ? "graphic-design" : slug;
  return servicesData.find((service) => service.slug === normalized);
};
