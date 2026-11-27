import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { HiArrowRight, HiOutlineSparkles } from "react-icons/hi2";
import { Lottie } from "lottie-react";
import { serviceCategories, getServiceBySlug } from "@/data/servicesData";
import AOS from "aos";
import "aos/dist/aos.css";

const Services = () => {
  const navigate = useNavigate();
  const [processAnimation, setProcessAnimation] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    AOS.init({ duration: 900, once: true });
    AOS.refresh();

    fetch(`${import.meta.env.BASE_URL}jhson/Our%20Process%20Animation.json`, {
      signal: controller.signal,
    })
      .then((response) => {
        if (!response.ok) throw new Error("Unable to load process animation");
        return response.json();
      })
      .then(setProcessAnimation)
      .catch((error) => {
        if (error.name !== "AbortError") {
          console.error("Unable to load process animation", error);
        }
      });

    return () => controller.abort();
  }, []);

  return (
    <div className="w-full select-none text-white max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-8">
      {/* Top Header and Process Animation */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center mb-14 sm:mb-20">
        <div data-aos="fade-up" className="max-w-3xl lg:col-span-7">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-semibold uppercase tracking-wider text-orange-400 bg-orange-950/40 border border-orange-500/30 backdrop-blur-md mb-4 shadow-sm shadow-orange-500/10">
            <span className="w-1.5 h-1.5 rounded-full bg-orange-500" />
            <span>Our Services</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-tight">
            Everything You Need to{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#ff6b00] via-[#fb923c] to-[#f59e0b]">
              Grow
            </span>
          </h1>

          <p className="mt-5 text-sm sm:text-base md:text-lg text-zinc-400 leading-relaxed font-normal">
            Full-spectrum digital marketing services for businesses worldwide, engineered for measurable growth — from SEO and paid ads to branding and web development, each service is custom built to generate demand, convert customers and maximize results.
          </p>
        </div>

        <div
          data-aos="fade-left"
          className="lg:col-span-5 flex items-center justify-center"
          role="img"
          aria-label="Our process animation"
        >
          <div className="w-full max-w-[440px] aspect-[25/18] flex items-center justify-center">
            {processAnimation && (
              <Lottie
                animationData={processAnimation}
                loop
                autoplay
                className="w-full h-full"
              />
            )}
          </div>
        </div>
      </div>

      {/* Categories Breakdown matching screenshot 1 */}
      <div className="space-y-16 sm:space-y-24">
        {serviceCategories.map((cat, catIdx) => (
          <div
            key={cat.id}
            data-aos="fade-up"
            data-aos-delay={catIdx * 100}
            className="w-full space-y-8"
          >
            {/* Wide Panoramic Landscape Photo Banner */}
            <div className="relative w-full h-56 sm:h-72 lg:h-84 rounded-2xl sm:rounded-3xl overflow-hidden border border-zinc-800/80 shadow-2xl bg-zinc-950 group">
              <img
                src={cat.image}
                alt={cat.title}
                loading="lazy"
                className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-700 ease-out"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#080808]/90 via-black/40 to-transparent pointer-events-none" />

              {/* Subtitle tag inside banner */}
              <div className="absolute bottom-5 left-5 sm:bottom-7 sm:left-8 max-w-xl">
                <p className="text-xs sm:text-sm text-zinc-300 font-medium drop-shadow-md">
                  {cat.subtitle}
                </p>
              </div>
            </div>

            {/* Category Header with orange spark */}
            <div className="flex items-center gap-3 pt-2">
              <div className="w-8 h-8 rounded-lg bg-orange-500/10 border border-orange-500/30 flex items-center justify-center text-orange-400 text-base shadow-sm">
                <HiOutlineSparkles />
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
                {cat.title}
              </h2>
            </div>

            {/* 2-Column Grid of Service Cards matching screenshot 1 */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
              {cat.serviceSlugs.map((slug) => {
                const service = getServiceBySlug(slug);
                if (!service) return null;
                const Icon = service.icon;

                return (
                  <div
                    key={service.slug}
                    role="link"
                    tabIndex={0}
                    onClick={() => navigate(`/services/${service.slug}`)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") navigate(`/services/${service.slug}`);
                    }}
                    className="group relative bg-[#0e0e11]/90 rounded-2xl sm:rounded-3xl border border-zinc-800/80 hover:border-orange-500/50 p-6 sm:p-7 flex flex-col justify-between transition-all duration-300 hover:shadow-2xl hover:shadow-orange-500/10 hover:-translate-y-1.5 cursor-pointer backdrop-blur-xl"
                  >
                    <div>
                      {/* Top-left Glowing Orange Icon Box */}
                      <div className="w-10 h-10 rounded-xl bg-orange-500/10 text-orange-400 border border-orange-500/25 flex items-center justify-center text-xl mb-4 group-hover:bg-[#ff6b00] group-hover:text-white transition-all duration-300 shadow-sm">
                        <Icon />
                      </div>

                      {/* Title */}
                      <h3 className="text-lg sm:text-xl font-bold text-white tracking-tight group-hover:text-orange-400 transition-colors">
                        {service.title}
                      </h3>

                      {/* Description */}
                      <p className="text-xs sm:text-sm text-zinc-400 mt-2.5 leading-relaxed font-normal">
                        {service.shortDesc}
                      </p>
                    </div>

                    {/* Bottom: Learn More -> */}
                    <div className="mt-6 pt-4 border-t border-zinc-800/60 flex items-center justify-between">
                      <span className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#ff6b00] group-hover:text-orange-300 transition-colors">
                        <span>Learn More</span>
                        <HiArrowRight className="text-xs group-hover:translate-x-1.5 transition-transform duration-200" />
                      </span>

                      <span className="text-[10px] font-mono text-zinc-400 font-bold uppercase tracking-wider">
                        0{service.indexNum}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Services;
