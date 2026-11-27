import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import { HiOutlineSparkles, HiOutlineEnvelope } from "react-icons/hi2";

const Newsletter = () => {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  const { register, handleSubmit } = useForm();

  const onSubmit = (data, e) => {
    toast.success("Thank you for subscribing to Velora Advertise Insights!");
    e.target.reset();
  };

  return (
    <div data-aos="fade-up" className="w-full text-center max-w-2xl mx-auto select-none py-4">
      {/* Eyebrow */}
      <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-semibold uppercase tracking-wider text-orange-400 bg-orange-950/40 border border-orange-500/30 backdrop-blur-md mb-4 shadow-sm shadow-orange-500/10">
        <HiOutlineSparkles className="text-orange-400 text-sm" />
        <span>WEEKLY GROWTH DISPATCH</span>
      </div>

      <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white tracking-tight">
        Join 12,000+ Founders & Marketers
      </h3>

      <p className="text-xs sm:text-sm md:text-base text-zinc-400 mt-3 mb-8 max-w-lg mx-auto leading-relaxed">
        Zero fluff. Every Thursday, we send breakdown memos on real client ad tests, creative hooks, ROAS benchmarks, and scaling tactics.
      </p>

      {/* Form */}
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="w-full max-w-md mx-auto flex flex-col sm:flex-row items-center gap-3"
      >
        <div className="relative w-full">
          <HiOutlineEnvelope className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500 text-base" />
          <input
            {...register("email", { required: true })}
            type="email"
            placeholder="Enter your work email"
            className="w-full pl-11 pr-4 py-3 rounded-full bg-zinc-900/90 border border-zinc-700/80 text-white placeholder-zinc-500 text-xs sm:text-sm outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500/30 transition-all duration-300"
          />
        </div>

        <button
          type="submit"
          className="w-full sm:w-auto px-6 py-3 rounded-full font-bold text-xs sm:text-sm bg-gradient-to-r from-[#ff6b00] to-[#f59e0b] hover:from-[#ea580c] hover:to-[#d97706] text-white shadow-lg shadow-orange-600/30 hover:shadow-orange-500/40 hover:scale-105 active:scale-95 transition-all duration-300 shrink-0 cursor-pointer"
        >
          Subscribe
        </button>
      </form>
    </div>
  );
};

export default Newsletter;
