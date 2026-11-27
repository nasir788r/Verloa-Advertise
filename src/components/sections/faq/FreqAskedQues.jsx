import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import Faquestions from "./Faquestions";
import { HiOutlineSparkles } from "react-icons/hi2";

const FreqAskedQues = () => {
  useEffect(() => {
    AOS.init({
      duration: 1000,
    });
  }, []);

  return (
    <div data-aos="fade-up" className="w-full select-none">
      {/* Header matching reference */}
      <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-semibold uppercase tracking-wider text-orange-400 bg-orange-950/40 border border-orange-500/30 backdrop-blur-md mb-4 shadow-sm shadow-orange-500/10">
          <HiOutlineSparkles className="text-orange-400 text-sm" />
          <span>GOT QUESTIONS?</span>
        </div>

        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white leading-tight">
          Frequently Asked{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#ff6b00] via-[#fb923c] to-[#f59e0b]">
            Questions
          </span>
        </h2>

        <p className="mt-4 text-sm sm:text-base md:text-lg text-zinc-400 leading-relaxed font-normal">
          Everything you need to know about partnering with Velora Advertise, our timelines, deliverables, and performance guarantees.
        </p>
      </div>

      {/* Accordion container */}
      <div className="max-w-4xl mx-auto">
        <Faquestions />
      </div>
    </div>
  );
};

export default FreqAskedQues;
