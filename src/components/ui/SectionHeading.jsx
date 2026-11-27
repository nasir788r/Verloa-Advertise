import React from "react";

/**
 * Reusable section heading:
 * Clean, modern typography with balanced weight (font-medium)
 * and brand gradient accent bar.
 */
const SectionHeading = ({
  title,
  subtitle,
  eyebrow,
  dark = true,
  className = "",
  titleClassName = "",
}) => {
  return (
    <div className={className}>
      {eyebrow && (
        <div className="flex justify-center mb-3">
          <span className="eyebrow">{eyebrow}</span>
        </div>
      )}
      <h2
        className={`text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-center ${
          dark ? "text-white" : "text-white"
        } ${titleClassName}`}
      >
        {title}
      </h2>
      <div className="flex justify-center items-center mt-3">
        <div className="bg-gradient-to-r from-orange-500 to-amber-500 h-1 w-16 rounded-full"></div>
      </div>
      {subtitle && (
        <p
          className={`text-center mt-4 mb-10 text-sm sm:text-base font-normal max-w-2xl mx-auto leading-relaxed text-zinc-400`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
};

export default SectionHeading;
