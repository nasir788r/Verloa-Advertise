import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import { HiArrowRight, HiOutlineSparkles, HiPlay } from "react-icons/hi2";
import { FaInstagram } from "react-icons/fa6";
import AOS from "aos";
import "aos/dist/aos.css";

// 6 Authentic Video Editing Reels from Portfolio
import cafeInteriorReelImg from "@/assets/portfolio/7m-cafe-interior-reel.png";
import sialkotDroneReelImg from "@/assets/portfolio/sialkot-drone-reel.png";
import mufassaFiatReelImg from "@/assets/portfolio/mufassa-fiat-reel.png";
import mystereSerumReelImg from "@/assets/portfolio/mystere-serum-reel.png";
import skinsationEstheticianReelImg from "@/assets/portfolio/skinsation-esthetician-reel.png";
import dohghaarReelImg from "@/assets/portfolio/dohghaar-coffee-reel.png";

// Authentic Creative Posts from Portfolio
import tresMilkSliceImg from "@/assets/portfolio/7m-tres-milk-slice.png";
import sialkotInvestmentImg from "@/assets/portfolio/sialkot-commercial-investment.png";
import mufassaHondaImg from "@/assets/portfolio/mufassa-honda-freed.png";

// Column 1 Items (Moving Bottom-to-Top)
const column1Items = [
  {
    id: "col1-1",
    client: "7M Cafe",
    brand: "@7mcafe_",
    title: "Opening Our Branch at C Mall",
    category: "Cinematic Reel",
    stat: "138 Likes",
    image: cafeInteriorReelImg,
    postLink: "https://www.instagram.com/p/DdggmTCobaX/",
    profileLink: "https://www.instagram.com/7mcafe_/",
  },
  {
    id: "col1-2",
    client: "Sialkot Trade Center",
    brand: "@sialkot.trade.center",
    title: "Prime Executive Suites Drone Reel",
    category: "Architectural Drone",
    stat: "340 Likes",
    image: sialkotDroneReelImg,
    postLink: "https://www.instagram.com/p/Ddte2gVK4Nx/",
    profileLink: "https://www.instagram.com/sialkot.trade.center/",
  },
  {
    id: "col1-3",
    client: "Mufassa Motors",
    brand: "@mufassamotors",
    title: "2009 Fiat 500 Walkaround Reel",
    category: "Automotive Dealership",
    stat: "15 Likes",
    image: mufassaFiatReelImg,
    postLink: "https://www.instagram.com/mufassamotors/reel/Db5tzaxKa4t/",
    profileLink: "https://www.instagram.com/mufassamotors/",
  },
];

// Column 2 Items (Moving Top-to-Bottom)
const column2Items = [
  {
    id: "col2-1",
    client: "Mystére Beauté",
    brand: "@mysterebeautebrand",
    title: "Glutathione Serum Application Routine",
    category: "Skincare Reel",
    stat: "24 Likes",
    image: mystereSerumReelImg,
    postLink: "https://www.instagram.com/mysterebeautebrand/reel/DUI3rv2gkPu/",
    profileLink: "https://www.instagram.com/mysterebeautebrand/",
  },
  {
    id: "col2-2",
    client: "Skinsation by Safa",
    brand: "@skinsationbysafa",
    title: "Master Esthetician Grip & Skincare",
    category: "Clinical Esthetics",
    stat: "20 Likes",
    image: skinsationEstheticianReelImg,
    postLink: "https://www.instagram.com/skinsationbysafa/reel/DdTxYd9KbZU/",
    profileLink: "https://www.instagram.com/skinsationbysafa/",
  },
  {
    id: "col2-3",
    client: "Doh'Ghaar Café",
    brand: "@dohghaar",
    title: "Coffee Is Luxury Roast Reel",
    category: "Artisan Coffee",
    stat: "23 Likes",
    image: dohghaarReelImg,
    postLink: "https://www.instagram.com/dohghaar/reel/DVPFhMLiJRR/",
    profileLink: "https://www.instagram.com/dohghaar/",
  },
];

// Column 3 Items (Moving Bottom-to-Top)
const column3Items = [
  {
    id: "col3-1",
    client: "7M Cafe",
    brand: "@7mcafe_",
    title: "Royal Tres Milk Slice Campaign",
    category: "Creative Ad",
    stat: "245 Likes",
    image: tresMilkSliceImg,
    postLink: "https://www.instagram.com/p/DdtdmJ7ojXz/",
    profileLink: "https://www.instagram.com/7mcafe_/",
  },
  {
    id: "col3-2",
    client: "Sialkot Trade Center",
    brand: "@sialkot.trade.center",
    title: "Prime Commercial Investment",
    category: "Commercial Creative",
    stat: "512 Likes",
    image: sialkotInvestmentImg,
    postLink: "https://www.instagram.com/sialkot.trade.center/p/Ddl1UAdqeaU/",
    profileLink: "https://www.instagram.com/sialkot.trade.center/",
  },
  {
    id: "col3-3",
    client: "Mufassa Motors",
    brand: "@mufassamotors",
    title: "Honda Freed Hybrid Spotlight",
    category: "Dealership Creative",
    stat: "680 Likes",
    image: mufassaHondaImg,
    postLink: "https://www.instagram.com/p/DcoDWyZgoR_/?img_index=1",
    profileLink: "https://www.instagram.com/mufassamotors/",
  },
];

const ReelCard = ({ item }) => (
  <a
    href={item.postLink}
    target="_blank"
    rel="noopener noreferrer"
    className="group relative block rounded-2xl overflow-hidden aspect-[9/15] bg-[#0e0e11] border border-zinc-800/90 hover:border-[#ff6b00] shadow-lg hover:shadow-2xl hover:shadow-orange-500/20 transition-all duration-300 cursor-pointer p-3 sm:p-3.5 flex flex-col justify-between shrink-0"
  >
    {/* Background Image Preview */}
    <img
      src={item.image}
      alt={item.title}
      loading="lazy"
      className="absolute inset-0 w-full h-full object-cover group-hover:scale-108 transition-transform duration-700 ease-out"
    />

    {/* Dark Gradient Overlay for readability */}
    <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/25 to-black/90 pointer-events-none" />

    {/* Top Bar: Brand Handle & Live Badge */}
    <div className="relative z-10 flex items-center justify-between">
      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-medium text-white bg-black/70 backdrop-blur-md border border-white/10">
        <FaInstagram className="text-xs text-[#ff6b00]" />
        <span className="truncate max-w-[90px]">{item.brand}</span>
      </span>
      <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
    </div>

    {/* Center Play Button */}
    <div className="relative z-10 self-center">
      <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-white/20 backdrop-blur-md border border-white/40 flex items-center justify-center text-white group-hover:bg-[#ff6b00] group-hover:border-[#ff6b00] group-hover:scale-115 transition-all duration-300 shadow-xl">
        <HiPlay className="text-xl ml-0.5" />
      </div>
    </div>

    {/* Bottom Info: Category Badge, Title & Stat */}
    <div className="relative z-10">
      <div className="inline-block px-2 py-0.5 rounded text-[9px] font-mono font-bold tracking-wider uppercase text-orange-300 bg-orange-950/80 border border-orange-500/40 mb-1 backdrop-blur-sm">
        {item.category}
      </div>
      <p className="text-[11px] sm:text-xs font-semibold text-white line-clamp-2 leading-snug drop-shadow-md">
        {item.title}
      </p>
      <div className="mt-1 text-xs font-extrabold font-mono text-[#ff6b00] flex items-center justify-between">
        <span>{item.stat}</span>
        <span className="text-[10px] text-zinc-400 group-hover:text-white transition-colors">Watch Reel ↗</span>
      </div>
    </div>
  </a>
);

const Testimonials = () => {
  useEffect(() => {
    AOS.init({ duration: 900, once: true });
  }, []);

  return (
    <div className="w-full select-none py-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* Left Column: Heading + Copy + Stats + CTA */}
        <div data-aos="fade-right" className="lg:col-span-5 flex flex-col justify-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-semibold uppercase tracking-wider text-orange-400 bg-orange-950/40 border border-orange-500/30 backdrop-blur-md mb-4 self-start shadow-sm shadow-orange-500/10">
            <HiOutlineSparkles className="text-orange-400 text-sm" />
            <span>PROVEN IMPACT</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-tight">
            Ideas. <br />
            Strategies. <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#ff6b00] via-[#fb923c] to-[#f59e0b]">
              Results.
            </span>
          </h2>

          <p className="mt-5 text-sm sm:text-base text-zinc-400 leading-relaxed font-normal max-w-lg">
            Watch how we transform businesses into high-growth category leaders through tailored creative strategy, viral hooks, and direct-response performance.
          </p>

          {/* Social Proof Stats */}
          <div className="mt-8 grid grid-cols-3 gap-4 border-y border-zinc-800/80 py-5">
            <div>
              <div className="text-2xl sm:text-3xl font-extrabold font-mono text-white">
                50M+
              </div>
              <div className="text-[11px] text-zinc-400 font-medium mt-0.5">
                Total Views
              </div>
            </div>
            <div>
              <div className="text-2xl sm:text-3xl font-extrabold font-mono text-[#ff6b00]">
                3.8x
              </div>
              <div className="text-[11px] text-zinc-400 font-medium mt-0.5">
                Avg. ROAS
              </div>
            </div>
            <div>
              <div className="text-2xl sm:text-3xl font-extrabold font-mono text-white">
                $40M+
              </div>
              <div className="text-[11px] text-zinc-400 font-medium mt-0.5">
                Generated Revenue
              </div>
            </div>
          </div>

          {/* CTA Link to Portfolio */}
          <div className="mt-8 flex flex-col sm:flex-row items-start sm:items-center gap-4">
            <Link to="/portfolio">
              <button className="px-7 sm:px-8 py-3.5 rounded-full font-semibold text-xs sm:text-sm bg-gradient-to-r from-[#ff6b00] to-[#f59e0b] hover:from-[#ea580c] hover:to-[#d97706] text-white shadow-xl shadow-orange-600/30 hover:shadow-orange-500/50 hover:scale-105 active:scale-95 transition-all duration-300 cursor-pointer flex items-center gap-2 group">
                <span>Explore Full Portfolio</span>
                <HiArrowRight className="text-sm group-hover:translate-x-1 transition-transform" />
              </button>
            </Link>
            <div className="flex items-center gap-2 text-xs text-zinc-400 font-medium">
              <FaInstagram className="text-[#ff6b00] text-sm" />
              <span>Click any video to watch on Instagram</span>
            </div>
          </div>
        </div>

        {/* Right Column: 3 Vertical Marquee Columns (Top-to-Bottom & Bottom-to-Top) */}
        <div data-aos="fade-left" className="lg:col-span-7">
          <div className="relative h-[580px] sm:h-[640px] lg:h-[680px] overflow-hidden rounded-3xl p-1 bg-black/40 border border-zinc-800/60 shadow-2xl">
            {/* Top Fade Gradient */}
            <div className="pointer-events-none absolute inset-x-0 top-0 h-20 z-20 bg-gradient-to-b from-[#080808] via-[#080808]/80 to-transparent" />
            {/* Bottom Fade Gradient */}
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 z-20 bg-gradient-to-t from-[#080808] via-[#080808]/80 to-transparent" />

            {/* 3 Columns Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4 h-full">
              
              {/* Column 1: Moves Bottom to Top (Marquee Up) */}
              <div className="overflow-hidden h-full">
                <div className="marquee-column animate-marquee-up flex flex-col gap-3 sm:gap-4">
                  {[...column1Items, ...column1Items].map((item, index) => (
                    <ReelCard key={`c1-${index}`} item={item} />
                  ))}
                </div>
              </div>

              {/* Column 2: Moves Top to Bottom (Marquee Down) */}
              <div className="overflow-hidden h-full">
                <div className="marquee-column animate-marquee-down flex flex-col gap-3 sm:gap-4">
                  {[...column2Items, ...column2Items].map((item, index) => (
                    <ReelCard key={`c2-${index}`} item={item} />
                  ))}
                </div>
              </div>

              {/* Column 3: Moves Bottom to Top (Marquee Up) - Hidden on extra small, shown on sm+ */}
              <div className="hidden sm:block overflow-hidden h-full">
                <div className="marquee-column animate-marquee-up flex flex-col gap-3 sm:gap-4">
                  {[...column3Items, ...column3Items].map((item, index) => (
                    <ReelCard key={`c3-${index}`} item={item} />
                  ))}
                </div>
              </div>

            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Testimonials;
