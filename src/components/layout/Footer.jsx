import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
} from "react-icons/fa6";
import { HiArrowTopRightOnSquare } from "react-icons/hi2";
import AOS from "aos";
import "aos/dist/aos.css";
import veloraBadge from "@/assets/brand/velora-new-logo.png";

const Footer = () => {
  useEffect(() => {
    AOS.init({ duration: 900, once: true });
  }, []);

  return (
    <footer className="w-full text-zinc-300 select-none border-t border-white/[0.08] pt-14 pb-8 bg-[#060608]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main 4 Columns Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-12">
          
          {/* Column 1: Brand Logo, Bio & Socials (Span 4) */}
          <div data-aos="fade-right" className="lg:col-span-4 space-y-5">
            <Link to="/" className="inline-flex items-center group">
              <img
                src={veloraBadge}
                alt="Velora Advertise"
                className="h-11 sm:h-13 md:h-14 w-auto object-contain group-hover:scale-105 transition-transform duration-300 drop-shadow-[0_4px_16px_rgba(255,107,0,0.3)]"
              />
            </Link>

            <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed max-w-sm">
              Velora Advertise helps ambitious businesses worldwide grow through SEO, paid media, brand strategy, and web development tailored to their markets.
            </p>

            {/* Social Icons (3 Circular/Rounded Dark Buttons) */}
            <div className="flex items-center gap-2.5 pt-1">
              <a
                href="https://www.facebook.com/profile.php?id=61593217570383"
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
                className="w-9 h-9 rounded-xl bg-zinc-900/90 border border-zinc-800 flex items-center justify-center text-zinc-400 hover:text-white hover:border-[#ff6b00] hover:bg-[#ff6b00]/15 hover:scale-105 transition-all duration-300"
              >
                <FaFacebookF className="text-sm" />
              </a>

              <a
                href="https://www.instagram.com/velor_a2130/"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="w-9 h-9 rounded-xl bg-zinc-900/90 border border-zinc-800 flex items-center justify-center text-zinc-400 hover:text-white hover:border-[#ff6b00] hover:bg-[#ff6b00]/15 hover:scale-105 transition-all duration-300"
              >
                <FaInstagram className="text-sm" />
              </a>

              <a
                href="https://www.linkedin.com/in/muhammad-nasir-62a235399/"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="w-9 h-9 rounded-xl bg-zinc-900/90 border border-zinc-800 flex items-center justify-center text-zinc-400 hover:text-white hover:border-[#ff6b00] hover:bg-[#ff6b00]/15 hover:scale-105 transition-all duration-300"
              >
                <FaLinkedinIn className="text-sm" />
              </a>

            </div>
          </div>

          {/* Column 2: SERVICES (Span 2) */}
          <div data-aos="fade-up" data-aos-delay="100" className="lg:col-span-2">
            <h4 className="text-white font-bold text-xs tracking-[0.2em] uppercase mb-4 font-mono">
              SERVICES
            </h4>
            <ul className="space-y-2.5 text-xs sm:text-sm">
              <li>
                <Link to="/services/seo" className="text-zinc-400 hover:text-[#ff6b00] transition-colors">
                  SEO Services
                </Link>
              </li>
              <li>
                <Link to="/services/meta-ads" className="text-zinc-400 hover:text-[#ff6b00] transition-colors">
                  Social Media Marketing
                </Link>
              </li>
              <li>
                <Link to="/services/google-ads" className="text-zinc-400 hover:text-[#ff6b00] transition-colors">
                  Paid Ads & PPC
                </Link>
              </li>
              <li>
                <Link to="/services/graphic-design" className="text-zinc-400 hover:text-[#ff6b00] transition-colors">
                  Brand Identity
                </Link>
              </li>
              <li>
                <Link to="/services/website-development" className="text-zinc-400 hover:text-[#ff6b00] transition-colors">
                  Web Development
                </Link>
              </li>
              <li>
                <Link to="/services/tiktok-marketing" className="text-zinc-400 hover:text-[#ff6b00] transition-colors">
                  Content Creation
                </Link>
              </li>
              <li>
                <Link to="/services/snapchat-marketing" className="text-zinc-400 hover:text-[#ff6b00] transition-colors">
                  Motion Graphics
                </Link>
              </li>
              <li>
                <Link to="/services" className="text-zinc-400 hover:text-[#ff6b00] transition-colors">
                  E-commerce
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: COMPANY (Span 2) */}
          <div data-aos="fade-up" data-aos-delay="200" className="lg:col-span-2">
            <h4 className="text-white font-bold text-xs tracking-[0.2em] uppercase mb-4 font-mono">
              COMPANY
            </h4>
            <ul className="space-y-2.5 text-xs sm:text-sm">
              <li>
                <Link to="/about" className="text-zinc-400 hover:text-[#ff6b00] transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/casestudies" className="text-zinc-400 hover:text-[#ff6b00] transition-colors">
                  Case Studies
                </Link>
              </li>
              <li>
                <Link to="/" className="text-zinc-400 hover:text-[#ff6b00] transition-colors">
                  Industries
                </Link>
              </li>
              <li>
                <Link to="/" className="text-zinc-400 hover:text-[#ff6b00] transition-colors">
                  Blog
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-zinc-400 hover:text-[#ff6b00] transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: GET IN TOUCH (Span 4) */}
          <div data-aos="fade-left" data-aos-delay="300" className="lg:col-span-4 space-y-4">
            <h4 className="text-white font-bold text-xs tracking-[0.2em] uppercase mb-4 font-mono">
              GET IN TOUCH
            </h4>

            {/* Email Address */}
            <div>
              <div className="text-[11px] text-zinc-400 font-medium">Official Inquiries</div>
              <a
                href="mailto:info@veloraadvertise.com"
                className="block text-xs sm:text-sm text-zinc-300 hover:text-[#ff6b00] transition-colors break-all"
              >
                info@veloraadvertise.com
              </a>
            </div>

            {/* CTA Button */}
            <div className="pt-2">
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-full bg-[#ff6b00] hover:bg-[#ea580c] active:scale-95 text-white font-semibold text-xs sm:text-sm shadow-lg shadow-orange-600/30 transition-all duration-200"
              >
                <span>Get a Free Audit</span>
                <HiArrowTopRightOnSquare className="text-sm" />
              </Link>
            </div>
          </div>

        </div>

        {/* Copyright Sub-bar */}
        <div className="pt-8 border-t border-white/[0.08] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-500">
          <p className="font-semibold">Velora Advertise — Empowering Brands Through Digital Excellence.</p>
          <div className="flex items-center gap-6">
            <Link to="/privacy" className="hover:text-zinc-300 transition-colors">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-zinc-300 transition-colors">Terms & Conditions</Link>
            <Link to="/contact" className="hover:text-zinc-300 transition-colors">Contact</Link>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
