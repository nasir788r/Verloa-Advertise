import React, { useState } from "react";
import { HiPlus } from "react-icons/hi2";

const Accordian = ({ question, answer }) => {
  const [show, setShow] = useState(false);

  return (
    <div
      className={`rounded-2xl border transition-all duration-300 bg-[#0e0e11]/90 backdrop-blur-xl overflow-hidden ${
        show
          ? "border-orange-500/60 shadow-lg shadow-orange-500/5 bg-[#121216]"
          : "border-zinc-800/80 hover:border-zinc-700"
      }`}
    >
      <button
        type="button"
        onClick={() => setShow(!show)}
        aria-expanded={show}
        className="flex justify-between items-center gap-4 w-full p-5 text-left cursor-pointer transition-colors duration-300"
      >
        <span
          className={`text-sm sm:text-base font-semibold tracking-tight transition-colors ${
            show ? "text-orange-400" : "text-white hover:text-orange-300"
          }`}
        >
          {question}
        </span>

        {/* Plus / Close Icon */}
        <div
          className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 border transition-all duration-300 ${
            show
              ? "bg-orange-500/20 text-orange-400 border-orange-500/40 rotate-45"
              : "bg-zinc-900 text-zinc-400 border-zinc-800"
          }`}
        >
          <HiPlus className="text-sm" />
        </div>
      </button>

      {/* Smooth Expandable Body */}
      <div
        className={`grid transition-[grid-template-rows] duration-300 ease-out ${
          show ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        }`}
      >
        <div className="overflow-hidden">
          <p
            className={`px-5 pb-5 text-xs sm:text-sm text-zinc-400 leading-relaxed font-normal transition-opacity duration-300 ${
              show ? "opacity-100" : "opacity-0"
            }`}
          >
            {answer}
          </p>
        </div>
      </div>
    </div>
  );
};

export default Accordian;
