"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function IntroLoader({
  onComplete,
}: {
  onComplete?: () => void;
}) {
  const [show, setShow] = useState(true);
  const [splitting, setSplitting] = useState(false);

  const triggerOpen = () => {
    setSplitting(true);
    onComplete?.();
    setTimeout(() => setShow(false), 780);
  };

  useEffect(() => {
    const splitTimer = setTimeout(() => {
      triggerOpen();
    }, 1150);

    const safetyTimer = setTimeout(() => {
      setShow(false);
      onComplete?.();
    }, 2400);

    return () => {
      clearTimeout(splitTimer);
      clearTimeout(safetyTimer);
    };
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <div
          onClick={triggerOpen}
          className="fixed inset-0 z-[9999] pointer-events-auto select-none cursor-pointer overflow-hidden"
          aria-label="Opening Portfolio"
        >
          {/* Top Cream Architectural Curtain */}
          <motion.div
            initial={{ y: 0 }}
            animate={splitting ? { y: "-100%" } : { y: 0 }}
            transition={{ duration: 0.78, ease: [0.76, 0, 0.24, 1] }}
            className="absolute inset-x-0 top-0 h-1/2 bg-[#FAF7F2] flex flex-col justify-end items-center pb-5 border-b border-black/[0.06]"
          >
            <div className="overflow-hidden px-4 text-center">
              <motion.div
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="font-display text-3xl sm:text-5xl font-extrabold tracking-[-0.04em] text-[#0F172A]"
              >
                WELCOME TO MY{" "}
                <span className="text-orange-500">DIGITAL SPACE.</span>
              </motion.div>
            </div>
          </motion.div>

          {/* Center Orange Laser Hairline */}
          <motion.div
            initial={{ scaleX: 0, opacity: 1 }}
            animate={
              splitting
                ? { scaleX: 1, opacity: 0 }
                : { scaleX: 1, opacity: 1 }
            }
            transition={{
              scaleX: { duration: 0.9, ease: [0.22, 1, 0.36, 1] },
              opacity: { duration: 0.25 },
            }}
            className="absolute top-1/2 left-0 right-0 h-[2px] bg-orange-500 origin-center z-10 -translate-y-1/2"
          />

          {/* Bottom Cream Architectural Curtain */}
          <motion.div
            initial={{ y: 0 }}
            animate={splitting ? { y: "100%" } : { y: 0 }}
            transition={{ duration: 0.78, ease: [0.76, 0, 0.24, 1] }}
            className="absolute inset-x-0 bottom-0 h-1/2 bg-[#FAF7F2] flex flex-col justify-start items-center pt-5"
          >
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.18 }}
              className="font-mono text-[11px] sm:text-xs uppercase tracking-[0.28em] text-neutral-500"
            >
              Ideas • Engineering • Execution
            </motion.p>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
