import React from "react";

/**
 * Shared dark-theme section wrapper.
 * Provides consistent grid alignment, responsive padding, and subtle dark background alternating.
 */
const Section = ({ id, alt = false, className = "", children }) => {
  return (
    <section
      id={id}
      className={`w-full py-12 md:py-16 ${
        alt ? "bg-[#0b0b0e]" : "bg-[#080808]"
      } border-b border-white/[0.06] text-white ${className}`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        {children}
      </div>
    </section>
  );
};

export default Section;
