import React, { useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import ContactOption from "./ContactOption";
import TriggerButton from "./TriggerButton";
import useOutsideClose from "./useOutsideClose";
import { contactOptions } from "./contactOptions";

const listVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.06, staggerDirection: -1 } },
  exit: { transition: { staggerChildren: 0.04 } },
};

const FloatingContact = () => {
  const [isOpen, setIsOpen] = useState(false);
  const wrapperRef = useRef(null);

  useOutsideClose(wrapperRef, isOpen, () => setIsOpen(false));

  return (
    <div
      ref={wrapperRef}
      className="fixed right-4 bottom-4 sm:right-6 sm:bottom-6 z-[999] flex flex-col items-end gap-4"
    >
      <AnimatePresence>
        {isOpen && (
          <motion.div
            variants={listVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="flex flex-col gap-3 items-end"
          >
            {contactOptions.map((option, i) => (
              <ContactOption key={option.id} option={option} index={i} />
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      <TriggerButton isOpen={isOpen} onToggle={() => setIsOpen((p) => !p)} />
    </div>
  );
};

export default FloatingContact;
