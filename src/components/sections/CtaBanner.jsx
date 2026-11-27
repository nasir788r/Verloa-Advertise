import React from "react";
import { Link } from "react-router-dom";
import { HiOutlineSparkles, HiArrowRight, HiCheckBadge } from "react-icons/hi2";
import { motion } from "framer-motion";

const CtaBanner = ({
  eyebrow = "GET STARTED TODAY",
  titlePrefix = "Ready to",
  titleHighlight = "Turn Your Digital Presence Into Growth?",
  subtitle = "Schedule a free 30-minute discovery call where our growth experts audit your current marketing setup and uncover high-ROI opportunities.",
  buttonText = "Schedule a Strategy Call",
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="relative rounded-3xl overflow-hidden border border-orange-500/30 hover:border-orange-500/50 bg-gradient-to-b from-[#14121a] via-[#0d0d12] to-[#080808] px-6 py-14 sm:px-12 sm:py-20 text-center shadow-2xl shadow-orange-950/20 backdrop-blur-2xl transition-colors duration-500"
    >
      {/* Top Vibrant Orange Accent Line */}
      <div className="absolute top-0 left-0 right-0 h-[2.5px] bg-gradient-to-r from-transparent via-[#ff6b00] to-transparent" />

      {/* Background Stardust & Animated Glow */}
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.18, 0.32, 0.18],
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="pointer-events-none absolute -top-32 left-1/2 -translate-x-1/2 w-96 h-96 bg-orange-500/20 rounded-full blur-3xl"
      />
      <div className="pointer-events-none absolute -bottom-32 left-1/2 -translate-x-1/2 w-80 h-80 bg-amber-500/10 rounded-full blur-3xl" />

      {/* Floating subtle grid background */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: `radial-gradient(rgba(255, 255, 255, 0.4) 1px, transparent 1px)`,
          backgroundSize: "24px 24px",
        }}
      />

      <div className="relative z-10 max-w-3xl mx-auto">
        {/* Eyebrow Pill */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-semibold uppercase tracking-wider text-orange-400 bg-orange-950/40 border border-orange-500/30 backdrop-blur-md mb-6 shadow-sm shadow-orange-500/10 hover:border-orange-400/50 transition-colors">
          <HiOutlineSparkles className="text-orange-400 text-sm animate-pulse" />
          <span>{eyebrow}</span>
        </div>

        {/* Headline */}
        <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-[3.35rem] font-bold tracking-tight text-white leading-[1.15]">
          {titlePrefix}{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#ff6b00] via-[#fb923c] to-[#f59e0b]">
            {titleHighlight}
          </span>
        </h2>

        {/* Subtitle */}
        <p className="mt-5 text-sm sm:text-base md:text-lg text-zinc-300 leading-relaxed font-normal max-w-2xl mx-auto">
          {subtitle}
        </p>

        {/* Action Buttons Row */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4 sm:gap-5">
          <Link to="/contact">
            <motion.button
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              className="px-8 sm:px-10 py-3.5 sm:py-4 rounded-full font-bold text-xs sm:text-sm md:text-base bg-gradient-to-r from-[#ff6b00] to-[#f59e0b] hover:from-[#ea580c] hover:to-[#d97706] text-white shadow-xl shadow-orange-600/30 hover:shadow-orange-500/50 transition-all duration-300 cursor-pointer flex items-center gap-2.5 group"
            >
              <span>{buttonText}</span>
              <HiArrowRight className="text-sm group-hover:translate-x-1.5 transition-transform" />
            </motion.button>
          </Link>

          <Link
            to="/casestudies"
            className="px-6 sm:px-7 py-3.5 sm:py-4 rounded-full text-xs sm:text-sm md:text-base font-semibold text-zinc-300 hover:text-white bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.08] hover:border-orange-500/40 transition-all duration-300 cursor-pointer flex items-center gap-2"
          >
            <span>Explore Case Studies</span>
          </Link>
        </div>

        {/* Risk Reversal Verified Badges */}
        <div className="mt-8 pt-2 flex flex-wrap items-center justify-center gap-2.5 sm:gap-3.5">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-zinc-900/90 border border-zinc-800 hover:border-orange-500/40 text-[11px] sm:text-xs text-zinc-300 font-medium shadow-sm transition-all duration-300 backdrop-blur-md">
            <HiCheckBadge className="text-emerald-400 text-sm shrink-0" />
            <span>No Long-Term Contracts</span>
          </div>

          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-zinc-900/90 border border-zinc-800 hover:border-orange-500/40 text-[11px] sm:text-xs text-zinc-300 font-medium shadow-sm transition-all duration-300 backdrop-blur-md">
            <HiCheckBadge className="text-emerald-400 text-sm shrink-0" />
            <span>Free Full-Funnel Audit</span>
          </div>

          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-zinc-900/90 border border-zinc-800 hover:border-orange-500/40 text-[11px] sm:text-xs text-zinc-300 font-medium shadow-sm transition-all duration-300 backdrop-blur-md">
            <HiCheckBadge className="text-emerald-400 text-sm shrink-0" />
            <span>Direct Access to Media Buyers</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default CtaBanner;
