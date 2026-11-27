import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import {
  HiOutlineSparkles,
  HiOutlineChartBarSquare,
  HiOutlineCubeTransparent,
  HiOutlineShieldCheck,
  HiArrowRight,
} from "react-icons/hi2";
import AOS from "aos";
import "aos/dist/aos.css";

const pillars = [
  {
    icon: HiOutlineChartBarSquare,
    badge: "REVENUE-FIRST",
    title: "Direct Commercial Alignment",
    desc: "We measure success by net margins, customer lifetime value, and blended customer acquisition cost — never by vanity impressions or hollow metrics.",
  },
  {
    icon: HiOutlineCubeTransparent,
    badge: "FULL-FUNNEL ARCHITECTURE",
    title: "Connected Marketing Systems",
    desc: "We eliminate the silos between paid traffic, creative production, and web funnels. Every touchpoint is engineered to guide prospects straight to purchase.",
  },
  {
    icon: HiOutlineShieldCheck,
    badge: "UNBIASED ATTRIBUTION",
    title: "Radical Data Transparency",
    desc: "First-party server-side tracking, live GA4 dashboards, and weekly performance reviews ensure you always know where every single marketing dollar is deployed.",
  },
];

const AboutPreview = () => {
  useEffect(() => {
    AOS.init({ duration: 900, once: true });
    AOS.refresh();
  }, []);

  return (
    <div className="w-full select-none">
      {/* Centered Heading matching reference */}
      <div data-aos="fade-up" className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-semibold uppercase tracking-wider text-orange-400 bg-orange-950/40 border border-orange-500/30 backdrop-blur-md mb-4 shadow-sm shadow-orange-500/10 hover:border-orange-400/50 transition-colors">
          <HiOutlineSparkles className="text-orange-400 text-sm" />
          <span>WHY CHOOSE US</span>
        </div>

        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white leading-tight">
          Marketing That Understands{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#ff6b00] via-[#fb923c] to-[#f59e0b]">
            How Business Works.
          </span>
        </h2>

        <p className="mt-4 text-sm sm:text-base md:text-lg text-zinc-400 leading-relaxed font-normal">
          We bridge the gap between creative storytelling and hard commercial economics to build scalable, compounding marketing machines.
        </p>
      </div>

      {/* 3 Dark Pillar Cards matching reference screenshot */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
        {pillars.map((pillar, idx) => {
          const Icon = pillar.icon;
          return (
            <div
              key={pillar.title}
              data-aos="fade-up"
              data-aos-delay={idx * 140}
              className="group relative bg-[#0e0e11]/90 rounded-2xl sm:rounded-3xl border border-zinc-800/80 hover:border-orange-500/50 p-7 sm:p-8 flex flex-col justify-between transition-all duration-300 hover:shadow-2xl hover:shadow-orange-500/10 hover:-translate-y-2 backdrop-blur-xl overflow-hidden"
            >
              {/* Subtle orange lighting glow on top hover */}
              <div className="absolute -top-12 -right-12 w-28 h-28 bg-orange-500/10 rounded-full blur-2xl group-hover:scale-175 group-hover:bg-orange-500/20 transition-all duration-500 pointer-events-none" />

              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="w-12 h-12 rounded-2xl bg-orange-500/10 text-orange-400 border border-orange-500/25 flex items-center justify-center text-2xl shrink-0 group-hover:bg-[#ff6b00] group-hover:text-white group-hover:scale-110 group-hover:rotate-6 transition-all duration-300 shadow-md">
                    <Icon />
                  </div>
                  <span className="text-[10px] font-mono font-bold tracking-wider uppercase text-zinc-400 bg-zinc-900 px-3 py-1 rounded-full border border-zinc-800 group-hover:border-zinc-700 transition-colors">
                    {pillar.badge}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-white tracking-tight group-hover:text-orange-300 transition-colors leading-snug">
                  {pillar.title}
                </h3>

                <p className="text-sm text-zinc-400 mt-3 leading-relaxed font-normal">
                  {pillar.desc}
                </p>
              </div>

              <div className="mt-8 pt-4 border-t border-zinc-800/60">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 text-xs font-semibold text-[#ff6b00] hover:text-orange-300 transition-colors group/link cursor-pointer"
                >
                  <span>Learn How We Work</span>
                  <HiArrowRight className="text-sm group-hover/link:translate-x-1.5 transition-transform duration-200" />
                </Link>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default AboutPreview;
