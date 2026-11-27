import React from "react";
import { Link } from "react-router-dom";
import { HiArrowRight, HiOutlineSparkles } from "react-icons/hi2";
import { motion } from "framer-motion";

// Visuals for the 4 core growth pillars
import seoImg from "@/assets/services/seo.jpg";
import adsImg from "@/assets/services/cat-ads.jpg";
import socialImg from "@/assets/services/cat-social.jpg";
import webDevImg from "@/assets/services/web-dev.jpg";

const growthPillars = [
  {
    tag: "ORGANIC GROWTH",
    title: "SEO Services & Analysis",
    image: seoImg,
    desc: "Dominate search rankings, drive high-intent organic traffic, and capture sustained demand with technical SEO, keyword authority, and conversion rate optimization.",
    pills: ["Keyword Strategy", "Technical SEO Audit", "On-Page CRO", "Authority Backlinks"],
    link: "/services/seo",
  },
  {
    tag: "PAID MEDIA & SCALE",
    title: "Paid Social & Search Ads",
    image: adsImg,
    desc: "Scale customer acquisition profitably with data-driven Meta, Google, TikTok and YouTube ad campaigns engineered for blended ROAS and lowest CPA.",
    pills: ["Meta & TikTok Ads", "Google Search & PMax", "Creative Strategy", "Server-Side CAPI"],
    link: "/services/meta-ads",
  },
  {
    tag: "CREATIVE & ENGAGEMENT",
    title: "Social Media & Video UGC",
    image: socialImg,
    desc: "Build brand authority and high-engagement audiences with viral short-form video hooks, creator UGC production, influencer seeding, and audience retention.",
    pills: ["Viral Short-Form Reels", "Direct-Response UGC", "Creator Seeding", "Audience Growth"],
    link: "/services/tiktok-marketing",
  },
  {
    tag: "CONVERSION ARCHITECTURE",
    title: "Web Development & CRO Funnels",
    image: webDevImg,
    desc: "Fast, modern, high-converting digital storefronts, custom landing pages, and interactive sales funnels engineered to convert paid traffic into customers.",
    pills: ["Custom Next.js & React", "Shopify Plus Stores", "Landing Page CRO", "Sub-Second Speed"],
    link: "/services/website-development",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const Results = () => {
  return (
    <div className="w-full text-white select-none">
      {/* Section Header matching reference */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6 }}
        className="text-center max-w-3xl mx-auto mb-12 sm:mb-16"
      >
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-semibold uppercase tracking-wider text-orange-400 bg-orange-950/40 border border-orange-500/30 backdrop-blur-md mb-4 shadow-sm shadow-orange-500/10 hover:border-orange-400/50 transition-colors">
          <HiOutlineSparkles className="text-orange-400 text-sm" />
          <span>WHAT WE DO</span>
        </div>

        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white leading-tight">
          One Team for Your{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#ff6b00] via-[#fb923c] to-[#f59e0b]">
            Full-Funnel Growth
          </span>
        </h2>

        <p className="mt-4 text-sm sm:text-base md:text-lg text-zinc-400 leading-relaxed font-normal">
          From SEO and paid advertising to social media and web development, we build
          connected marketing systems that generate qualified traffic, leads, and sales.
        </p>
      </motion.div>

      {/* 2x2 Dark Grid Cards with Staggered Entrance & Interactive Hover Lift */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
        className="grid grid-cols-1 md:grid-cols-2 gap-7 sm:gap-8"
      >
        {growthPillars.map((pillar) => (
          <motion.div
            key={pillar.title}
            variants={cardVariants}
            whileHover={{ y: -6 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="group relative bg-[#0e0e11]/90 rounded-2xl sm:rounded-3xl border border-zinc-800/80 hover:border-orange-500/40 p-5 sm:p-7 flex flex-col justify-between transition-colors duration-300 hover:shadow-2xl hover:shadow-orange-500/10 overflow-hidden backdrop-blur-xl"
          >
            {/* Ambient Lighting Glow on Hover */}
            <div className="absolute -top-16 -right-16 w-36 h-36 bg-orange-500/10 rounded-full blur-2xl group-hover:scale-175 group-hover:bg-orange-500/20 transition-all duration-500 pointer-events-none" />

            <div>
              {/* Top Image Preview Banner */}
              <div className="relative w-full h-48 sm:h-56 rounded-xl sm:rounded-2xl overflow-hidden mb-6 bg-zinc-950 border border-white/5">
                <img
                  src={pillar.image}
                  alt={pillar.title}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-700 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0e0e11] via-transparent to-transparent pointer-events-none" />

                {/* Category Pill Tag floating on top */}
                <div className="absolute top-3.5 left-3.5">
                  <span className="inline-block px-3 py-1 rounded-full text-[10px] font-mono font-bold tracking-wider uppercase text-orange-300 bg-black/75 border border-orange-500/40 backdrop-blur-md shadow-md">
                    {pillar.tag}
                  </span>
                </div>
              </div>

              {/* Content: Title & Description */}
              <div className="flex-1 flex flex-col">
                <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight group-hover:text-orange-400 transition-colors">
                  {pillar.title}
                </h3>
                <p className="text-xs sm:text-sm text-zinc-400 mt-2.5 leading-relaxed font-normal">
                  {pillar.desc}
                </p>

                {/* Tactics & Channels Pills */}
                <div className="mt-5 pt-4 border-t border-zinc-800/70 flex flex-wrap gap-2">
                  {pillar.pills.map((pill) => (
                    <span
                      key={pill}
                      className="text-[11px] font-medium text-zinc-300 bg-zinc-900/90 px-3 py-1 rounded-lg border border-zinc-800/90 group-hover:border-zinc-700 transition-colors"
                    >
                      {pill}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Bottom Link with glowing orange arrow */}
            <div className="mt-6 pt-2">
              <Link
                to={pillar.link}
                className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#ff6b00] hover:text-orange-300 transition-colors group/link"
              >
                <span>Explore Service</span>
                <HiArrowRight className="text-sm group-hover/link:translate-x-2 transition-transform duration-300" />
              </Link>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
};

export default Results;
