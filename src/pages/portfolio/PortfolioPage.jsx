import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import PageLayout from "@/components/layout/PageLayout";
import {
  HiArrowTrendingUp,
  HiOutlineUsers,
  HiOutlineHeart,
  HiOutlineBolt,
  HiOutlineMagnifyingGlass,
  HiOutlineChartBar,
  HiOutlineGlobeAlt,
  HiOutlineCodeBracket,
  HiOutlineShoppingBag,
  HiOutlineShare,
  HiArrowRight,
} from "react-icons/hi2";
import { FaInstagram } from "react-icons/fa6";
import { portfolioCategories, portfolioItems } from "@/data/portfolioData";
import AOS from "aos";
import "aos/dist/aos.css";

const impactStats = [
  {
    num: "+250%",
    label: "Avg. Organic Traffic Lift",
    icon: HiArrowTrendingUp,
  },
  {
    num: "4.8x",
    label: "ROI on Content Campaigns",
    icon: HiOutlineBolt,
  },
  {
    num: "98%",
    label: "Client Retention Rate",
    icon: HiOutlineHeart,
  },
  {
    num: "50+",
    label: "Brands helped in one year",
    icon: HiOutlineUsers,
  },
];

const techStack = [
  {
    name: "Ahrefs",
    desc: "SEO research & visibility",
    icon: HiOutlineMagnifyingGlass,
  },
  {
    name: "Ubersuggest / Semrush",
    desc: "Search intelligence",
    icon: HiOutlineChartBar,
  },
  {
    name: "WordPress",
    desc: "Content-led websites",
    icon: HiOutlineGlobeAlt,
  },
  {
    name: "Next.js / React",
    desc: "High-performance builds",
    icon: HiOutlineCodeBracket,
  },
  {
    name: "Shopify",
    desc: "E-commerce experiences",
    icon: HiOutlineShoppingBag,
  },
  {
    name: "Social Analytics",
    desc: "Content & campaign insight",
    icon: HiOutlineShare,
  },
];

const PortfolioPage = () => {
  const [activeTab, setActiveTab] = useState("graphic-design");
  const [likedItems, setLikedItems] = useState({});
  const [selectedWebsite, setSelectedWebsite] = useState(null);

  useEffect(() => {
    window.scrollTo(0, 0);
    AOS.init({ duration: 900, once: true });
    AOS.refresh();
  }, []);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") setSelectedWebsite(null);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  useEffect(() => {
    if (selectedWebsite) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [selectedWebsite]);

  const toggleLike = (id) => {
    setLikedItems((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const filteredItems = portfolioItems.filter(
    (item) => item.category === activeTab
  );

  return (
    <PageLayout>
      <div className="w-full select-none text-white overflow-hidden">
        {/* =========================================================================
            SECTION 1: HERO & IMPACT STATS (MATCHING REFERENCE SCREENSHOT)
           ========================================================================= */}
        <section className="relative pt-32 sm:pt-40 lg:pt-48 pb-16 sm:pb-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
          {/* Ambient Orange Glow behind hero */}
          <div className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[520px] h-[520px] rounded-full bg-orange-500/15 blur-[140px]" />

          <div data-aos="fade-up" className="max-w-4xl">
            {/* Pill Tag */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-semibold uppercase tracking-wider text-orange-400 bg-orange-950/40 border border-orange-500/30 backdrop-blur-md mb-6 shadow-sm shadow-orange-500/10">
              <span className="w-1.5 h-1.5 rounded-full bg-orange-500" />
              <span>Our Work</span>
            </div>

            {/* Headline */}
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight leading-[1.06] text-white">
              Creative work built to{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#ff6b00] via-[#fb923c] to-[#f59e0b]">
                move brands forward.
              </span>
            </h1>

            {/* Subtitle */}
            <p className="mt-6 text-base sm:text-lg lg:text-xl text-zinc-400 max-w-2xl leading-relaxed font-normal">
              Explore our creative, digital, and growth-focused work across design, video, websites, advertising, and branding.
            </p>

            {/* Eyebrow Highlight */}
            <p className="mt-6 text-xs sm:text-sm font-bold tracking-widest text-[#ff6b00] uppercase font-mono">
              Helped 50+ brands over 1 year
            </p>
          </div>

          {/* 4 Impact Stat Cards */}
          <div className="mt-12 sm:mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {impactStats.map((stat, idx) => {
              const Icon = stat.icon;
              return (
                <div
                  key={stat.label}
                  data-aos="fade-up"
                  data-aos-delay={idx * 100}
                  className="rounded-2xl sm:rounded-3xl border border-zinc-800/80 bg-[#0e0e11]/90 p-6 backdrop-blur-xl hover:border-orange-500/40 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-orange-500/10 group"
                >
                  <div className="w-10 h-10 rounded-xl bg-orange-500/15 text-[#ff6b00] flex items-center justify-center text-xl mb-4 group-hover:scale-110 transition-transform">
                    <Icon />
                  </div>
                  <p className="text-3xl sm:text-4xl font-extrabold font-mono text-transparent bg-clip-text bg-gradient-to-r from-white to-zinc-200">
                    {stat.num}
                  </p>
                  <p className="mt-1.5 text-xs sm:text-sm text-zinc-400 font-medium">
                    {stat.label}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* =========================================================================
            SECTION 2: OUR WORK / INTERACTIVE FILTER TABS & INSTAGRAM CARDS
           ========================================================================= */}
        <section className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-zinc-800/80">
          {/* Header Row */}
          <div data-aos="fade-up" className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-12">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-[#ff6b00] font-mono mb-2">
                Selected work
              </p>
              <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white">
                Our Work
              </h2>
            </div>
            <p className="max-w-sm text-xs sm:text-sm text-zinc-400 leading-relaxed md:text-right font-normal">
              A considered mix of creative systems, digital experiences, and growth work made for real businesses.
            </p>
          </div>

          {/* 4 Category Filter Tabs */}
          <div data-aos="fade-up" className="mb-12 overflow-x-auto pb-2 scrollbar-none">
            <div className="inline-flex min-w-max gap-2 rounded-2xl border border-zinc-800 bg-[#0e0e11] p-1.5 shadow-2xl">
              {portfolioCategories.map((tab) => {
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center gap-2.5 rounded-xl px-5 py-3 text-xs sm:text-sm font-semibold transition-all duration-300 cursor-pointer ${
                      isActive
                        ? "bg-gradient-to-r from-[#ff6b00] to-[#f59e0b] text-white shadow-lg shadow-orange-500/25"
                        : "text-zinc-400 hover:text-white hover:bg-zinc-900"
                    }`}
                  >
                    <span
                      className={`text-[10px] font-mono font-bold tracking-wider ${
                        isActive ? "text-white/80" : "text-orange-400/80"
                      }`}
                    >
                      {tab.num}
                    </span>
                    <span>{tab.name}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Showcase Grid: If Branding & Logo tab, render sleek dark 3-column logo cards grid; otherwise render Instagram Reel / Post Style Showcase Grid */}
          {activeTab === "branding-logo" ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
              {filteredItems.map((item, idx) => (
                <div
                  key={item.id}
                  data-aos="fade-up"
                  data-aos-delay={(idx % 3) * 60}
                  className="rounded-2xl border border-zinc-800/80 bg-[#141417] overflow-hidden shadow-lg hover:border-orange-500/50 hover:shadow-xl hover:shadow-orange-500/10 hover:-translate-y-1.5 transition-all duration-300 group aspect-[537/402] flex items-center justify-center cursor-pointer"
                >
                  <img
                    src={item.image}
                    alt={item.title || "Brand Logo"}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
              ))}
            </div>
          ) : activeTab === "web-design" ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
              {filteredItems.map((item, idx) => (
                <div
                  key={item.id}
                  data-aos="fade-up"
                  data-aos-delay={(idx % 3) * 80}
                  onClick={() => setSelectedWebsite(item)}
                  className="rounded-2xl border border-zinc-800/80 bg-[#121215] overflow-hidden shadow-lg hover:border-orange-500/50 hover:shadow-2xl hover:shadow-orange-500/10 hover:-translate-y-1.5 transition-all duration-300 group cursor-pointer flex flex-col justify-between"
                >
                  {/* macOS Browser Window Top Header */}
                  <div>
                    <div className="px-4 py-2.5 bg-[#18181b] border-b border-zinc-800/80 flex items-center justify-between">
                      <div className="flex items-center gap-1.5">
                        <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f56]" />
                        <span className="w-2.5 h-2.5 rounded-full bg-[#ffbd2e]" />
                        <span className="w-2.5 h-2.5 rounded-full bg-[#27c93f]" />
                      </div>
                      <div className="text-[11px] font-mono text-zinc-400 bg-zinc-900/80 px-2.5 py-0.5 rounded border border-zinc-800/60 truncate max-w-[200px]">
                        {item.url}
                      </div>
                      <div className="w-8" />
                    </div>

                    {/* Website Screenshot inside Browser Frame */}
                    <div className="relative aspect-[16/10] bg-black overflow-hidden">
                      <img
                        src={item.image}
                        alt={item.client}
                        loading="lazy"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                      />
                      {/* Hover Overlay with Preview Badge */}
                      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                        <span className="px-3.5 py-1.5 rounded-full bg-[#ff6b00] text-white text-xs font-semibold shadow-lg shadow-orange-500/30 flex items-center gap-1.5 scale-95 group-hover:scale-100 transition-transform duration-300">
                          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                          </svg>
                          <span>Preview Website</span>
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Card Bottom: Website Name & Category (No external link) */}
                  <div className="p-4 bg-[#121215] border-t border-zinc-800/80 flex items-center justify-between">
                    <div>
                      <h3 className="text-base font-bold text-white group-hover:text-orange-400 transition-colors">
                        {item.client}
                      </h3>
                      <p className="text-xs text-zinc-400 mt-0.5">
                        {item.type}
                      </p>
                    </div>
                    <span className="text-xs font-medium text-orange-400 group-hover:translate-x-0.5 transition-transform">
                      →
                    </span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
              {filteredItems.map((item, idx) => {
                const isLiked = likedItems[item.id];
                return (
                <div
                  key={item.id}
                  data-aos="fade-up"
                  data-aos-delay={(idx % 3) * 100}
                  className="rounded-xl sm:rounded-2xl bg-white text-neutral-900 border border-[#dbdbdb] overflow-hidden shadow-lg flex flex-col justify-between transition-all duration-300 hover:shadow-2xl hover:-translate-y-1 group"
                >
                  {/* Card Top: Author Header */}
                  <div className="px-3.5 py-2.5 flex items-center justify-between bg-white border-b border-neutral-100">
                    <a
                      href={item.profileLink || item.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2.5 min-w-0 group/author"
                    >
                      {/* Instagram Story Gradient Ring */}
                      <div className="p-[2px] rounded-full bg-gradient-to-tr from-[#f58529] via-[#dd2a7b] to-[#8134af] shrink-0">
                        <div className="p-[1.5px] bg-white rounded-full">
                          <img
                            src={item.avatar || item.image}
                            alt={item.client}
                            className="w-8 h-8 rounded-full object-cover"
                          />
                        </div>
                      </div>

                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-neutral-900 truncate leading-tight group-hover/author:underline cursor-pointer">
                          {item.author.replace("@", "")}
                        </p>
                        <p className="text-xs text-neutral-500 font-normal truncate leading-tight mt-0.5">
                          {item.isVideo ? "Original audio" : "Post"}
                        </p>
                      </div>
                    </a>

                    <a
                      href={item.profileLink || item.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-4 py-1.5 rounded-lg text-xs font-semibold text-white bg-[#0095f6] hover:bg-[#1877f2] transition-colors shrink-0 shadow-sm"
                    >
                      View profile
                    </a>
                  </div>

                  {/* Card Media: Aspect 4:5 with Black Letterbox & Native Play Button */}
                  <a
                    href={item.postLink || item.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="relative w-full aspect-[4/5] bg-black overflow-hidden flex items-center justify-center group/media block cursor-pointer"
                  >
                    <img
                      src={item.image}
                      alt={item.title}
                      loading="lazy"
                      className="w-full h-full object-contain group-hover/media:scale-105 transition-transform duration-500 ease-out"
                    />

                    {/* Large White Rounded Triangle Play Button (No circular background) */}
                    {item.isVideo && (
                      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                        <svg
                          className="w-16 h-16 sm:w-20 sm:h-20 text-white/90 drop-shadow-[0_4px_16px_rgba(0,0,0,0.7)] group-hover/media:scale-110 transition-transform duration-300"
                          viewBox="0 0 24 24"
                          fill="currentColor"
                        >
                          <path d="M8 5.14v14c0 .86.94 1.39 1.68.94l11-7a1.1 1.1 0 0 0 0-1.88l-11-7c-.74-.45-1.68.08-1.68.94z" />
                        </svg>
                      </div>
                    )}
                  </a>

                  {/* Card Bottom: Social Action Icons & Details */}
                  <div className="px-3.5 pt-3 pb-3.5 bg-white flex flex-col justify-between flex-1">
                    <div>
                      {/* Blue Instagram Link */}
                      <a
                        href={item.postLink || item.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm font-semibold text-[#0095f6] hover:underline inline-block w-fit"
                      >
                        View more on Instagram
                      </a>

                      {/* Thin Horizontal Divider Line */}
                      <div className="border-t border-[#efefef] my-2.5 -mx-3.5" />

                      {/* Action Icons Row */}
                      <div className="flex items-center justify-between text-neutral-900 pb-1">
                        <div className="flex items-center gap-4">
                          {/* Heart Icon */}
                          <button
                            type="button"
                            onClick={() => toggleLike(item.id)}
                            className="cursor-pointer transition-transform hover:scale-110"
                            title="Like"
                          >
                            {isLiked ? (
                              <svg
                                className="w-6 h-6 text-red-500 fill-current animate-bounce"
                                viewBox="0 0 24 24"
                              >
                                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                              </svg>
                            ) : (
                              <svg
                                className="w-6 h-6 text-neutral-900 hover:text-neutral-500 transition-colors"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                viewBox="0 0 24 24"
                              >
                                <path
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z"
                                />
                              </svg>
                            )}
                          </button>

                          {/* Comment Bubble Icon */}
                          <button
                            type="button"
                            className="cursor-pointer hover:text-neutral-500 transition-colors"
                            title="Comment"
                          >
                            <svg
                              className="w-6 h-6 text-neutral-900"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2"
                              viewBox="0 0 24 24"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M12 20.25c4.97 0 9-3.694 9-8.25s-4.03-8.25-9-8.25S3 7.444 3 12c0 2.104.859 4.023 2.273 5.48L4.5 21l3.86-1.033A9.294 9.294 0 0012 20.25z"
                              />
                            </svg>
                          </button>

                          {/* Share Tray Icon */}
                          <button
                            type="button"
                            className="cursor-pointer hover:text-neutral-500 transition-colors"
                            title="Share"
                          >
                            <svg
                              className="w-6 h-6 text-neutral-900"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2"
                              viewBox="0 0 24 24"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5"
                              />
                            </svg>
                          </button>
                        </div>

                        {/* Bookmark Ribbon Icon */}
                        <button
                          type="button"
                          className="cursor-pointer hover:text-neutral-500 transition-colors"
                          title="Save"
                        >
                          <svg
                            className="w-6 h-6 text-neutral-900"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              d="M17.593 3.322c1.1.128 1.907 1.077 1.907 2.185V21L12 17.25 4.5 21V5.507c0-1.108.806-2.057 1.907-2.185a48.507 48.507 0 0111.186 0z"
                            />
                          </svg>
                        </button>
                      </div>

                      {/* Likes Count */}
                      <p className="text-sm font-bold text-neutral-900 mt-2 font-sans">
                        {item.likes} likes
                      </p>

                      {/* Caption */}
                      <p className="text-xs text-neutral-700 line-clamp-2 leading-relaxed mt-1">
                        <span className="font-bold text-neutral-900 mr-1.5">
                          {item.author.replace("@", "")}
                        </span>
                        {item.description}
                      </p>
                    </div>

                    {/* Comments meta */}
                    <div className="flex items-center justify-between pt-2 mt-2 border-t border-neutral-100">
                      <span className="text-[11px] text-neutral-400 font-mono">
                        View all {item.comments} comments
                      </span>
                      <FaInstagram className="text-neutral-400 text-sm" />
                    </div>
                  </div>
                </div>
              );
            })}
            </div>
          )}
        </section>

        {/* =========================================================================
            SECTION 3: STRATEGY & TECH STACK (MATCHING REFERENCE SCREENSHOT)
           ========================================================================= */}
        <section className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-zinc-800/80">
          <div data-aos="fade-up" className="max-w-3xl mx-auto text-center mb-12 sm:mb-16">
            <p className="text-xs font-bold uppercase tracking-widest text-[#ff6b00] font-mono mb-3">
              Strategy & Tech Stack
            </p>
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-tight">
              The toolkit behind every growth curve
            </h2>
            <p className="mt-4 text-xs sm:text-sm md:text-base text-zinc-400 leading-relaxed font-normal">
              We pair disciplined creative and content strategy with the tools that keep digital work measurable, discoverable, and built to perform.
            </p>
          </div>

          {/* 6 Tech Stack Cards */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
            {techStack.map((tech, idx) => {
              const Icon = tech.icon;
              return (
                <div
                  key={tech.name}
                  data-aos="fade-up"
                  data-aos-delay={idx * 80}
                  className="rounded-2xl border border-zinc-800 bg-[#0e0e11]/90 p-4 sm:p-5 flex flex-col justify-between min-h-[140px] hover:border-orange-500/50 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-orange-500/10 group backdrop-blur-xl"
                >
                  <div className="w-8 h-8 rounded-lg bg-orange-500/15 text-[#ff6b00] flex items-center justify-center text-lg mb-3 group-hover:scale-110 transition-transform">
                    <Icon />
                  </div>
                  <div>
                    <p className="text-xs sm:text-sm font-bold text-white group-hover:text-orange-400 transition-colors">
                      {tech.name}
                    </p>
                    <p className="mt-0.5 text-[10px] text-zinc-500 leading-tight">
                      {tech.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* =========================================================================
            SECTION 4: FINAL CONVERSION CTA BANNER (MATCHING REFERENCE SCREENSHOT)
           ========================================================================= */}
        <section className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 border-t border-zinc-800/80 bg-gradient-to-b from-[#0e0e11]/60 to-[#080808]">
          <div data-aos="fade-up" className="max-w-4xl mx-auto text-center">
            <p className="text-xs font-bold uppercase tracking-widest text-[#ff6b00] font-mono mb-4">
              Let's make an impression
            </p>

            <h2 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white leading-tight">
              Ready to Create Something That Stands Out?
            </h2>

            <p className="mt-6 text-sm sm:text-base md:text-lg text-zinc-400 max-w-2xl mx-auto leading-relaxed font-normal">
              Have a project in mind? Let's turn your ideas into creative work that gets noticed and delivers results.
            </p>

            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                to="/contact"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-9 py-4 rounded-full bg-gradient-to-r from-[#ff6b00] to-[#f59e0b] text-white font-bold text-base shadow-xl shadow-orange-500/25 hover:shadow-orange-500/40 hover:scale-105 transition-all duration-300 group"
              >
                <span>Get a Free Audit</span>
                <HiArrowRight className="text-lg group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>
        </section>

        {/* =========================================================================
            WEBSITE HOME IMAGE PREVIEW MODAL POPUP
           ========================================================================= */}
        {selectedWebsite && (
          <div
            className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 animate-in fade-in duration-200"
            onClick={() => setSelectedWebsite(null)}
          >
            <div
              className="relative max-w-5xl w-full bg-[#121215] border border-zinc-700/80 rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl shadow-black flex flex-col max-h-[92vh] animate-in zoom-in-95 duration-200"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Modal Header */}
              <div className="px-4 sm:px-6 py-3.5 bg-[#18181b] border-b border-zinc-800 flex items-center justify-between shrink-0">
                <div className="flex items-center gap-2 sm:gap-3">
                  <div className="flex items-center gap-1.5">
                    <span className="w-3 h-3 rounded-full bg-[#ff5f56]" />
                    <span className="w-3 h-3 rounded-full bg-[#ffbd2e]" />
                    <span className="w-3 h-3 rounded-full bg-[#27c93f]" />
                  </div>
                  <span className="text-xs font-mono text-zinc-400 bg-zinc-900 px-3 py-1 rounded-md border border-zinc-800">
                    {selectedWebsite.url}
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="text-right hidden sm:block">
                    <p className="text-sm font-bold text-white leading-tight">
                      {selectedWebsite.client}
                    </p>
                    <p className="text-[11px] text-zinc-400">
                      {selectedWebsite.type}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelectedWebsite(null)}
                    className="w-8 h-8 rounded-full bg-zinc-800 text-zinc-300 hover:text-white hover:bg-zinc-700 flex items-center justify-center transition-colors cursor-pointer text-sm font-bold"
                    title="Close"
                  >
                    ✕
                  </button>
                </div>
              </div>

              {/* Modal Image Area */}
              <div className="overflow-y-auto max-h-[calc(92vh-120px)] bg-[#09090b] p-2 sm:p-4 flex items-center justify-center">
                <img
                  src={selectedWebsite.image}
                  alt={selectedWebsite.client}
                  className="w-full h-auto object-contain rounded-xl shadow-2xl border border-zinc-800/80"
                />
              </div>

              {/* Modal Footer */}
              <div className="px-4 sm:px-6 py-3 bg-[#121215] border-t border-zinc-800 flex items-center justify-between text-xs text-zinc-400">
                <span className="truncate max-w-[280px] sm:max-w-none">
                  {selectedWebsite.client} — {selectedWebsite.type}
                </span>
                <button
                  type="button"
                  onClick={() => setSelectedWebsite(null)}
                  className="px-4 py-1.5 rounded-lg bg-orange-500 hover:bg-orange-600 text-white font-semibold transition-colors cursor-pointer text-xs"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </PageLayout>
  );
};

export default PortfolioPage;
