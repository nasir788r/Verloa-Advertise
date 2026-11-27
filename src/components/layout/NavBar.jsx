import React, { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import {
  HiBars3,
  HiXMark,
  HiChevronRight,
  HiChevronDown,
  HiArrowRight,
  HiOutlineSparkles,
} from "react-icons/hi2";
import { FaGoogle, FaTiktok, FaSnapchat } from "react-icons/fa6";
import { IoLogoFacebook } from "react-icons/io5";
import {
  HiOutlineChartPie,
  HiOutlineCodeBracket,
  HiOutlinePaintBrush,
} from "react-icons/hi2";
import veloraBadge from "@/assets/brand/velora-new-logo.png";

const paidMediaServices = [
  {
    name: "Meta Ads (FB & IG)",
    desc: "Targeted scaling with CAPI & high-CTR video hooks.",
    to: "/services/meta-ads",
    icon: IoLogoFacebook,
  },
  {
    name: "Google Ads & PPC",
    desc: "Search, Shopping & PMax for high-intent buyers.",
    to: "/services/google-ads",
    icon: FaGoogle,
  },
  {
    name: "TikTok Ads & Marketing",
    desc: "Viral creator UGC hooks and Spark ad campaigns.",
    to: "/services/tiktok-marketing",
    icon: FaTiktok,
  },
  {
    name: "Snapchat Ads",
    desc: "Full-screen vertical formats and lowest CPA funnels.",
    to: "/services/snapchat-marketing",
    icon: FaSnapchat,
  },
];

const growthAndDevServices = [
  {
    name: "SEO Services & Growth",
    desc: "Technical SEO, keyword ranks & compounding traffic.",
    to: "/services/seo",
    icon: HiOutlineChartPie,
  },
  {
    name: "Website Development",
    desc: "Lightning fast React/Next.js storefronts & CRO funnels.",
    to: "/services/website-development",
    icon: HiOutlineCodeBracket,
  },
  {
    name: "Graphic Designing",
    desc: "Brand identity systems, ad banners & social kits.",
    to: "/services/graphic-design",
    icon: HiOutlinePaintBrush,
  },
];

const navLinks = [
  { name: "Home", to: "/" },
  { name: "About", to: "/about" },
  { name: "Services", to: "/services", hasDropdown: true },
  { name: "Case Studies", to: "/casestudies" },
  { name: "Portfolio", to: "/portfolio" },
  { name: "Contact Us", to: "/contact" },
];

const NavBar = () => {
  const [show, setShow] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  // Close mobile and dropdown menus on route change
  useEffect(() => {
    setShow(false);
    setServicesOpen(false);
    setMobileServicesOpen(false);
  }, [location.pathname]);

  // Dynamic shadow on scroll
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 15);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-[100] w-full transition-all duration-300 ${
        scrolled
          ? "bg-[#080808] border-b border-white/10 shadow-2xl shadow-black"
          : "bg-[#080808] border-b border-white/[0.06]"
      }`}
      style={{ backgroundColor: "#080808" }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between">
        {/* Brand Logo - Full Horizontal Official Mark */}
        <Link to="/" className="flex items-center group py-1">
          <img
            src={veloraBadge}
            alt="Velora Advertise"
            className="h-9 sm:h-11 md:h-12 w-auto object-contain group-hover:scale-105 transition-transform duration-300 drop-shadow-[0_2px_12px_rgba(255,107,0,0.35)]"
          />
        </Link>

        {/* Center Nav Links (Desktop) */}
        <nav className="hidden lg:flex items-center gap-7 xl:gap-8">
          {navLinks.map((link) => {
            if (link.hasDropdown) {
              return (
                <div
                  key={link.name}
                  className="relative group py-5"
                  onMouseEnter={() => setServicesOpen(true)}
                  onMouseLeave={() => setServicesOpen(false)}
                >
                  <NavLink
                    to={link.to}
                    className={({ isActive }) =>
                      `flex items-center gap-1.5 text-xs sm:text-sm tracking-wide transition-colors duration-200 cursor-pointer ${
                        isActive || location.pathname.startsWith("/services")
                          ? "text-[#ff6b00] font-semibold"
                          : "text-zinc-300 hover:text-white font-medium"
                      }`
                    }
                  >
                    <span>{link.name}</span>
                    <HiChevronDown
                      className={`text-xs transition-transform duration-300 ${
                        servicesOpen
                          ? "rotate-180 text-orange-400"
                          : "text-zinc-400 group-hover:text-white"
                      }`}
                    />
                  </NavLink>

                  {/* 100% OPAQUE 2-COLUMN MEGA DROPDOWN WITH CATEGORIES */}
                  <div
                    className={`absolute top-full left-1/2 -translate-x-1/2 w-[720px] pt-3 z-[9999] transition-all duration-300 ${
                      servicesOpen
                        ? "opacity-100 visible translate-y-0 pointer-events-auto"
                        : "opacity-0 invisible translate-y-2 pointer-events-none"
                    }`}
                  >
                    {/* Hover buffer bridge */}
                    <div className="absolute -top-3 left-0 right-0 h-4" />

                    <div
                      className="rounded-3xl border border-zinc-800 shadow-[0_30px_90px_rgba(0,0,0,0.95)] p-6"
                      style={{ backgroundColor: "#0c0c10" }}
                    >
                      {/* Top Bar */}
                      <div className="pb-4 mb-4 border-b border-zinc-800/80 flex items-center justify-between px-1">
                        <div className="flex items-center gap-2">
                          <span className="w-2 h-2 rounded-full bg-[#ff6b00] shadow-sm shadow-orange-500/50" />
                          <span className="text-xs font-mono uppercase tracking-wider text-zinc-300 font-bold">
                            Explore Services by Category
                          </span>
                        </div>
                        <Link
                          to="/services"
                          onClick={() => setServicesOpen(false)}
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#ff6b00] hover:text-orange-300 transition-colors group/link"
                        >
                          <span>View All Services</span>
                          <HiArrowRight className="text-xs group-hover/link:translate-x-1 transition-transform" />
                        </Link>
                      </div>

                      {/* 2 CATEGORIES SIDE BY SIDE */}
                      <div className="grid grid-cols-2 gap-6">
                        {/* CATEGORY 1: PAID ADVERTISING */}
                        <div>
                          <div className="flex items-center gap-2 px-2 pb-2.5 mb-1.5 border-b border-zinc-800/60">
                            <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-orange-400">
                              Paid Advertising & Media
                            </span>
                            <span className="text-[9px] font-mono px-1.5 py-0.2 rounded bg-zinc-900 text-zinc-400 border border-zinc-800">
                              4
                            </span>
                          </div>

                          <div className="space-y-1">
                            {paidMediaServices.map((item) => {
                              const Icon = item.icon;
                              return (
                                <Link
                                  key={item.name}
                                  to={item.to}
                                  onClick={() => setServicesOpen(false)}
                                  className="group/item flex items-start gap-3 p-2.5 rounded-xl hover:bg-zinc-900/90 border border-transparent hover:border-zinc-800 transition-all duration-200"
                                >
                                  <div className="w-8 h-8 rounded-lg bg-zinc-900 border border-zinc-800 flex items-center justify-center text-sm shrink-0 group-hover/item:border-orange-500/60 group-hover/item:bg-[#ff6b00] group-hover/item:text-white text-orange-400 transition-all shadow-sm">
                                    <Icon />
                                  </div>
                                  <div className="flex-1 min-w-0">
                                    <div className="text-xs sm:text-sm font-bold text-zinc-200 group-hover/item:text-orange-400 transition-colors truncate">
                                      {item.name}
                                    </div>
                                    <div className="text-[11px] text-zinc-400 line-clamp-1 mt-0.5 font-normal">
                                      {item.desc}
                                    </div>
                                  </div>
                                  <HiChevronRight className="text-xs text-zinc-500 group-hover/item:text-[#ff6b00] group-hover/item:translate-x-0.5 transition-all mt-1 shrink-0" />
                                </Link>
                              );
                            })}
                          </div>
                        </div>

                        {/* CATEGORY 2: GROWTH, CREATIVE & WEB */}
                        <div className="flex flex-col justify-between">
                          <div>
                            <div className="flex items-center gap-2 px-2 pb-2.5 mb-1.5 border-b border-zinc-800/60">
                              <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-orange-400">
                                Organic, Creative & Web
                              </span>
                              <span className="text-[9px] font-mono px-1.5 py-0.2 rounded bg-zinc-900 text-zinc-400 border border-zinc-800">
                                3
                              </span>
                            </div>

                            <div className="space-y-1">
                              {growthAndDevServices.map((item) => {
                                const Icon = item.icon;
                                return (
                                  <Link
                                    key={item.name}
                                    to={item.to}
                                    onClick={() => setServicesOpen(false)}
                                    className="group/item flex items-start gap-3 p-2.5 rounded-xl hover:bg-zinc-900/90 border border-transparent hover:border-zinc-800 transition-all duration-200"
                                  >
                                    <div className="w-8 h-8 rounded-lg bg-zinc-900 border border-zinc-800 flex items-center justify-center text-sm shrink-0 group-hover/item:border-orange-500/60 group-hover/item:bg-[#ff6b00] group-hover/item:text-white text-orange-400 transition-all shadow-sm">
                                      <Icon />
                                    </div>
                                    <div className="flex-1 min-w-0">
                                      <div className="text-xs sm:text-sm font-bold text-zinc-200 group-hover/item:text-orange-400 transition-colors truncate">
                                        {item.name}
                                      </div>
                                      <div className="text-[11px] text-zinc-400 line-clamp-1 mt-0.5 font-normal">
                                        {item.desc}
                                      </div>
                                    </div>
                                    <HiChevronRight className="text-xs text-zinc-500 group-hover/item:text-[#ff6b00] group-hover/item:translate-x-0.5 transition-all mt-1 shrink-0" />
                                  </Link>
                                );
                              })}
                            </div>
                          </div>

                          {/* Quick Audit Action Card */}
                          <Link
                            to="/contact"
                            onClick={() => setServicesOpen(false)}
                            className="group/cta mt-3 flex items-center justify-between p-3 rounded-2xl bg-gradient-to-r from-orange-950/40 to-amber-950/30 border border-orange-500/30 hover:border-orange-500/60 transition-all duration-200"
                          >
                            <div className="flex items-center gap-2.5">
                              <div className="w-8 h-8 rounded-lg bg-orange-500/20 border border-orange-500/40 flex items-center justify-center text-orange-400 text-sm shrink-0">
                                <HiOutlineSparkles />
                              </div>
                              <div>
                                <div className="text-xs font-bold text-white group-hover/cta:text-orange-300 transition-colors">
                                  Need a Custom Strategy?
                                </div>
                                <div className="text-[10px] text-orange-300/80 font-mono">
                                  Book Free 30-min Audit
                                </div>
                              </div>
                            </div>
                            <HiArrowRight className="text-xs text-orange-400 group-hover/cta:translate-x-1 transition-transform mr-1" />
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            }

            return (
              <NavLink
                key={link.name}
                to={link.to}
                end={link.to === "/"}
                className={({ isActive }) =>
                  `text-xs sm:text-sm tracking-wide transition-colors duration-200 relative py-1 ${
                    isActive
                      ? "text-[#ff6b00] font-semibold"
                      : "text-zinc-300 hover:text-white font-medium"
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <span>{link.name}</span>
                    {isActive && (
                      <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-orange-500 to-amber-500 rounded-full" />
                    )}
                  </>
                )}
              </NavLink>
            );
          })}
        </nav>

        {/* Right CTA Button */}
        <div className="hidden lg:flex items-center gap-4">
          <Link
            to="/contact"
            className="inline-flex items-center justify-center px-6 py-2.5 rounded-full bg-gradient-to-r from-[#ff6b00] to-[#f59e0b] hover:from-[#ea580c] hover:to-[#d97706] text-white font-semibold text-xs sm:text-sm shadow-lg shadow-orange-500/25 hover:shadow-orange-500/40 hover:scale-105 active:scale-95 transition-all duration-300 cursor-pointer"
          >
            <span>Get a Free Audit</span>
          </Link>
        </div>

        {/* Mobile Hamburger Toggle Button */}
        <div className="lg:hidden flex items-center gap-2">
          <button
            type="button"
            aria-label={show ? "Close menu" : "Open menu"}
            aria-expanded={show}
            onClick={() => setShow(!show)}
            className="p-2 rounded-xl text-zinc-300 hover:text-white hover:bg-white/5 transition-colors"
          >
            {show ? (
              <HiXMark className="w-6 h-6 text-white" />
            ) : (
              <HiBars3 className="w-6 h-6 text-white" />
            )}
          </button>
        </div>
      </div>

      {/* Modern Mobile Navigation Drawer */}
      {show && (
        <div
          className="lg:hidden fixed inset-x-0 top-16 sm:top-20 border-b border-white/10 shadow-2xl p-6 animate-fadeIn z-[9999] max-h-[85vh] overflow-y-auto"
          style={{ backgroundColor: "#080808" }}
        >
          <nav className="flex flex-col space-y-2">
            {navLinks.map((link) => {
              if (link.hasDropdown) {
                return (
                  <div key={link.name} className="flex flex-col">
                    <div className="flex items-center justify-between px-4 py-3 rounded-2xl text-base font-medium text-zinc-300 hover:text-white hover:bg-white/5">
                      <NavLink
                        to={link.to}
                        onClick={() => setShow(false)}
                        className="flex-1"
                      >
                        {link.name}
                      </NavLink>
                      <button
                        type="button"
                        onClick={() => setMobileServicesOpen(!mobileServicesOpen)}
                        className="p-1 text-zinc-400 hover:text-white"
                      >
                        <HiChevronDown
                          className={`w-5 h-5 transition-transform ${
                            mobileServicesOpen ? "rotate-180 text-orange-400" : ""
                          }`}
                        />
                      </button>
                    </div>

                    {mobileServicesOpen && (
                      <div className="pl-3 pr-2 py-3 space-y-3 bg-zinc-950 rounded-2xl my-2 border border-zinc-800">
                        {/* Mobile Category 1 */}
                        <div>
                          <div className="text-[10px] font-mono uppercase tracking-wider text-orange-400 font-bold px-3 pb-1">
                            Paid Advertising
                          </div>
                          {paidMediaServices.map((item) => (
                            <NavLink
                              key={item.name}
                              to={item.to}
                              onClick={() => setShow(false)}
                              className="block px-3 py-2 rounded-lg text-xs font-medium text-zinc-300 hover:text-orange-400 hover:bg-white/5"
                            >
                              {item.name}
                            </NavLink>
                          ))}
                        </div>

                        {/* Mobile Category 2 */}
                        <div className="pt-2 border-t border-zinc-800/80">
                          <div className="text-[10px] font-mono uppercase tracking-wider text-orange-400 font-bold px-3 pb-1">
                            Organic, Creative & Web
                          </div>
                          {growthAndDevServices.map((item) => (
                            <NavLink
                              key={item.name}
                              to={item.to}
                              onClick={() => setShow(false)}
                              className="block px-3 py-2 rounded-lg text-xs font-medium text-zinc-300 hover:text-orange-400 hover:bg-white/5"
                            >
                              {item.name}
                            </NavLink>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <NavLink
                  key={link.name}
                  to={link.to}
                  end={link.to === "/"}
                  onClick={() => setShow(false)}
                  className={({ isActive }) =>
                    `flex items-center justify-between px-4 py-3 rounded-2xl text-base font-medium transition-all ${
                      isActive
                        ? "bg-orange-500/15 text-[#ff6b00] font-semibold border border-orange-500/20"
                        : "text-zinc-300 hover:text-white hover:bg-white/5"
                    }`
                  }
                >
                  <span>{link.name}</span>
                  <HiChevronRight className="w-4 h-4 text-zinc-500" />
                </NavLink>
              );
            })}
          </nav>

          {/* Mobile CTA */}
          <div className="mt-6 pt-5 border-t border-white/10 flex flex-col gap-3">
            <Link
              to="/contact"
              onClick={() => setShow(false)}
              className="w-full flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-[#ff6b00] to-[#f59e0b] text-white font-semibold text-sm shadow-lg shadow-orange-500/25"
            >
              <span>Get a Free Audit</span>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};

export default NavBar;
