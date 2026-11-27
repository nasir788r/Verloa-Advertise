import React, { useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import PageLayout from "@/components/layout/PageLayout";
import {
  HiArrowUpRight,
  HiArrowRight,
} from "react-icons/hi2";
import { caseStudiesData } from "@/data/caseStudiesData";
import AOS from "aos";
import "aos/dist/aos.css";

const CaseStudiesPage = () => {
  const navigate = useNavigate();

  useEffect(() => {
    window.scrollTo(0, 0);
    AOS.init({ duration: 900, once: true });
    AOS.refresh();
  }, []);

  return (
    <PageLayout>
      <div className="w-full select-none text-white max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 sm:pt-36 pb-20">
        {/* =========================================================================
            HEADER MATCHING CASE STUDIES SCREENSHOT 1
           ========================================================================= */}
        <div data-aos="fade-up" className="max-w-3xl mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-semibold uppercase tracking-wider text-orange-400 bg-orange-950/40 border border-orange-500/30 backdrop-blur-md mb-6 shadow-sm shadow-orange-500/10">
            <span className="w-1.5 h-1.5 rounded-full bg-orange-500" />
            <span>Case Studies</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-7xl font-extrabold tracking-tight text-white leading-[1.1]">
            Results That Speak{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#ff6b00] via-[#fb923c] to-[#f59e0b]">
              Louder
            </span>
          </h1>

          <p className="mt-5 text-sm sm:text-base md:text-lg text-zinc-400 leading-relaxed font-normal max-w-2xl">
            Real campaigns, real metrics, real growth. Explore how Velora Advertise helps ambitious businesses worldwide achieve measurable outcomes.
          </p>
        </div>

        {/* =========================================================================
            3-COLUMN CASE STUDY CARDS GRID
           ========================================================================= */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
          {caseStudiesData.map((study, idx) => (
            <div
              key={study.slug}
              data-aos="fade-up"
              data-aos-delay={idx * 100}
              onClick={() => navigate(`/casestudies/${study.slug}`)}
              className="group relative bg-[#0e0e11]/95 rounded-2xl sm:rounded-3xl border border-zinc-800/80 hover:border-orange-500/50 p-5 sm:p-6 flex flex-col justify-between transition-all duration-300 hover:shadow-2xl hover:shadow-orange-500/10 hover:-translate-y-2 cursor-pointer backdrop-blur-xl overflow-hidden"
            >
              {/* Subtle top hover ambient glow */}
              <div className="absolute -top-12 -right-12 w-28 h-28 bg-orange-500/10 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-500 pointer-events-none" />

              <div>
                {/* Photo Banner without service/industry overlay */}
                <div className="relative w-full h-48 sm:h-52 rounded-xl sm:rounded-2xl overflow-hidden mb-5 bg-zinc-950 border border-white/5">
                  <img
                    src={study.image}
                    alt={study.title}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent pointer-events-none" />
                </div>

                {/* Title */}
                <h3 className="text-xl font-bold text-white tracking-tight group-hover:text-orange-400 transition-colors">
                  {study.title}
                </h3>

                {/* Description */}
                <p className="text-xs sm:text-sm text-zinc-400 mt-2 leading-relaxed font-normal">
                  {study.tagline}
                </p>
              </div>

              {/* Key Results Footer */}
              <div className="mt-6 pt-5 border-t border-zinc-800/80">
                <span className="text-[10px] font-mono uppercase tracking-wider text-zinc-500 font-semibold block mb-1">
                  KEY RESULTS
                </span>
                <p className="text-xs sm:text-sm font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#ff6b00] to-[#f59e0b] leading-snug">
                  {study.keyResult}
                </p>

                {/* Read Case Study Link */}
                <div className="mt-4 pt-2 flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#ff6b00] group-hover:text-orange-300 transition-colors">
                    <span>Read Case Study</span>
                    <HiArrowUpRight className="text-xs group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* =========================================================================
            BOTTOM CTA BANNER MATCHING SCREENSHOT 1
           ========================================================================= */}
        <div data-aos="fade-up" className="mt-24 sm:mt-32">
          <div className="relative rounded-3xl overflow-hidden border border-orange-500/30 bg-gradient-to-b from-[#14121a] via-[#0d0d12] to-[#080808] px-6 py-14 sm:px-12 sm:py-20 text-center shadow-2xl shadow-orange-950/20 backdrop-blur-2xl max-w-4xl mx-auto">
            <div className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-80 h-80 bg-orange-500/15 rounded-full blur-3xl" />

            <div className="relative z-10 max-w-2xl mx-auto">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-tight">
                Want Results Like{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#ff6b00] via-[#fb923c] to-[#f59e0b]">
                  These?
                </span>
              </h2>

              <p className="mt-4 text-xs sm:text-sm md:text-base text-zinc-400 leading-relaxed font-normal">
                Let's audit your marketing channels and design an aggressive growth plan tailored for your market.
              </p>

              <div className="mt-8 flex justify-center">
                <Link to="/contact">
                  <button className="px-8 sm:px-10 py-3.5 sm:py-4 rounded-full font-bold text-xs sm:text-sm md:text-base bg-gradient-to-r from-[#ff6b00] to-[#f59e0b] hover:from-[#ea580c] hover:to-[#d97706] text-white shadow-xl shadow-orange-600/30 hover:shadow-orange-500/50 hover:scale-105 active:scale-95 transition-all duration-300 cursor-pointer flex items-center gap-2 group">
                    <span>Start Your Growth Journey</span>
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

export default CaseStudiesPage;
