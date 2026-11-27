import React from "react";
import { Link } from "react-router-dom";
import {
  HiOutlineMagnifyingGlass,
  HiOutlineLightBulb,
  HiOutlineRocketLaunch,
  HiOutlineArrowTrendingUp,
  HiOutlineSparkles,
  HiArrowRight,
} from "react-icons/hi2";
import { motion } from "framer-motion";

const steps = [
  {
    number: "01",
    tag: "PHASE 1",
    icon: HiOutlineMagnifyingGlass,
    title: "Discovery & Market Audit",
    desc: "We dive deep into your market data, competitor funnels, unit economics, and customer pain points to establish your baseline.",
    deliverables: ["Full Funnel Audit", "Competitor Blueprint", "Tracking Integrity Check"],
  },
  {
    number: "02",
    tag: "PHASE 2",
    icon: HiOutlineLightBulb,
    title: "Strategy & Architecture",
    desc: "We build your bespoke omnichannel growth roadmap, audience targeting matrices, offer messaging, and conversion landing pages.",
    deliverables: ["Channel Allocation", "Offer Positioning", "Creative Briefs & Angles"],
  },
  {
    number: "03",
    tag: "PHASE 3",
    icon: HiOutlineRocketLaunch,
    title: "Creative Production & Launch",
    desc: "Our creative studio and media buyers deploy high-converting video hooks, UGC assets, ad copy, and tracking setups across channels.",
    deliverables: ["High-CTR Ad Creatives", "Direct-Response UGC", "CAPI & Pixel Launch"],
  },
  {
    number: "04",
    tag: "PHASE 4",
    icon: HiOutlineArrowTrendingUp,
    title: "Optimization & Profitable Scale",
    desc: "We continuously test new creative variations, reallocate budget to winning campaigns, and scale ad spend profitably without fatigue.",
    deliverables: ["Weekly Multivariate Tests", "Budget Scaling", "Blended ROAS Reporting"],
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const WorkProcess = () => {
  return (
    <div className="w-full select-none">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6 }}
        className="text-center max-w-3xl mx-auto mb-12 sm:mb-16"
      >
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-semibold uppercase tracking-wider text-orange-400 bg-orange-950/40 border border-orange-500/30 backdrop-blur-md mb-4 shadow-sm shadow-orange-500/10 hover:border-orange-400/50 transition-colors">
          <HiOutlineSparkles className="text-orange-400 text-sm" />
          <span>OUR PROVEN FRAMEWORK</span>
        </div>

        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white leading-tight">
          How We Deliver{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#ff6b00] via-[#fb923c] to-[#f59e0b]">
            Predictable Growth
          </span>
        </h2>

        <p className="mt-4 text-sm sm:text-base md:text-lg text-zinc-400 leading-relaxed font-normal">
          A disciplined 4-stage execution system engineered to turn digital attention into compounded, measurable enterprise revenue.
        </p>
      </motion.div>

      {/* 4 Cards Grid with Staggered Entrance & Interactive Hover Elevation */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 relative"
      >
        {steps.map((step) => {
          const Icon = step.icon;
          return (
            <motion.div
              key={step.number}
              variants={cardVariants}
              whileHover={{ y: -8 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="group relative bg-[#0e0e11]/90 rounded-2xl sm:rounded-3xl border border-zinc-800/80 hover:border-orange-500/50 p-6 sm:p-7 flex flex-col justify-between transition-colors duration-300 hover:shadow-2xl hover:shadow-orange-500/10 backdrop-blur-xl overflow-hidden"
            >
              {/* Subtle top-right ambient glow */}
              <div className="absolute -top-16 -right-16 w-32 h-32 bg-orange-500/10 rounded-full blur-2xl group-hover:scale-175 group-hover:bg-orange-500/20 transition-all duration-500 pointer-events-none" />

              <div>
                {/* Top Number + Tag Header */}
                <div className="flex items-center justify-between mb-6 pb-4 border-b border-zinc-800/80">
                  <span className="text-3xl sm:text-4xl font-extrabold font-mono text-zinc-200 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-[#ff6b00] group-hover:to-[#f59e0b] transition-all duration-300">
                    {step.number}
                  </span>
                  <span className="px-2.5 py-1 rounded-full text-[10px] font-mono font-bold tracking-wider uppercase text-orange-400 bg-orange-950/40 border border-orange-500/30 group-hover:border-orange-400/50 transition-colors">
                    {step.tag}
                  </span>
                </div>

                {/* Step Icon & Title */}
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-9 h-9 rounded-xl bg-orange-500/10 text-orange-400 border border-orange-500/20 flex items-center justify-center text-lg shrink-0 group-hover:bg-[#ff6b00] group-hover:text-white group-hover:scale-110 group-hover:rotate-3 transition-all duration-300 shadow-sm">
                    <Icon />
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold text-white tracking-tight group-hover:text-orange-300 transition-colors leading-snug">
                    {step.title}
                  </h3>
                </div>

                <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed font-normal mt-3">
                  {step.desc}
                </p>
              </div>

              {/* Deliverables / Scope at bottom */}
              <div className="mt-6 pt-4 border-t border-zinc-800/70 flex flex-col gap-1.5">
                <span className="text-[10px] uppercase font-mono tracking-wider text-zinc-400 font-semibold mb-1">
                  Deliverables
                </span>
                {step.deliverables.map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-2 text-[11px] text-zinc-300"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#ff6b00] group-hover:scale-125 transition-transform" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          );
        })}
      </motion.div>

      {/* Bottom CTA text */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="mt-12 text-center"
      >
        <Link
          to="/contact"
          className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-zinc-300 hover:text-white transition-colors group cursor-pointer"
        >
          <span>Ready to put this framework to work for your brand?</span>
          <span className="text-[#ff6b00] group-hover:translate-x-1.5 transition-transform duration-200 flex items-center gap-1">
            Let's Talk <HiArrowRight className="text-sm" />
          </span>
        </Link>
      </motion.div>
    </div>
  );
};

export default WorkProcess;
