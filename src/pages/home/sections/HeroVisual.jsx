import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  HiSparkles,
  HiCheckBadge,
  HiArrowTrendingUp,
  HiOutlineBolt,
} from "react-icons/hi2";
import { SiMeta, SiGoogleads, SiTiktok } from "react-icons/si";

const channelData = {
  all: {
    name: "Blended Full-Funnel",
    roas: "4.8X",
    revenue: "$1,842,950",
    cpa: "-38.4%",
    reach: "1.4M Reach",
    graphPoints: "M 10 130 C 70 120, 120 95, 170 85 C 220 75, 270 45, 320 30 C 370 20, 420 10, 470 5",
    graphFill: "M 10 130 C 70 120, 120 95, 170 85 C 220 75, 270 45, 320 30 C 370 20, 420 10, 470 5 L 470 160 L 10 160 Z",
    markerText: "Scale Peak: 4.8x ROAS",
  },
  meta: {
    name: "Meta Ads (FB & IG)",
    roas: "5.1X",
    revenue: "$920,400",
    cpa: "$11.20 CPA",
    reach: "820K Impressions",
    graphPoints: "M 10 135 C 70 130, 120 110, 170 90 C 220 70, 270 55, 320 38 C 370 25, 420 15, 470 8",
    graphFill: "M 10 135 C 70 130, 120 110, 170 90 C 220 70, 270 55, 320 38 C 370 25, 420 15, 470 8 L 470 160 L 10 160 Z",
    markerText: "CAPI Optimized: 5.1x",
  },
  google: {
    name: "Google Search & PMax",
    roas: "5.4X",
    revenue: "$614,200",
    cpa: "$18.40 CPA",
    reach: "94% Commercial Intent",
    graphPoints: "M 10 140 C 70 125, 120 100, 170 95 C 220 90, 270 50, 320 35 C 370 18, 420 12, 470 6",
    graphFill: "M 10 140 C 70 125, 120 100, 170 95 C 220 90, 270 50, 320 35 C 370 18, 420 12, 470 6 L 470 160 L 10 160 Z",
    markerText: "PMax High-Intent: 5.4x",
  },
  tiktok: {
    name: "TikTok & Creator UGC",
    roas: "4.2X",
    revenue: "$308,350",
    cpa: "$0.04 CPV",
    reach: "1.8M Viral Views",
    graphPoints: "M 10 145 C 70 140, 120 120, 170 110 C 220 60, 270 55, 320 40 C 370 25, 420 20, 470 12",
    graphFill: "M 10 145 C 70 140, 120 120, 170 110 C 220 60, 270 55, 320 40 C 370 25, 420 20, 470 12 L 470 160 L 10 160 Z",
    markerText: "Viral Hook Spike: 4.2x",
  },
};

const HeroVisual = () => {
  const [activeChannel, setActiveChannel] = useState("all");
  const data = channelData[activeChannel];

  return (
    <div className="relative w-full flex items-center justify-center py-6 select-none">
      {/* Background Animated Concentric Rotating Tech Rings */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden">
        {/* Outer slow counter-rotating dotted ring */}
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 50, repeat: Infinity, ease: "linear" }}
          className="w-[420px] h-[420px] sm:w-[500px] sm:h-[500px] rounded-full border border-dashed border-orange-500/20 opacity-60"
        />

        {/* Middle clockwise rotating thin ring */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 32, repeat: Infinity, ease: "linear" }}
          className="absolute w-[320px] h-[320px] sm:w-[390px] sm:h-[390px] rounded-full border border-amber-500/25 opacity-70"
        >
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-2.5 h-2.5 rounded-full bg-orange-400 shadow-[0_0_12px_#ff6b00]" />
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-amber-400 shadow-[0_0_8px_#f59e0b]" />
        </motion.div>

        {/* Ambient Glowing Nebula Core */}
        <motion.div
          animate={{
            scale: [1, 1.18, 1],
            opacity: [0.55, 0.85, 0.55],
          }}
          transition={{
            duration: 4.5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute w-[260px] h-[260px] sm:w-[340px] sm:h-[340px] rounded-full bg-gradient-to-tr from-orange-600/30 via-[#ff6b00]/20 to-transparent blur-3xl"
        />
      </div>

      {/* Main Glass Console Card Container */}
      <motion.div
        initial={{ opacity: 0, scale: 0.94, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 w-full max-w-[480px] sm:max-w-[510px] rounded-3xl bg-[#0d0d12]/90 border border-orange-500/30 hover:border-orange-500/50 backdrop-blur-2xl p-5 sm:p-6 shadow-[0_20px_60px_-15px_rgba(255,107,0,0.25)] transition-all duration-300"
      >
        {/* Card Top Header: Live Telemetry Indicator & Verified Badge */}
        <div className="flex items-center justify-between pb-4 border-b border-white/[0.08]">
          <div className="flex items-center gap-2.5">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
            </span>
            <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-zinc-300">
              LIVE GROWTH TELEMETRY
            </span>
          </div>

          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-orange-950/40 border border-orange-500/30 text-[10px] font-mono font-semibold text-orange-400">
            <HiCheckBadge className="text-emerald-400 text-xs" />
            <span>Audited Performance</span>
          </div>
        </div>

        {/* Primary Metrics Banner */}
        <div className="mt-4 pt-1 flex items-baseline justify-between">
          <div>
            <div className="text-[10px] uppercase font-mono tracking-wider text-zinc-400 font-medium">
              Attributed Revenue Scale
            </div>
            <AnimatePresence mode="wait">
              <motion.div
                key={data.revenue}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
                className="text-2xl sm:text-3xl font-extrabold font-mono tracking-tight text-white mt-0.5"
              >
                {data.revenue}
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="text-right">
            <div className="text-[10px] uppercase font-mono tracking-wider text-zinc-400 font-medium">
              Blended Return
            </div>
            <AnimatePresence mode="wait">
              <motion.div
                key={data.roas}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.25 }}
                className="inline-flex items-center gap-1 text-xl sm:text-2xl font-extrabold font-mono text-transparent bg-clip-text bg-gradient-to-r from-[#ff6b00] to-[#f59e0b] mt-0.5"
              >
                <HiArrowTrendingUp className="text-orange-400 text-lg" />
                <span>{data.roas}</span>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Dynamic Vector Wave Chart Display */}
        <div className="relative mt-4 mb-2 rounded-2xl bg-[#07070a]/90 border border-zinc-800/80 p-3 sm:p-4 overflow-hidden">
          {/* Top chart metrics pills */}
          <div className="flex items-center justify-between text-[10px] font-mono text-zinc-400 mb-2">
            <span className="flex items-center gap-1 text-emerald-400 font-bold">
              <HiOutlineBolt className="text-xs" />
              {data.cpa}
            </span>
            <span className="text-zinc-400">{data.reach}</span>
          </div>

          {/* SVG Animated Spline Curve */}
          <div className="relative w-full h-32 sm:h-36">
            <svg
              viewBox="0 0 480 160"
              className="w-full h-full overflow-visible"
              preserveAspectRatio="none"
            >
              <defs>
                <linearGradient id="curveGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#ff6b00" />
                  <stop offset="50%" stopColor="#fb923c" />
                  <stop offset="100%" stopColor="#f59e0b" />
                </linearGradient>

                <linearGradient id="areaGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#ff6b00" stopOpacity="0.35" />
                  <stop offset="70%" stopColor="#ff6b00" stopOpacity="0.05" />
                  <stop offset="100%" stopColor="#ff6b00" stopOpacity="0" />
                </linearGradient>
              </defs>

              {/* Horizontal Background Grid Reference Lines */}
              <line x1="0" y1="40" x2="480" y2="40" stroke="#ffffff" strokeOpacity="0.05" strokeDasharray="3 3" />
              <line x1="0" y1="80" x2="480" y2="80" stroke="#ffffff" strokeOpacity="0.05" strokeDasharray="3 3" />
              <line x1="0" y1="120" x2="480" y2="120" stroke="#ffffff" strokeOpacity="0.05" strokeDasharray="3 3" />

              {/* Gradient Area Fill */}
              <AnimatePresence mode="wait">
                <motion.path
                  key={`fill-${activeChannel}`}
                  d={data.graphFill}
                  fill="url(#areaGradient)"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.4 }}
                />
              </AnimatePresence>

              {/* Glowing Stroke Curve Line */}
              <AnimatePresence mode="wait">
                <motion.path
                  key={`path-${activeChannel}`}
                  d={data.graphPoints}
                  fill="none"
                  stroke="url(#curveGradient)"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.9, ease: "easeInOut" }}
                />
              </AnimatePresence>

              {/* Peak Milestone Pulse Point at the end */}
              <circle cx="470" cy="8" r="6" fill="#f59e0b" className="animate-pulse" />
              <circle cx="470" cy="8" r="14" fill="#ff6b00" fillOpacity="0.25" />
            </svg>

            {/* Floating Top Peak Marker Badge */}
            <motion.div
              animate={{ y: [-3, 3, -3] }}
              transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute top-1 right-2 px-2.5 py-1 rounded-md bg-gradient-to-r from-[#ff6b00] to-[#f59e0b] text-[10px] font-mono font-bold text-white shadow-lg shadow-orange-500/30 flex items-center gap-1"
            >
              <HiSparkles className="text-white text-xs" />
              <span>{data.markerText}</span>
            </motion.div>
          </div>
        </div>

        {/* Channel Selector Interactive Switcher Tabs */}
        <div className="mt-4 pt-1">
          <div className="grid grid-cols-4 gap-1.5 p-1 rounded-xl bg-black/60 border border-white/[0.06]">
            {[
              { id: "all", label: "Blended", icon: HiArrowTrendingUp },
              { id: "meta", label: "Meta", icon: SiMeta },
              { id: "google", label: "Google", icon: SiGoogleads },
              { id: "tiktok", label: "TikTok", icon: SiTiktok },
            ].map((tab) => {
              const Icon = tab.icon;
              const isActive = activeChannel === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveChannel(tab.id)}
                  className={`flex items-center justify-center gap-1.5 py-2 px-2 rounded-lg text-[10px] sm:text-[11px] font-mono font-medium transition-all duration-300 cursor-pointer ${
                    isActive
                      ? "bg-gradient-to-r from-[#ff6b00] to-[#f59e0b] text-white shadow-md shadow-orange-600/30 font-bold scale-[1.02]"
                      : "text-zinc-400 hover:text-white hover:bg-white/[0.04]"
                  }`}
                >
                  <Icon className="text-xs shrink-0" />
                  <span className="truncate">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </motion.div>

      {/* Floating Interactive Satellite Badge 1: Top-Right (Meta Ads CAPI) */}
      <motion.div
        animate={{
          y: [-8, 8, -8],
          rotate: [0, 1.5, 0],
        }}
        transition={{
          duration: 4.8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="hidden sm:flex absolute -top-4 -right-3 sm:-right-6 z-20 items-center gap-2.5 px-3.5 py-2.5 rounded-2xl bg-[#0f0e15]/95 border border-orange-500/40 backdrop-blur-xl shadow-xl shadow-orange-950/30"
      >
        <div className="w-8 h-8 rounded-xl bg-[#0081FB]/15 border border-[#0081FB]/30 text-[#0081FB] flex items-center justify-center text-sm shadow-sm">
          <SiMeta />
        </div>
        <div>
          <div className="text-[9px] uppercase font-mono text-zinc-400 font-semibold tracking-wider">
            Server-Side CAPI
          </div>
          <div className="text-xs font-bold text-white flex items-center gap-1">
            <span>+412% Attributed Lift</span>
          </div>
        </div>
      </motion.div>

      {/* Floating Interactive Satellite Badge 2: Bottom-Left (Google Ads Search) */}
      <motion.div
        animate={{
          y: [8, -8, 8],
          rotate: [0, -1.5, 0],
        }}
        transition={{
          duration: 5.2,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 0.6,
        }}
        className="hidden sm:flex absolute -bottom-5 -left-3 sm:-left-6 z-20 items-center gap-2.5 px-3.5 py-2.5 rounded-2xl bg-[#0f0e15]/95 border border-amber-500/40 backdrop-blur-xl shadow-xl shadow-amber-950/30"
      >
        <div className="w-8 h-8 rounded-xl bg-[#4285F4]/15 border border-[#4285F4]/30 text-[#4285F4] flex items-center justify-center text-sm shadow-sm">
          <SiGoogleads />
        </div>
        <div>
          <div className="text-[9px] uppercase font-mono text-zinc-400 font-semibold tracking-wider">
            High-Intent Search & PMax
          </div>
          <div className="text-xs font-bold text-white flex items-center gap-1">
            <span className="text-emerald-400 font-mono font-bold">$12.40</span>
            <span className="text-zinc-400 text-[10px]">Lowest CPA</span>
          </div>
        </div>
      </motion.div>

      {/* Floating Satellite Badge 3: Bottom-Right (TikTok Viral Hooks) */}
      <motion.div
        animate={{
          y: [-6, 6, -6],
        }}
        transition={{
          duration: 4.2,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 1.2,
        }}
        className="hidden md:flex absolute bottom-2 -right-4 sm:-right-8 z-20 items-center gap-2 px-3 py-1.5 rounded-xl bg-[#0f0e15]/90 border border-orange-500/30 backdrop-blur-xl shadow-lg shadow-black/50"
      >
        <div className="w-6 h-6 rounded-lg bg-pink-500/15 border border-pink-500/30 text-pink-400 flex items-center justify-center text-xs">
          <SiTiktok />
        </div>
        <div className="text-[10px] font-mono font-semibold text-zinc-300">
          <span className="text-orange-400 font-bold">1.8M</span> UGC Views
        </div>
      </motion.div>
    </div>
  );
};

export default HeroVisual;
