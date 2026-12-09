"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function IntroLoader({
  onComplete,
}: {
  onComplete?: () => void;
}) {
  const [show, setShow] = useState(true);
  const [progress, setProgress] = useState(0);

  const finishIntro = () => {
    setShow(false);
    onComplete?.();
  };

  useEffect(() => {
    let current = 0;
    const interval = setInterval(() => {
      current += Math.floor(Math.random() * 4) + 4;
      if (current >= 100) {
        current = 100;
        setProgress(100);
        clearInterval(interval);
        setTimeout(finishIntro, 420);
      } else {
        setProgress(current);
      }
    }, 85);

    const safetyTimeout = setTimeout(() => {
      setProgress(100);
      finishIntro();
    }, 3200);

    return () => {
      clearInterval(interval);
      clearTimeout(safetyTimeout);
    };
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ y: 0 }}
          exit={{ y: "-100%" }}
          transition={{ duration: 0.85, ease: [0.76, 0, 0.24, 1] }}
          onClick={finishIntro}
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-between bg-[#0F172A] px-6 py-10 text-white select-none cursor-pointer"
          aria-label="Loading Portfolio"
        >
          {/* Top Telemetry */}
          <div className="w-full max-w-6xl flex items-center justify-between font-mono text-[11px] uppercase tracking-widest text-slate-400">
            <span>DILSHAN.DEV</span>
            <span className="text-orange-400">PORTFOLIO // 2026</span>
          </div>

          {/* Center Reveal */}
          <div className="flex flex-col items-center text-center space-y-5">
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.35 }}
              className="h-16 w-16 rounded-full overflow-hidden border-2 border-orange-500 shadow-lg shadow-orange-500/25"
            >
              <img
                src="/images/dilshan-real.jpg"
                alt="Mohmmad Dilshan"
                className="h-full w-full object-cover object-top"
              />
            </motion.div>

            <div className="overflow-hidden">
              <motion.h2
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-white"
              >
                Mohmmad <span className="text-orange-500">Dilshan</span>
              </motion.h2>
            </div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.15 }}
              className="font-mono text-xs uppercase tracking-[0.25em] text-slate-400"
            >
              Developer • Founder • Architect
            </motion.p>
          </div>

          {/* Bottom Progress Bar & Counter */}
          <div className="w-full max-w-md space-y-2.5">
            <div className="flex items-center justify-between font-mono text-xs">
              <span className="text-slate-400">INITIALIZING EXPERIENCE</span>
              <span className="text-orange-400 font-bold">{progress}%</span>
            </div>
            <div className="h-1 w-full rounded-full bg-white/10 overflow-hidden">
              <motion.div
                className="h-full bg-orange-500 rounded-full"
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.12 }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
