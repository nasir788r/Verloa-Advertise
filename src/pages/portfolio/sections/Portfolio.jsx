import React, { useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { HiArrowRight, HiOutlineSparkles } from "react-icons/hi2";
import AOS from "aos";
import "aos/dist/aos.css";

// Visuals matching exact case study names
import case1Img from "@/assets/portfolio/case-sialkot.jpg";
import case2Img from "@/assets/portfolio/case-kashmir.jpg";
import case3Img from "@/assets/portfolio/case-viprex.jpg";

const featuredCases = [
  {
    slug: "sialkot-trade-center",
    tag: "COMMERCIAL REAL ESTATE",
    title: "Sialkot Trade Center",
    image: case1Img,
    desc: "Engineered full-funnel hyper-local video and Meta lead generation campaigns, driving explosive foot traffic and commercial lease bookings.",
    metric: "402K Reach",
    metricLabel: "1.1K Profile Visits & 28 High-Ticket Leases",
    channels: ["Meta Ads", "Reels & Drone Walkthroughs", "WhatsApp CRM"],
  },
  {
    slug: "kashmir-zari-house",
    tag: "BRIDAL COUTURE & EXPORTS",
    title: "Kashmir Zari House",
    image: case2Img,
    desc: "Deployed international diaspora campaigns across UK & GCC markets with virtual styling consultations for overseas brides.",
    metric: "4.8X ROAS",
    metricLabel: "$480K In Overseas Bridal Sales",
    channels: ["Meta Ads", "TikTok", "Virtual Showrooms"],
  },
  {
    slug: "viprex-wears",
    tag: "ACTIVEWEAR & E-COMMERCE",
    title: "Viprex Wears",
    image: case3Img,
    desc: "Fitness creator UGC video testing paired with sub-second Shopify Plus CRO architecture, cutting cart abandonment by 35%.",
    metric: "3.7X ROAS",
    metricLabel: "+220% Revenue Scale in 60 Days",
    channels: ["Google Shopping", "TikTok UGC", "Shopify Plus CRO"],
  },
];

const Portfolio = ({ showViewAll = true, hideHeading = false }) => {
  const navigate = useNavigate();

  useEffect(() => {
    AOS.init({ duration: 900, once: true });
    AOS.refresh();
  }, []);

  return (
    <div className="w-full select-none">
      {!hideHeading && (
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-16">
          <div data-aos="fade-up" className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-semibold uppercase tracking-wider text-orange-400 bg-orange-950/40 border border-orange-500/30 backdrop-blur-md mb-4 shadow-sm shadow-orange-500/10 hover:border-orange-400/50 transition-colors">
              <HiOutlineSparkles className="text-orange-400 text-sm" />
              <span>FEATURED CASE STUDIES</span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white leading-tight">
              Leading Digital Marketing Agency{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#ff6b00] via-[#fb923c] to-[#f59e0b]">
                for Global Businesses
              </span>
            </h2>
            <p className="mt-3 text-sm sm:text-base text-zinc-400 leading-relaxed font-normal">
              Real results for market leaders. Explore how our full-funnel marketing systems create measurable enterprise value.
            </p>
          </div>

          {showViewAll && (
            <div data-aos="fade-up" data-aos-delay="100">
              <Link
                to="/casestudies"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold text-zinc-200 bg-zinc-900/90 border border-zinc-700/80 hover:border-orange-500/60 hover:text-white transition-all duration-300 shrink-0 self-start md:self-auto group shadow-md hover:shadow-orange-500/10"
              >
                <span>View All Studies</span>
                <HiArrowRight className="text-[#ff6b00] group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          )}
        </div>
      )}

      {/* 3 Featured Case Cards matching reference */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
        {featuredCases.map((item, idx) => (
          <div
            key={item.slug}
            data-aos="fade-up"
            data-aos-delay={idx * 120}
            onClick={() => navigate(`/casestudies/${item.slug}`)}
            className="group relative bg-[#0e0e11]/90 rounded-2xl sm:rounded-3xl border border-zinc-800/80 hover:border-orange-500/50 p-5 sm:p-6 flex flex-col justify-between transition-all duration-300 hover:shadow-2xl hover:shadow-orange-500/10 hover:-translate-y-2 active:scale-[0.99] cursor-pointer backdrop-blur-xl overflow-hidden"
          >
            {/* Subtle Top-Right Ambient Glow */}
            <div className="absolute -top-12 -right-12 w-28 h-28 bg-orange-500/10 rounded-full blur-2xl group-hover:scale-175 group-hover:bg-orange-500/20 transition-all duration-500 pointer-events-none" />

            {/* Top Image Banner */}
            <div className="relative w-full h-48 sm:h-52 rounded-xl sm:rounded-2xl overflow-hidden mb-5 bg-zinc-950 border border-white/5">
              <img
                src={item.image}
                alt={item.title}
                loading="lazy"
                className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-700 ease-out"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0e0e11] via-transparent to-transparent pointer-events-none" />

              {/* Tag overlay */}
              <div className="absolute top-3 left-3">
                <span className="px-2.5 py-1 rounded-full text-[9px] font-mono font-bold tracking-wider uppercase text-orange-300 bg-black/80 border border-orange-500/30 backdrop-blur-md">
                  {item.tag}
                </span>
              </div>
            </div>

            {/* Title & Description */}
            <div className="flex-1">
              <h3 className="text-xl font-bold text-white tracking-tight group-hover:text-orange-400 transition-colors">
                {item.title}
              </h3>
              <p className="text-xs sm:text-sm text-zinc-400 mt-2 leading-relaxed font-normal">
                {item.desc}
              </p>
            </div>

            {/* Big Orange Key Metric */}
            <div className="mt-6 pt-5 border-t border-zinc-800/70">
              <div className="text-2xl sm:text-3xl font-extrabold font-mono text-transparent bg-clip-text bg-gradient-to-r from-[#ff6b00] to-[#f59e0b] group-hover:scale-105 origin-left transition-transform duration-300">
                {item.metric}
              </div>
              <div className="text-xs text-zinc-400 font-medium mt-1">
                {item.metricLabel}
              </div>

              {/* Channels Pills */}
              <div className="mt-4 flex flex-wrap gap-1.5">
                {item.channels.map((ch) => (
                  <span
                    key={ch}
                    className="text-[10px] font-medium text-zinc-300 bg-zinc-900 px-2.5 py-0.5 rounded border border-zinc-800 group-hover:border-zinc-700 transition-colors"
                  >
                    {ch}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Portfolio;
