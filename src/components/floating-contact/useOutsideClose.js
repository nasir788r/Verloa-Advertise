import { useEffect } from "react";

const useOutsideClose = (ref, isOpen, onClose) => {
  useEffect(() => {
    if (!isOpen) return undefined;

    const handleClick = (e) => {
      if (ref.current && !ref.current.contains(e.target)) onClose();
    };
    const handleKey = (e) => {
      if (e.key === "Escape") onClose();
    };

    document.addEventListener("mousedown", handleClick);
    document.addEventListener("keydown", handleKey);
    return () => {
      document.removeEventListener("mousedown", handleClick);
      document.removeEventListener("keydown", handleKey);
    };
  }, [isOpen, ref, onClose]);
};

export default useOutsideClose;
