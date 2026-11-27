import React, { useEffect } from "react";
import { useParams, Navigate, Link } from "react-router-dom";
import PageLayout from "@/components/layout/PageLayout";
import {
  HiArrowLeft,
  HiArrowRight,
  HiOutlineSparkles,
} from "react-icons/hi2";
import { getCaseStudyBySlug } from "@/data/caseStudiesData";
import AOS from "aos";
import "aos/dist/aos.css";

const CaseStudyDetailPage = () => {
  const { slug } = useParams();
  const study = getCaseStudyBySlug(slug);

  useEffect(() => {
    window.scrollTo(0, 0);
    AOS.init({ duration: 900, once: true });
    AOS.refresh();
  }, [slug]);

  if (!study) {
    return <Navigate to="/casestudies" replace />;
  }

  return (
    <PageLayout>
      <div className="w-full select-none text-white max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 sm:pt-36 pb-20">
        {/* =========================================================================
            TOP NAV & BREADCRUMBS MATCHING SCREENSHOT 2
           ========================================================================= */}
        <div data-aos="fade-down" className="mb-6 flex items-center justify-between">
          <Link
            to="/casestudies"
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#ff6b00] hover:text-orange-300 transition-colors group"
          >
            <HiArrowLeft className="text-xs group-hover:-translate-x-1 transition-transform" />
            <span>Back to Case Studies</span>
          </Link>
        </div>

        {/* =========================================================================
            TITLE & TAGLINE MATCHING SCREENSHOT 2
           ========================================================================= */}
        <div data-aos="fade-up" className="text-center max-w-3xl mx-auto mb-10 sm:mb-12">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-tight">
            {study.title}
          </h1>

          <p className="mt-4 text-sm sm:text-base md:text-lg text-zinc-400 font-normal leading-relaxed">
            {study.tagline}
          </p>
        </div>

        {/* =========================================================================
            HERO IMAGE BANNER MATCHING SCREENSHOT 2
           ========================================================================= */}
        <div
          data-aos="fade-up"
          className="relative w-full h-64 sm:h-96 md:h-[480px] rounded-3xl overflow-hidden border border-zinc-800 shadow-2xl mb-16 sm:mb-20 bg-zinc-950 group"
        >
          <img
            src={study.image}
            alt={study.title}
            className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-700 ease-out"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />
        </div>

        {/* =========================================================================
            SECTION 01: THE CHALLENGE
           ========================================================================= */}
        <div data-aos="fade-up" className="mb-14 sm:mb-16">
          <div className="rounded-3xl bg-[#0e0e11]/95 border border-zinc-800/90 p-7 sm:p-10 backdrop-blur-2xl">
            <div className="flex items-center gap-3.5 mb-5">
              <div className="w-10 h-10 rounded-2xl bg-orange-500/20 text-[#ff6b00] border border-orange-500/40 flex items-center justify-center font-mono font-bold text-sm shrink-0">
                01
              </div>
              <div>
                <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                  The Challenge
                </h2>
                <p className="text-xs text-zinc-500 font-mono mt-0.5">
                  {study.challenge?.headline}
                </p>
              </div>
            </div>

            <div className="space-y-4 text-xs sm:text-sm md:text-base text-zinc-400 leading-relaxed font-normal">
              {study.challenge?.paragraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </div>
        </div>

        {/* =========================================================================
            SECTION 02: OUR STRATEGY
           ========================================================================= */}
        <div data-aos="fade-up" className="mb-14 sm:mb-16">
          <div className="rounded-3xl bg-[#0e0e11]/95 border border-zinc-800/90 p-7 sm:p-10 backdrop-blur-2xl">
            <div className="flex items-center gap-3.5 mb-5">
              <div className="w-10 h-10 rounded-2xl bg-orange-500/20 text-[#ff6b00] border border-orange-500/40 flex items-center justify-center font-mono font-bold text-sm shrink-0">
                02
              </div>
              <div>
                <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                  Our Strategy
                </h2>
                <p className="text-xs text-zinc-500 font-mono mt-0.5">
                  {study.strategy?.headline}
                </p>
              </div>
            </div>

            <div className="space-y-4 text-xs sm:text-sm md:text-base text-zinc-400 leading-relaxed font-normal">
              {study.strategy?.paragraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </div>
        </div>

        {/* =========================================================================
            SECTION 03: WHAT WE DID
           ========================================================================= */}
        <div data-aos="fade-up" className="mb-14 sm:mb-16">
          <div className="flex items-center gap-2.5 mb-6">
            <div className="w-7 h-7 rounded-lg bg-orange-500/10 text-orange-400 border border-orange-500/30 flex items-center justify-center text-sm">
              <HiOutlineSparkles />
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
              What We Did
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {study.whatWeDid?.map((item, idx) => (
              <div
                key={idx}
                className="bg-[#0e0e11]/90 rounded-2xl border border-zinc-800/80 p-5 flex items-start gap-3.5 backdrop-blur-xl"
              >
                <span className="w-2 h-2 rounded-full bg-[#ff6b00] shrink-0 mt-2" />
                <span className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
                  {item}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* =========================================================================
            SECTION 04: THE RESULTS (3x3 METRICS GRID MATCHING SCREENSHOT 2)
           ========================================================================= */}
        <div data-aos="fade-up" className="mb-14 sm:mb-16">
          <div className="flex items-center gap-2.5 mb-6">
            <div className="w-7 h-7 rounded-lg bg-orange-500/10 text-orange-400 border border-orange-500/30 flex items-center justify-center text-sm">
              <HiOutlineSparkles />
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
              The Results
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {study.results?.map((res, idx) => (
              <div
                key={idx}
                className="bg-[#0e0e11]/90 rounded-2xl border border-zinc-800/80 p-6 flex flex-col justify-between hover:border-orange-500/40 transition-colors"
              >
                <span className="text-[10px] font-mono uppercase tracking-wider text-zinc-400 font-semibold mb-2">
                  {res.label}
                </span>
                <span className="text-2xl sm:text-3xl font-extrabold font-mono text-transparent bg-clip-text bg-gradient-to-r from-[#ff6b00] to-[#f59e0b]">
                  {res.value}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* =========================================================================
            SECTION 05: KEY PERFORMANCE HIGHLIGHTS
           ========================================================================= */}
        <div data-aos="fade-up" className="mb-14 sm:mb-16">
          <div className="rounded-3xl bg-[#0e0e11]/95 border border-zinc-800/90 p-7 sm:p-10 backdrop-blur-2xl">
            <h2 className="text-lg sm:text-xl font-bold text-white tracking-tight mb-5">
              Key Performance Highlights
            </h2>

            <div className="space-y-3">
              {study.highlights?.map((hl, idx) => (
                <div key={idx} className="flex items-start gap-3 text-xs sm:text-sm text-zinc-300">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#ff6b00] shrink-0 mt-2" />
                  <span className="leading-relaxed">{hl}</span>
                </div>
              ))}
            </div>
          </div>
        </div>



        {/* =========================================================================
            BOTTOM LINK & CTA
           ========================================================================= */}
        <div data-aos="fade-up" className="text-center pt-8 border-t border-zinc-800">
          <Link
            to="/casestudies"
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-zinc-300 hover:text-white transition-colors group mb-16"
          >
            <span>Explore More Case Studies</span>
            <HiArrowRight className="text-[#ff6b00] group-hover:translate-x-1.5 transition-transform" />
          </Link>

          {/* CTA Banner */}
          <div className="relative rounded-3xl overflow-hidden border border-orange-500/30 bg-gradient-to-b from-[#14121a] via-[#0d0d12] to-[#080808] px-6 py-14 sm:px-12 sm:py-20 text-center shadow-2xl shadow-orange-950/20 backdrop-blur-2xl">
            <div className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-80 h-80 bg-orange-500/15 rounded-full blur-3xl" />

            <div className="relative z-10 max-w-2xl mx-auto">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-tight">
                Want Results Like{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#ff6b00] via-[#fb923c] to-[#f59e0b]">
                  These?
                </span>
              </h2>

              <p className="mt-4 text-xs sm:text-sm md:text-base text-zinc-400 leading-relaxed font-normal">
                Let's discuss how we can engineer a custom full-funnel growth campaign for your business.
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

export default CaseStudyDetailPage;
