import React from "react";
import { motion } from "framer-motion";
import { IoChatbubbleEllipsesOutline, IoClose } from "react-icons/io5";

const TriggerButton = ({ isOpen, onToggle }) => {
  return (
    <div className="relative group">
      {!isOpen && (
        <span className="absolute inset-0 rounded-full bg-orange-600/60 animate-ping" />
      )}
      <motion.button
        type="button"
        onClick={onToggle}
        animate={{ rotate: isOpen ? 90 : 0 }}
        transition={{ duration: 0.3, ease: "easeInOut" }}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.94 }}
        aria-label={isOpen ? "Close contact options" : "Open contact options"}
        aria-expanded={isOpen}
        className="relative w-14 h-14 min-w-[44px] min-h-[44px] rounded-full bg-orange-600 hover:bg-orange-500 text-white shadow-lg shadow-orange-600/40 flex items-center justify-center transition-colors duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-300 focus-visible:ring-offset-2"
      >
        {isOpen ? (
          <IoClose size={"24px"} />
        ) : (
          <IoChatbubbleEllipsesOutline size={"24px"} />
        )}
      </motion.button>

      {!isOpen && (
        <span className="pointer-events-none absolute right-full mr-3 top-1/2 -translate-y-1/2 whitespace-nowrap bg-[#2A2622] text-white text-xs px-3 py-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 shadow-lg">
          Let&apos;s Talk
        </span>
      )}
    </div>
  );
};

export default TriggerButton;
