import React from "react";
import { motion } from "framer-motion";
import { HiOutlineArrowUpRight } from "react-icons/hi2";

const itemVariants = {
  hidden: { opacity: 0, y: 14, scale: 0.92, filter: "blur(4px)" },
  visible: { opacity: 1, y: 0, scale: 1, filter: "blur(0px)" },
  exit: { opacity: 0, y: 10, scale: 0.94, filter: "blur(2px)" },
};

const ContactOption = ({ option, index }) => {
  const Icon = option.icon;

  return (
    <motion.a
      href={option.href}
      target="_blank"
      rel="noreferrer"
      variants={itemVariants}
      transition={{ duration: 0.28, delay: index * 0.06, ease: "easeOut" }}
      whileHover={{ x: -4, scale: 1.03 }}
      whileTap={{ scale: 0.97 }}
      className="group flex items-center gap-3 min-w-[230px] sm:min-w-[250px] bg-[#2A2622]/90 backdrop-blur-md border border-white/10 shadow-xl rounded-2xl px-4 py-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-500"
      aria-label={`${option.label}: ${option.description}`}
    >
      <span
        className="shrink-0 w-10 h-10 min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full text-white transition-colors duration-300"
        style={{ backgroundColor: option.hoverColor }}
      >
        <Icon size={"20px"} />
      </span>
      <span className="flex-1">
        <span className="block text-white text-sm font-medium tracking-wide">
          {option.label}
        </span>
        <span className="block text-white/60 text-xs mt-0.5">
          {option.description}
        </span>
      </span>
      <HiOutlineArrowUpRight
        className="text-white/40 group-hover:text-orange-400 transition-colors duration-300"
        size={"16px"}
      />
    </motion.a>
  );
};

export default ContactOption;
