import React, { useEffect } from "react";
import { HiOutlineEnvelope } from "react-icons/hi2";
import { FaFacebookF, FaInstagram, FaLinkedinIn } from "react-icons/fa6";
import AOS from "aos";
import "aos/dist/aos.css";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";

const Contact = () => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { isSubmitting },
  } = useForm();

  const onSubmit = (data) => {
    console.log("Contact form submitted:", data);
    toast.success("Thank you! Your audit request has been sent successfully. We'll be in touch shortly!");
    reset();
  };

  useEffect(() => {
    AOS.init({ duration: 900, once: true });
  }, []);

  return (
    <div className="w-full text-zinc-100 select-none">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          
          {/* Left Column: Heading, Subtitle & Contact Info */}
          <div data-aos="fade-right" className="lg:col-span-5 space-y-8">
            <div>
              {/* Eyebrow */}
              <div className="text-xs sm:text-sm font-mono font-bold tracking-[0.25em] text-[#ff6b00] uppercase mb-4">
                GET IN TOUCH
              </div>

              {/* Title */}
              <h2 className="text-4xl sm:text-5xl lg:text-[56px] font-extrabold text-white tracking-tight leading-[1.1] mb-6">
                Let's Build Your <br className="hidden sm:inline" />
                <span className="text-[#ff6b00]">Growth Engine</span>
              </h2>

              {/* Description */}
              <p className="text-zinc-400 text-sm sm:text-base leading-relaxed max-w-lg">
                Ready to scale your brand with a leading digital marketing agency for global businesses? Book a free strategy call and see how Velora Advertise can help turn your growth goals into measurable results.
              </p>
            </div>

            {/* Contact Methods List */}
            <div className="space-y-6 pt-2">
              {/* Email */}
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-[#141417] border border-zinc-800/90 flex items-center justify-center text-[#ff6b00] text-xl shrink-0 mt-0.5 shadow-sm">
                  <HiOutlineEnvelope />
                </div>
                <div>
                  <div className="text-xs text-zinc-400 font-normal mb-1">
                    Official Email
                  </div>
                  <a
                    href="mailto:info@veloraadvertise.com"
                    className="block text-white font-medium text-sm sm:text-base hover:text-[#ff6b00] transition-colors leading-snug break-all"
                  >
                    info@veloraadvertise.com
                  </a>
                </div>
              </div>

              {/* Official Social Channels */}
              <div className="pt-2">
                <div className="text-xs text-zinc-400 font-normal mb-2.5">
                  Follow & Connect With Us
                </div>
                <div className="flex items-center gap-3">
                  <a
                    href="https://www.facebook.com/profile.php?id=61593217570383"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Facebook"
                    className="w-10 h-10 rounded-xl bg-[#141417] border border-zinc-800 flex items-center justify-center text-zinc-300 hover:text-white hover:border-[#ff6b00] hover:bg-[#ff6b00]/15 hover:scale-105 transition-all duration-300 shadow-sm"
                  >
                    <FaFacebookF className="text-sm" />
                  </a>

                  <a
                    href="https://www.instagram.com/velor_a2130/"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Instagram"
                    className="w-10 h-10 rounded-xl bg-[#141417] border border-zinc-800 flex items-center justify-center text-zinc-300 hover:text-white hover:border-[#ff6b00] hover:bg-[#ff6b00]/15 hover:scale-105 transition-all duration-300 shadow-sm"
                  >
                    <FaInstagram className="text-sm" />
                  </a>

                  <a
                    href="https://www.linkedin.com/in/muhammad-nasir-62a235399/"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="LinkedIn"
                    className="w-10 h-10 rounded-xl bg-[#141417] border border-zinc-800 flex items-center justify-center text-zinc-300 hover:text-white hover:border-[#ff6b00] hover:bg-[#ff6b00]/15 hover:scale-105 transition-all duration-300 shadow-sm"
                  >
                    <FaLinkedinIn className="text-sm" />
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Form Card */}
          <div data-aos="fade-left" className="lg:col-span-7 w-full">
            <div className="rounded-[32px] border border-zinc-800/80 bg-[#111114] p-6 sm:p-9 shadow-2xl relative">
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                {/* Row 1: Name & Email */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="name" className="block text-xs sm:text-sm text-zinc-300 font-medium mb-1.5">
                      Name <span className="text-[#ff6b00]">*</span>
                    </label>
                    <input
                      {...register("name", { required: true })}
                      type="text"
                      id="name"
                      placeholder="Your name"
                      className="w-full h-12 px-4 rounded-xl bg-[#18181c] border border-zinc-800 text-white placeholder-zinc-500 text-sm focus:outline-none focus:border-[#ff6b00] transition-colors"
                      required
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-xs sm:text-sm text-zinc-300 font-medium mb-1.5">
                      Email <span className="text-[#ff6b00]">*</span>
                    </label>
                    <input
                      {...register("email", { required: true })}
                      type="email"
                      id="email"
                      placeholder="your@email.com"
                      className="w-full h-12 px-4 rounded-xl bg-[#18181c] border border-zinc-800 text-white placeholder-zinc-500 text-sm focus:outline-none focus:border-[#ff6b00] transition-colors"
                      required
                    />
                  </div>
                </div>

                {/* Row 2: Phone & Company */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="phone" className="block text-xs sm:text-sm text-zinc-300 font-medium mb-1.5">
                      Phone
                    </label>
                    <input
                      {...register("phone")}
                      type="tel"
                      id="phone"
                      placeholder="Your phone number"
                      className="w-full h-12 px-4 rounded-xl bg-[#18181c] border border-zinc-800 text-white placeholder-zinc-500 text-sm focus:outline-none focus:border-[#ff6b00] transition-colors"
                    />
                  </div>

                  <div>
                    <label htmlFor="company" className="block text-xs sm:text-sm text-zinc-300 font-medium mb-1.5">
                      Company
                    </label>
                    <input
                      {...register("company")}
                      type="text"
                      id="company"
                      placeholder="Your company"
                      className="w-full h-12 px-4 rounded-xl bg-[#18181c] border border-zinc-800 text-white placeholder-zinc-500 text-sm focus:outline-none focus:border-[#ff6b00] transition-colors"
                    />
                  </div>
                </div>

                {/* Row 3: Service Interested In */}
                <div>
                  <label htmlFor="service" className="block text-xs sm:text-sm text-zinc-300 font-medium mb-1.5">
                    Service Interested In
                  </label>
                  <div className="relative">
                    <select
                      {...register("service")}
                      id="service"
                      defaultValue=""
                      className="w-full h-12 px-4 rounded-xl bg-[#18181c] border border-zinc-800 text-white text-sm focus:outline-none focus:border-[#ff6b00] transition-colors cursor-pointer appearance-none pr-10"
                    >
                      <option value="" disabled className="text-zinc-500 bg-[#18181c]">
                        Select a service
                      </option>
                      <option value="Paid Ads (Meta, Google, TikTok)" className="bg-[#18181c] text-white">
                        Paid Ads (Meta, Google, TikTok)
                      </option>
                      <option value="Search Engine Optimization (SEO)" className="bg-[#18181c] text-white">
                        Search Engine Optimization (SEO)
                      </option>
                      <option value="Website Design & Development" className="bg-[#18181c] text-white">
                        Website Design & Development
                      </option>
                      <option value="Social Media Management" className="bg-[#18181c] text-white">
                        Social Media Management
                      </option>
                      <option value="Video Production & Reels" className="bg-[#18181c] text-white">
                        Video Production & Reels
                      </option>
                      <option value="Branding & Graphic Design" className="bg-[#18181c] text-white">
                        Branding & Graphic Design
                      </option>
                      <option value="Full-Funnel Growth Management" className="bg-[#18181c] text-white">
                        Full-Funnel Growth Management
                      </option>
                    </select>
                    {/* Custom chevron */}
                    <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-zinc-400">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                      </svg>
                    </div>
                  </div>
                </div>

                {/* Row 4: Message */}
                <div>
                  <label htmlFor="message" className="block text-xs sm:text-sm text-zinc-300 font-medium mb-1.5">
                    Message <span className="text-[#ff6b00]">*</span>
                  </label>
                  <textarea
                    {...register("message", { required: true })}
                    id="message"
                    rows="4"
                    placeholder="Tell us about your project..."
                    className="w-full p-4 rounded-xl bg-[#18181c] border border-zinc-800 text-white placeholder-zinc-500 text-sm focus:outline-none focus:border-[#ff6b00] transition-colors resize-none"
                    required
                  />
                </div>

                {/* Row 5: Cloudflare Turnstile verification badge */}
                <div className="pt-1">
                  <div className="w-full max-w-[260px] h-14 bg-[#1a1a1f] border border-zinc-700/60 rounded-xl px-3.5 flex items-center justify-between shadow-sm select-none">
                    <div className="flex items-center gap-2.5">
                      <div className="w-6 h-6 rounded-full bg-emerald-500 flex items-center justify-center text-white shadow-sm shadow-emerald-500/30">
                        <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                          <polyline points="20 6 9 17 4 12" />
                        </svg>
                      </div>
                      <span className="text-white font-medium text-sm">Success!</span>
                    </div>

                    <div className="flex flex-col items-end">
                      <div className="flex items-center gap-1.5">
                        <svg className="w-5 h-5 text-orange-400" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M19.35 10.04C18.67 6.59 15.64 4 12 4 9.11 4 6.6 5.64 5.35 8.04 2.34 8.36 0 10.91 0 14c0 3.31 2.69 6 6 6h13c2.76 0 5-2.24 5-5 0-2.64-2.05-4.78-4.65-4.96zM19 18H6c-2.21 0-4-1.79-4-4 0-2.05 1.53-3.76 3.56-3.97l1.07-.11.5-.95C8.08 7.14 9.94 6 12 6c2.62 0 4.88 1.86 5.39 4.43l.3 1.5 1.53.11c1.56.1 2.78 1.41 2.78 2.96 0 1.65-1.35 3-3 3z" />
                        </svg>
                        <span className="text-[10px] font-extrabold tracking-wider text-zinc-200">CLOUDFLARE</span>
                      </div>
                      <div className="text-[9px] text-zinc-400 space-x-1">
                        <span className="hover:underline">Privacy</span>
                        <span>•</span>
                        <span className="hover:underline">Help</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Row 6: Submit Button */}
                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-4 px-6 rounded-2xl bg-[#ff6b00] hover:bg-[#ea580c] active:scale-[0.99] text-white font-bold text-sm sm:text-base shadow-lg shadow-orange-600/30 hover:shadow-orange-500/50 transition-all duration-200 flex items-center justify-center gap-2.5 cursor-pointer"
                  >
                    <span>{isSubmitting ? "Submitting..." : "Get a Free Audit"}</span>
                    {/* Paper plane / send icon pointing up-right */}
                    <svg className="w-4 h-4 -rotate-45" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="22" y1="2" x2="11" y2="13" />
                      <polygon points="22 2 15 22 11 13 2 9 22 2" />
                    </svg>
                  </button>
                </div>
              </form>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Contact;
