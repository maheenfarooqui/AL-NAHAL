

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUp } from "lucide-react";

export function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > 500);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          onClick={scrollToTop}
          aria-label="Back to top"
          initial={{
            opacity: 0,
            y: -120,
            scale: 0.8,
          }}
          animate={{
            opacity: 1,
            y: 0,
            scale: 1,
          }}
          exit={{
            opacity: 0,
            y: -80,
            scale: 0.8,
          }}
          transition={{
            type: "spring",
            stiffness: 260,
            damping: 18,
            mass: 0.8,
          }}
          className="fixed bottom-6 right-6 z-[900] flex h-12 w-12 items-center justify-center rounded-full cursor-pointer bg-[#EB6D2F] text-white shadow-lg transition-colors duration-300 
          hover:bg-[#EB6D2F] md:bottom-8 md:right-8"
        >
          <ArrowUp
            className="h-5 w-5"
            strokeWidth={1.5}
          />
        </motion.button>
      )}
    </AnimatePresence>
  );
}