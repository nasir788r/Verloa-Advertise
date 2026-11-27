import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import PageLayout from "@/components/layout/PageLayout";
import {
  HiOutlineSparkles,
  HiOutlineShieldCheck,
  HiOutlineChartBarSquare,
  HiOutlineCubeTransparent,
  HiArrowRight,
  HiCheckBadge,
} from "react-icons/hi2";
import { IoLogoLinkedin } from "react-icons/io";
import AOS from "aos";
import "aos/dist/aos.css";

// Founder's official studio photo
import founderImg from "@/assets/team/founder.jpg";

const corePillars = [
  {
    icon: HiOutlineChartBarSquare,
    title: "Full Commercial Alignment",
    desc: "We measure success by net profits, customer lifetime value, and blended CPA — never by vanity impressions or superficial clicks.",
  },
  {
    icon: HiOutlineShieldCheck,
    title: "Single Point of Accountability",
    desc: "Zero runarounds or junior account managers. You work directly with senior growth practitioners who own the outcome.",
  },
  {
    icon: HiOutlineCubeTransparent,
    title: "Radical Data Transparency",
    desc: "First-party server-side tracking, verified GA4 dashboards, and weekly performance reviews ensure you always know your true numbers.",
  },
];

const growthSteps = [
  {
    num: "01",
    title: "Paid Acquisition & Scale",
    desc: "Meta, Google, TikTok, and Snapchat ad campaigns engineered for maximum blended ROAS.",
  },
  {
    num: "02",
    title: "Organic Search Authority",
    desc: "Technical SEO, keyword architecture, and high-domain authority backlinks that compound.",
  },
  {
    num: "03",
    title: "Direct-Response Video & UGC",
    desc: "High-CTR creative hooks, authentic creator UGC, and persuasive social media assets.",
  },
  {
    num: "04",
    title: "Web Architecture & CRO",
    desc: "Sub-second responsive websites, dedicated sales landing pages, and conversion funnels.",
  },
  {
    num: "05",
    title: "Executive Growth Strategy",
    desc: "Unit economics modeling, competitor dissection, and holistic go-to-market roadmaps.",
  },
];

const AboutPage = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
    AOS.init({ duration: 900, once: true });
    AOS.refresh();
  }, []);

  return (
    <PageLayout>
      <div className="w-full select-none text-white max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 sm:pt-36 pb-20">
        {/* =========================================================================
            HERO HEADER MATCHING ABOUT REFERENCE SCREENSHOT
           ========================================================================= */}
        <div data-aos="fade-up" className="max-w-4xl mb-16 sm:mb-24">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-semibold uppercase tracking-wider text-orange-400 bg-orange-950/40 border border-orange-500/30 backdrop-blur-md mb-6 shadow-sm shadow-orange-500/10">
            <span className="w-1.5 h-1.5 rounded-full bg-orange-500" />
            <span>About Us</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-7xl font-extrabold tracking-tight text-white leading-[1.1]">
            We Build Brands That Grow:{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#ff6b00] via-[#fb923c] to-[#f59e0b]">
              On Purpose.
            </span>
          </h1>

          <p className="mt-6 text-sm sm:text-base md:text-xl text-zinc-400 leading-relaxed font-normal max-w-3xl">
            Velora Advertise partners with ambitious businesses worldwide to
            drive measurable growth through SEO, paid media, brand strategy, and
            high-performing web experiences.
          </p>
        </div>

        {/* =========================================================================
            SECTION: FOUNDER / WHO WE ARE SPOTLIGHT (FEATURING USER'S IMAGE)
           ========================================================================= */}
        <div
          data-aos="fade-up"
          className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center mb-24 sm:mb-32">
          {/* Left Column: Founder's Portrait Card */}
          <div className="lg:col-span-5 w-full">
            <div className="group relative rounded-3xl overflow-hidden border border-zinc-800/90 bg-[#0e0e11] shadow-2xl shadow-black/80 hover:border-orange-500/50 transition-all duration-500">
              {/* Subtle back ambient glow */}
              <div className="absolute -top-16 -right-16 w-44 h-44 bg-orange-500/15 rounded-full blur-3xl pointer-events-none group-hover:scale-125 transition-transform duration-700" />

              <div className="relative aspect-[3/4] w-full overflow-hidden bg-zinc-950">
                <img
                  src={founderImg}
                  alt="Founder & CEO"
                  className="w-full h-full object-cover object-top group-hover:scale-104 transition-transform duration-700 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0e0e11] via-transparent to-transparent pointer-events-none" />

                {/* Badge Overlay */}
                <div className="absolute top-4 left-4">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-mono font-bold tracking-wider uppercase text-orange-300 bg-black/80 border border-orange-500/40 backdrop-blur-md shadow-md">
                    <HiCheckBadge className="text-orange-400 text-xs" />
                    FOUNDER & CEO
                  </span>
                </div>

                {/* Bottom Card Identity */}
                <div className="absolute bottom-5 left-5 right-5">
                  <div className="bg-black/75 backdrop-blur-md border border-white/10 p-4 rounded-2xl">
                    <h3 className="text-base sm:text-lg font-bold text-white tracking-tight">
                      Leadership That Executes
                    </h3>
                    <p className="text-xs text-zinc-400 mt-0.5">
                      Direct strategic oversight on all client growth roadmaps.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Mission & Philosophy */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider text-orange-400 bg-orange-950/40 border border-orange-500/30 backdrop-blur-md mb-4 self-start">
              <HiOutlineSparkles className="text-orange-400 text-xs" />
              <span>WHO WE ARE</span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-tight">
              Built for marketing that earns its{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#ff6b00] to-[#f59e0b]">
                return.
              </span>
            </h2>

            <div className="space-y-4 text-xs sm:text-sm md:text-base text-zinc-400 leading-relaxed font-normal mt-6">
              <p>
                Traditional agency models are broken. They sell billable hours,
                superficial impressions, and bloated slide decks that rarely
                translate into tangible bottom-line growth.
              </p>
              <p>
                We built Velora Advertise on a fundamentally different premise: complete
                commercial alignment. Every media dollar deployed, every
                creative produced, and every funnel built is engineered to
                generate measurable enterprise value.
              </p>
              <p>
                When you partner with us, you work directly with seasoned growth
                operators who treat your budget like our own.
              </p>
            </div>

            {/* Performance Stats Bar */}
            <div className="mt-8 pt-6 border-t border-zinc-800/80 grid grid-cols-3 gap-4">
              <div>
                <div className="text-2xl sm:text-3xl font-extrabold font-mono text-white">
                  $40M+
                </div>
                <div className="text-[11px] text-zinc-400 font-medium mt-0.5">
                  Revenue Generated
                </div>
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-extrabold font-mono text-[#ff6b00]">
                  3.8x
                </div>
                <div className="text-[11px] text-zinc-400 font-medium mt-0.5">
                  Average ROAS
                </div>
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-extrabold font-mono text-white">
                  100+
                </div>
                <div className="text-[11px] text-zinc-400 font-medium mt-0.5">
                  Brands Scaled
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* =========================================================================
            SECTION: PHILOSOPHY ("Marketing systems that compound.")
           ========================================================================= */}
        <div
          data-aos="fade-up"
          className="mb-24 sm:mb-32 py-10 border-y border-zinc-800/70">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5">
              <span className="text-[11px] font-mono uppercase tracking-wider text-orange-400 font-semibold mb-2 block">
                OUR PHILOSOPHY
              </span>
              <h3 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white tracking-tight leading-snug">
                Marketing systems that{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#ff6b00] to-[#f59e0b]">
                  compound.
                </span>
              </h3>
            </div>
            <div className="lg:col-span-7">
              <p className="text-xs sm:text-sm md:text-base text-zinc-400 leading-relaxed font-normal">
                We reject one-off tactics. Sustainable brand scale requires
                connected funnels where paid traffic, organic search, persuasive
                creative, and conversion rate optimization work in continuous
                synergy to lower customer acquisition costs.
              </p>
            </div>
          </div>
        </div>

        {/* =========================================================================
            SECTION: CLEAR THINKING. CONNECTED EXECUTION. (3 PILLARS)
           ========================================================================= */}
        <div data-aos="fade-up" className="mb-24 sm:mb-32">
          <div className="max-w-3xl mb-12">
            <span className="text-[11px] font-mono uppercase tracking-wider text-orange-400 font-semibold mb-2 block">
              CORE PRINCIPLES
            </span>
            <h3 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Clear thinking.{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#ff6b00] to-[#f59e0b]">
                Connected execution.
              </span>
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-7">
            {corePillars.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="group relative bg-[#0e0e11]/90 rounded-2xl sm:rounded-3xl border border-zinc-800/80 hover:border-orange-500/50 p-7 flex flex-col justify-between transition-all duration-300 hover:shadow-2xl hover:shadow-orange-500/10 hover:-translate-y-1.5 backdrop-blur-xl">
                  <div>
                    <div className="w-11 h-11 rounded-xl bg-orange-500/10 border border-orange-500/25 flex items-center justify-center text-orange-400 text-xl mb-5 group-hover:bg-[#ff6b00] group-hover:text-white transition-all duration-300">
                      <Icon />
                    </div>
                    <h4 className="text-lg font-bold text-white tracking-tight group-hover:text-orange-300 transition-colors">
                      {pillar.title}
                    </h4>
                    <p className="text-xs sm:text-sm text-zinc-400 mt-3 leading-relaxed font-normal">
                      {pillar.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* =========================================================================
            SECTION: EVERYTHING YOUR GROWTH NEEDS (NUMBERED 01-05)
           ========================================================================= */}
        <div data-aos="fade-up" className="mb-24 sm:mb-32">
          <div className="max-w-3xl mb-12">
            <span className="text-[11px] font-mono uppercase tracking-wider text-orange-400 font-semibold mb-2 block">
              COMPREHENSIVE CAPABILITIES
            </span>
            <h3 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Everything your growth{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#ff6b00] to-[#f59e0b]">
                needs.
              </span>
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {growthSteps.map((step) => (
              <div
                key={step.num}
                className="group bg-[#0e0e11]/90 rounded-2xl border border-zinc-800/80 hover:border-orange-500/40 p-6 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 backdrop-blur-xl">
                <div>
                  <span className="text-3xl font-extrabold font-mono text-zinc-600 group-hover:text-orange-400 transition-colors block mb-3">
                    {step.num}
                  </span>
                  <h4 className="text-base font-bold text-white tracking-tight mb-2 group-hover:text-orange-300 transition-colors">
                    {step.title}
                  </h4>
                  <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed font-normal">
                    {step.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* =========================================================================
            SECTION: ONE TEAM. ZERO EXCUSES. (ONLY FOUNDER'S IMAGE AS REQUESTED)
           ========================================================================= */}
        <div data-aos="fade-up" className="mb-24 sm:mb-32 text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-semibold uppercase tracking-wider text-orange-400 bg-orange-950/40 border border-orange-500/30 backdrop-blur-md mb-4 shadow-sm shadow-orange-500/10">
            <HiOutlineSparkles className="text-orange-400 text-xs" />
            <span>EXECUTIVE LEADERSHIP</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-tight">
            ONE TEAM.{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#ff6b00] via-[#fb923c] to-[#f59e0b]">
              ZERO EXCUSES.
            </span>
          </h2>

          <p className="mt-3 text-sm sm:text-base text-zinc-400 max-w-xl mx-auto leading-relaxed font-normal mb-12">
            A dedicated performance growth firm led by obsessive execution and
            direct client partnership.
          </p>

          {/* Prominent Featured Founder Card (No other random people) */}
          <div className="max-w-xl mx-auto">
            <div className="group relative bg-[#0e0e11]/95 rounded-3xl border border-zinc-800/90 hover:border-orange-500/60 p-6 sm:p-8 flex flex-col items-center transition-all duration-300 hover:shadow-2xl hover:shadow-orange-500/15 backdrop-blur-2xl">
              {/* Back ambient radial glow */}
              <div className="absolute -top-16 left-1/2 -translate-x-1/2 w-48 h-48 bg-orange-500/15 rounded-full blur-3xl pointer-events-none" />

              {/* Portrait Frame */}
              <div className="relative w-44 h-44 sm:w-52 sm:h-52 rounded-2xl overflow-hidden border-2 border-orange-500/30 shadow-2xl mb-6 group-hover:border-orange-500 transition-colors">
                <img
                  src={founderImg}
                  alt="Founder & CEO"
                  className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500 ease-out"
                />
              </div>

              {/* Founder Information */}
              <div className="inline-block px-3 py-1 rounded-full text-[10px] font-mono font-bold tracking-wider uppercase text-orange-400 bg-orange-950/50 border border-orange-500/30 mb-3">
                FOUNDER & MANAGING DIRECTOR
              </div>

              <h3 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight">
                Executive Leadership
              </h3>

              <p className="text-xs sm:text-sm text-zinc-400 mt-2 text-center max-w-md leading-relaxed">
                "We don't manage accounts — we build category-defining market
                leaders through relentless optimization, deep commercial
                alignment, and full-funnel execution."
              </p>

              {/* Connect Actions */}
              <div className="mt-6 pt-5 border-t border-zinc-800/80 w-full flex items-center justify-center gap-4">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-gradient-to-r from-[#ff6b00] to-[#f59e0b] hover:from-[#ea580c] hover:to-[#d97706] text-white font-semibold text-xs sm:text-sm shadow-lg shadow-orange-500/25 transition-all duration-300">
                  <span>Schedule a Direct Call</span>
                  <HiArrowRight className="text-xs" />
                </Link>

                <a
                  href="https://www.linkedin.com/in/muhammad-nasir-62a235399/"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                  className="w-9 h-9 rounded-full bg-zinc-900 border border-zinc-800 flex items-center justify-center text-zinc-400 hover:text-white hover:border-orange-500 transition-all duration-200">
                  <IoLogoLinkedin size="16px" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* =========================================================================
            SECTION: BOTTOM CTA (MATCHING SCREENSHOT)
           ========================================================================= */}
        <div data-aos="fade-up">
          <div className="relative rounded-3xl overflow-hidden border border-orange-500/30 bg-gradient-to-b from-[#14121a] via-[#0d0d12] to-[#080808] px-6 py-14 sm:px-12 sm:py-20 text-center shadow-2xl shadow-orange-950/20 backdrop-blur-2xl max-w-4xl mx-auto">
            <div className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-80 h-80 bg-orange-500/15 rounded-full blur-3xl" />

            <div className="relative z-10 max-w-2xl mx-auto">
              <span className="text-[11px] font-mono uppercase tracking-wider text-orange-400 font-semibold mb-3 block">
                LET'S PARTNER
              </span>

              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-tight">
                Want to work with a team that treats your growth like{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#ff6b00] via-[#fb923c] to-[#f59e0b]">
                  our own?
                </span>
              </h2>

              <p className="mt-4 text-xs sm:text-sm md:text-base text-zinc-400 leading-relaxed font-normal">
                Schedule a 30-minute discovery session with our executive team.
                We will review your current customer acquisition funnels and
                outline high-ROI growth opportunities.
              </p>

              <div className="mt-8 flex justify-center">
                <Link to="/contact">
                  <button className="px-8 sm:px-10 py-3.5 sm:py-4 rounded-full font-bold text-xs sm:text-sm md:text-base bg-gradient-to-r from-[#ff6b00] to-[#f59e0b] hover:from-[#ea580c] hover:to-[#d97706] text-white shadow-xl shadow-orange-600/30 hover:shadow-orange-500/50 hover:scale-105 active:scale-95 transition-all duration-300 cursor-pointer flex items-center gap-2 group">
                    <span>Schedule a Strategy Call</span>
                    <HiArrowRight className="text-sm group-hover:translate-x-1.5 transition-transform" />
                  </button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </PageLayout>
  );
};

export default AboutPage;
