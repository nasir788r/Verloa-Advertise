import React, { useEffect } from "react";
import SectionHeading from "@/components/ui/SectionHeading";
import {
  HiOutlineShoppingBag,
  HiOutlineCpuChip,
  HiOutlineHomeModern,
  HiOutlineHeart,
  HiOutlineAcademicCap,
  HiOutlineBuildingStorefront,
} from "react-icons/hi2";

// Industry Images
import indEcommerce from "@/assets/industries/ind-ecommerce.jpg";
import indSaas from "@/assets/industries/ind-saas.jpg";
import indRealestate from "@/assets/industries/ind-realestate.jpg";
import indHealthcare from "@/assets/industries/ind-healthcare.jpg";
import indEducation from "@/assets/industries/ind-education.jpg";
import indLocalbiz from "@/assets/industries/ind-localbiz.jpg";

import AOS from "aos";
import "aos/dist/aos.css";

const industries = [
  {
    icon: HiOutlineShoppingBag,
    title: "E-Commerce & D2C",
    desc: "Drive product discovery, maximize ROAS, and scale repeat customer purchases across global channels.",
    image: indEcommerce,
    tags: ["Meta & TikTok Ads", "Google Shopping", "Retention Funnels"],
  },
  {
    icon: HiOutlineCpuChip,
    title: "B2B SaaS & Tech",
    desc: "Generate qualified pipeline leads, book high-value demo calls, and lower customer acquisition costs.",
    image: indSaas,
    tags: ["LinkedIn Ads", "Google Search", "MQL to SQL Funnels"],
  },
  {
    icon: HiOutlineHomeModern,
    title: "Real Estate & Developers",
    desc: "Target high-net-worth buyers and property investors with high-intent lead generation funnels.",
    image: indRealestate,
    tags: ["Meta Lead Ads", "WhatsApp Funnels", "High-Ticket Retargeting"],
  },
  {
    icon: HiOutlineHeart,
    title: "Healthcare & Clinics",
    desc: "Build digital trust, dominate local search, and fill patient appointment schedules consistently.",
    image: indHealthcare,
    tags: ["Google Search Ads", "Local SEO", "Appointment Funnels"],
  },
  {
    icon: HiOutlineAcademicCap,
    title: "Education & EdTech",
    desc: "Connect with prospective students and scale enrollment with high-converting inbound funnels.",
    image: indEducation,
    tags: ["Webinar Funnels", "Social Campaigns", "Student Acquisition"],
  },
  {
    icon: HiOutlineBuildingStorefront,
    title: "Local Businesses & Services",
    desc: "Dominate Google Maps, capture local high-intent searches, and turn local traffic into repeat clients.",
    image: indLocalbiz,
    tags: ["Google Map Pack", "Local Search Ads", "Call Tracking"],
  },
];

const Industries = () => {
  useEffect(() => {
    AOS.init({ duration: 900, once: true });
    AOS.refresh();
  }, []);

  return (
    <div className="w-full select-none">
      <SectionHeading
        eyebrow="Industries"
        title="Industries We Help Grow"
        subtitle="Digital strategies built around your market, audience and business goals."
      />

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7 mt-8">
        {industries.map((industry, idx) => {
          const Icon = industry.icon;
          return (
            <div
              key={industry.title}
              data-aos="fade-up"
              data-aos-delay={idx * 100}
              className="group relative bg-[#0e0e11]/90 p-5 rounded-2xl sm:rounded-3xl border border-zinc-800/80 hover:border-orange-500/50 hover:shadow-2xl hover:shadow-orange-500/10 hover:-translate-y-2 transition-all duration-300 flex flex-col justify-between overflow-hidden backdrop-blur-xl"
            >
              {/* Subtle ambient hover glow */}
              <div className="absolute -top-12 -right-12 w-28 h-28 bg-orange-500/10 rounded-full blur-2xl group-hover:scale-175 group-hover:bg-orange-500/20 transition-all duration-500 pointer-events-none" />

              <div>
                {/* Top Photographic Visual with Floating Icon Badge */}
                <div className="relative w-full h-44 sm:h-48 rounded-xl overflow-hidden mb-4 bg-zinc-950 border border-white/5">
                  <img
                    src={industry.image}
                    alt={industry.title}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-700 ease-out"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent pointer-events-none" />

                  {/* Floating Category Icon Badge */}
                  <div className="absolute bottom-3 left-3 w-10 h-10 rounded-xl bg-black/80 backdrop-blur-md text-orange-400 flex items-center justify-center text-xl shadow-md border border-orange-500/30 group-hover:bg-[#ff6b00] group-hover:text-white group-hover:scale-110 group-hover:rotate-6 transition-all duration-300">
                    <Icon />
                  </div>
                </div>

                {/* Card Title & Description */}
                <h3 className="text-lg sm:text-xl font-bold text-white tracking-tight group-hover:text-orange-400 transition-colors">
                  {industry.title}
                </h3>
                <p className="text-xs sm:text-sm text-zinc-400 mt-2 leading-relaxed font-normal">
                  {industry.desc}
                </p>
              </div>

              {/* Marketing Channels / Tactics Pills */}
              <div className="mt-5 pt-4 border-t border-zinc-800/70 flex flex-wrap gap-1.5">
                {industry.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-[11px] font-medium text-zinc-300 bg-zinc-900/90 px-2.5 py-1 rounded-md border border-zinc-800 group-hover:border-zinc-700 group-hover:text-white transition-colors"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Industries;
