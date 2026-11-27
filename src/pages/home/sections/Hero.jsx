import React from "react";
import { Link } from "react-router-dom";
import Marquee from "react-fast-marquee";
import { HiArrowRight } from "react-icons/hi2";
import { motion } from "framer-motion";
import heroDarkBg from "@/assets/graphics/hero-dark-bg.jpg";
import HeroCosmicAnimation from "@/pages/home/sections/HeroCosmicAnimation";

// Client brand logos for the trust marquee
import client1 from "@/assets/clients/client-1.png";
import client2 from "@/assets/clients/client-2.png";
import client3 from "@/assets/clients/client-3.png";
import client4 from "@/assets/clients/client-4.png";
import client5 from "@/assets/clients/client-5.png";
import client6 from "@/assets/clients/client-6.png";
import client7 from "@/assets/clients/client-7.png";
import client8 from "@/assets/clients/client-8.png";

const partnerLogos = [
  { name: "MYOB", logo: client1 },
  { name: "Belimo", logo: client2 },
  { name: "Life Groups", logo: client3 },
  { name: "Eli Lilly", logo: client4 },
  { name: "Citrus", logo: client5 },
  { name: "Trustpilot", logo: client6 },
  { name: "Old Mutual", logo: client7 },
  { name: "Grameenphone", logo: client8 },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const Hero = () => {
  return (
    <div className="relative w-full bg-[#080808] text-white overflow-hidden select-none">
      {/* Background Cinematic Nebula & Ambient Glow */}
      <div className="absolute inset-0 w-full h-full pointer-events-none z-0">
        <motion.img
          src={heroDarkBg}
          alt="Cosmic Galaxy Background"
          animate={{
            scale: [1, 1.04, 1],
          }}
          transition={{
            duration: 22,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="w-full h-full object-cover object-right md:object-center opacity-90 transition-opacity duration-1000"
        />
        {/* Deep Dark Vignette and Gradient Overlay for Text Readability & Animation Contrast */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#080808] via-[#080808]/90 sm:via-[#080808]/75 to-black/30 w-full" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-transparent to-[#080808]/50" />
      </div>

      {/* Main Hero Content: 2-Column Responsive Grid */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 sm:pt-16 lg:pt-20 pb-14 sm:pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 xl:gap-12 items-center">
          
          {/* Left Column: Left-Aligned Text, Headline, Audited Card, CTA */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="lg:col-span-7 xl:col-span-7 flex flex-col items-start text-left"
          >
            {/* Main Headline */}
            <motion.h1
              variants={itemVariants}
              className="text-3xl sm:text-4xl md:text-5xl lg:text-[3.25rem] xl:text-[3.6rem] font-bold tracking-tight leading-[1.12] text-white"
            >
              Marketing That Gets You Found{" "}
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-[#ff6b00] via-[#fb923c] to-[#f59e0b] mt-1.5">
                Results That Get You Trusted
              </span>
            </motion.h1>

            {/* Subtitle Description */}
            <motion.p
              variants={itemVariants}
              className="mt-5 text-sm sm:text-base md:text-lg text-zinc-300 max-w-xl leading-relaxed font-normal text-left"
            >
              We help ambitious businesses worldwide turn paid acquisition, organic
              search, and conversion strategy into predictable growth.
            </motion.p>

            {/* Feature / Audited Performance Box with Orange Accent Top Line */}
            <motion.div
              variants={itemVariants}
              className="mt-7 p-5 sm:p-6 rounded-2xl bg-zinc-950/75 border border-zinc-800/90 hover:border-orange-500/40 backdrop-blur-xl max-w-xl text-left relative overflow-hidden shadow-2xl transition-all duration-300 hover:shadow-orange-500/5 group"
            >
              {/* Vibrant Orange Top Border Accent Line */}
              <div className="absolute top-0 left-0 right-0 h-[2.5px] bg-gradient-to-r from-[#ff6b00] via-amber-500 to-transparent group-hover:from-amber-400 group-hover:to-[#ff6b00] transition-all duration-700" />
              <h4 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-orange-400 mb-1.5 flex items-center gap-2 font-mono">
                AUDITED DATA & 100% ACCOUNT OWNERSHIP
              </h4>
              <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed font-normal">
                Blended ROAS scaling, real-time client dashboard, lower CPA and transparent
                ad spends with weekly strategic syncs.
              </p>
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              variants={itemVariants}
              className="mt-8 flex flex-wrap items-center justify-start gap-5 sm:gap-6"
            >
              <Link to="/contact">
                <motion.button
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.96 }}
                  className="px-7 sm:px-8 py-3.5 rounded-full font-semibold text-xs sm:text-sm md:text-base bg-gradient-to-r from-[#ff6b00] to-[#f59e0b] hover:from-[#ea580c] hover:to-[#d97706] text-white shadow-xl shadow-orange-600/30 hover:shadow-orange-500/50 transition-all duration-300 cursor-pointer"
                >
                  Schedule a Strategy Call
                </motion.button>
              </Link>

              <Link
                to="/casestudies"
                className="text-xs sm:text-sm md:text-base text-zinc-300 hover:text-white font-medium flex items-center gap-2 group transition-colors cursor-pointer py-2"
              >
                <span>Explore Case Studies</span>
                <HiArrowRight className="text-[#ff6b00] group-hover:translate-x-1.5 transition-transform duration-200" />
              </Link>
            </motion.div>
          </motion.div>

          {/* Right Column: Cosmic Orange/Golden Nebula & Particle Sparks Animation */}
          <div className="lg:col-span-5 xl:col-span-5 flex items-center justify-center relative w-full mt-6 lg:mt-0">
            <HeroCosmicAnimation />
          </div>

        </div>
      </div>

      {/* Partner Logos Bar matching reference */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.4 }}
        className="relative z-10 w-full border-t border-white/[0.07] bg-black/60 backdrop-blur-md pt-8 pb-10"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-center text-[11px] sm:text-xs font-mono font-medium tracking-widest text-zinc-400 uppercase mb-6">
            TRUSTED BY 100+ BRANDS WORLDWIDE
          </p>

          <div className="relative overflow-hidden py-2">
            {/* Left & Right Smooth Fade Masks */}
            <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-16 sm:w-28 bg-gradient-to-r from-[#080808] to-transparent z-10" />
            <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-16 sm:w-28 bg-gradient-to-l from-[#080808] to-transparent z-10" />

            <Marquee pauseOnHover={true} speed={36} gradient={false}>
              {partnerLogos.concat(partnerLogos).map((brand, idx) => (
                <div
                  key={`${brand.name}-${idx}`}
                  className="mx-6 sm:mx-10 flex items-center justify-center opacity-60 hover:opacity-100 transition-opacity duration-300"
                >
                  <img
                    src={brand.logo}
                    alt={brand.name}
                    className="max-h-7 sm:max-h-8 w-auto object-contain brightness-0 invert"
                    loading="lazy"
                  />
                </div>
              ))}
            </Marquee>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default Hero;
