import React, { useEffect, useState } from "react";
import { useParams, Navigate, Link } from "react-router-dom";
import PageLayout from "@/components/layout/PageLayout";
import {
  HiCheckCircle,
  HiArrowLeft,
  HiArrowRight,
  HiPlus,
} from "react-icons/hi2";
import { getServiceBySlug } from "@/data/servicesData";
import AOS from "aos";
import "aos/dist/aos.css";

const ServiceDetailPage = () => {
  const { slug } = useParams();
  const service = getServiceBySlug(slug);
  const [openFaq, setOpenFaq] = useState(null);

  useEffect(() => {
    window.scrollTo(0, 0);
    AOS.init({ duration: 900, once: true });
    AOS.refresh();
  }, [slug]);

  if (!service) {
    return <Navigate to="/services" replace />;
  }

  const toggleFaq = (index) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  return (
    <PageLayout>
      <div className="w-full select-none text-white max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 sm:pt-36 pb-20">
        {/* =========================================================================
            HERO HEADER MATCHING SCREENSHOT 2
           ========================================================================= */}
        <div data-aos="fade-up" className="max-w-4xl">
          {/* Eyebrow Pill */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-semibold uppercase tracking-wider text-orange-400 bg-orange-950/40 border border-orange-500/30 backdrop-blur-md mb-6 shadow-sm shadow-orange-500/10">
            <span className="w-1.5 h-1.5 rounded-full bg-orange-500" />
            <span>Our Services</span>
          </div>

          {/* Main Headline */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-tight">
            {service.brandTitle || service.title}{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#ff6b00] via-[#fb923c] to-[#f59e0b]">
              for Growth
            </span>
          </h1>

          {/* Subheading */}
          <h2 className="text-xl sm:text-2xl font-bold text-zinc-200 mt-4 tracking-tight">
            {service.subheadline || "Maximize ROI on Every Ad Dollar"}
          </h2>

          {/* Description */}
          <p className="mt-4 text-sm sm:text-base md:text-lg text-zinc-400 leading-relaxed font-normal max-w-3xl">
            {service.headline || service.shortDesc}
          </p>

          {/* Back link */}
          <div className="mt-6">
            <Link
              to="/services"
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#ff6b00] hover:text-orange-300 transition-colors group"
            >
              <HiArrowLeft className="text-xs group-hover:-translate-x-1 transition-transform" />
              <span>All Services</span>
            </Link>
          </div>
        </div>

        {/* =========================================================================
            SECTION: WHAT YOU GET (MATCHING SCREENSHOT 2)
           ========================================================================= */}
        <div data-aos="fade-up" className="mt-20 sm:mt-24">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-white mb-8">
            What You{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#ff6b00] via-[#fb923c] to-[#f59e0b]">
              Get
            </span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {service.whatYouGet?.map((item, idx) => (
              <div
                key={idx}
                className="group relative bg-[#0e0e11]/90 rounded-2xl border border-zinc-800/80 hover:border-orange-500/40 p-4 sm:p-5 flex items-center gap-3.5 transition-all duration-300 hover:shadow-xl hover:shadow-orange-500/10 hover:-translate-y-1 backdrop-blur-xl"
              >
                <div className="w-8 h-8 rounded-full bg-orange-500/15 border border-orange-500/30 flex items-center justify-center text-orange-400 shrink-0 group-hover:bg-[#ff6b00] group-hover:text-white transition-colors">
                  <HiCheckCircle className="text-lg" />
                </div>
                <span className="text-xs sm:text-sm font-medium text-zinc-200 group-hover:text-white transition-colors">
                  {item}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* =========================================================================
            SECTION: OUR PROCESS (MATCHING SCREENSHOT 2)
           ========================================================================= */}
        <div data-aos="fade-up" className="mt-20 sm:mt-28">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-white mb-8">
            Our{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#ff6b00] via-[#fb923c] to-[#f59e0b]">
              Process
            </span>
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
            {service.processSteps?.map((step) => (
              <div
                key={step.num}
                className="group relative bg-[#0e0e11]/90 rounded-2xl sm:rounded-3xl border border-zinc-800/80 hover:border-orange-500/50 p-6 sm:p-7 flex flex-col justify-between transition-all duration-300 hover:shadow-2xl hover:shadow-orange-500/10 hover:-translate-y-2 backdrop-blur-xl"
              >
                <div>
                  <span className="text-3xl sm:text-4xl font-light text-zinc-500 block mb-4 font-mono group-hover:text-orange-400 transition-colors">
                    {step.num}
                  </span>
                  <h3 className="text-base sm:text-lg font-bold text-white tracking-tight mb-2 group-hover:text-orange-300 transition-colors">
                    {step.step}
                  </h3>
                  <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed font-normal">
                    {step.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* =========================================================================
            SECTION: FREQUENTLY ASKED QUESTIONS (MATCHING SCREENSHOT 2)
           ========================================================================= */}
        {service.faqs && service.faqs.length > 0 && (
          <div data-aos="fade-up" className="mt-20 sm:mt-28 max-w-4xl mx-auto">
            <div className="text-center mb-10">
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-white">
                Frequently Asked{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#ff6b00] via-[#fb923c] to-[#f59e0b]">
                  Questions
                </span>
              </h2>
            </div>

            <div className="space-y-4">
              {service.faqs.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={idx}
                    className={`rounded-2xl border transition-all duration-300 bg-[#0e0e11]/90 backdrop-blur-xl overflow-hidden ${
                      isOpen
                        ? "border-orange-500/60 shadow-lg shadow-orange-500/5 bg-[#121216]"
                        : "border-zinc-800/80 hover:border-zinc-700"
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => toggleFaq(idx)}
                      className="flex justify-between items-center gap-4 w-full p-5 text-left cursor-pointer transition-colors duration-300"
                    >
                      <span
                        className={`text-sm sm:text-base font-semibold tracking-tight transition-colors ${
                          isOpen ? "text-orange-400" : "text-white hover:text-orange-300"
                        }`}
                      >
                        {faq.question}
                      </span>

                      <div
                        className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 border transition-all duration-300 ${
                          isOpen
                            ? "bg-orange-500/20 text-orange-400 border-orange-500/40 rotate-45"
                            : "bg-zinc-900 text-zinc-400 border-zinc-800"
                        }`}
                      >
                        <HiPlus className="text-xs" />
                      </div>
                    </button>

                    <div
                      className={`grid transition-[grid-template-rows] duration-300 ease-out ${
                        isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                      }`}
                    >
                      <div className="overflow-hidden">
                        <p className="px-5 pb-5 text-xs sm:text-sm text-zinc-400 leading-relaxed font-normal">
                          {faq.answer}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* =========================================================================
            SECTION: READY TO GET STARTED? CTA (MATCHING SCREENSHOT 2)
           ========================================================================= */}
        <div data-aos="fade-up" className="mt-20 sm:mt-28">
          <div className="relative rounded-3xl overflow-hidden border border-orange-500/30 bg-gradient-to-b from-[#14121a] via-[#0d0d12] to-[#080808] px-6 py-14 sm:px-12 sm:py-20 text-center shadow-2xl shadow-orange-950/20 backdrop-blur-2xl max-w-4xl mx-auto">
            {/* Background Ambient Glow */}
            <div className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-80 h-80 bg-orange-500/15 rounded-full blur-3xl" />

            <div className="relative z-10 max-w-2xl mx-auto">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-tight">
                Ready to Get{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#ff6b00] via-[#fb923c] to-[#f59e0b]">
                  Started?
                </span>
              </h2>

              <p className="mt-4 text-xs sm:text-sm md:text-base text-zinc-400 leading-relaxed font-normal">
                Let's discuss how {service.brandTitle || service.title} can drive predictable growth for your business.
              </p>

              <div className="mt-8 flex justify-center">
                <Link to="/contact">
                  <button className="px-8 sm:px-10 py-3.5 sm:py-4 rounded-full font-bold text-xs sm:text-sm md:text-base bg-gradient-to-r from-[#ff6b00] to-[#f59e0b] hover:from-[#ea580c] hover:to-[#d97706] text-white shadow-xl shadow-orange-600/30 hover:shadow-orange-500/50 hover:scale-105 active:scale-95 transition-all duration-300 cursor-pointer flex items-center gap-2 group">
                    <span>Book a Free Consultation</span>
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

export default ServiceDetailPage;
