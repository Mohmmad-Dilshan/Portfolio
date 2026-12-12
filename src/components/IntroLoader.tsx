"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const FLOATING_NODES = [
  { top: "24%", left: "16%", delay: 0 },
  { top: "32%", right: "18%", delay: 0.2 },
  { bottom: "26%", left: "22%", delay: 0.3 },
  { bottom: "22%", right: "15%", delay: 0.15 },
];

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
    setTimeout(() => setShow(false), 820);
  };

  useEffect(() => {
    const splitTimer = setTimeout(() => {
      triggerOpen();
    }, 1450);

    const safetyTimer = setTimeout(() => {
      setShow(false);
      onComplete?.();
    }, 2800);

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
          aria-label="Entering Digital Space"
        >
          {/* Top Cream 3D Space Half */}
          <motion.div
            initial={{ y: 0 }}
            animate={splitting ? { y: "-100%" } : { y: 0 }}
            transition={{ duration: 0.82, ease: [0.76, 0, 0.24, 1] }}
            className="absolute inset-x-0 top-0 h-1/2 bg-[#FAF7F2] flex flex-col justify-between items-center pt-6 pb-5 border-b border-black/[0.06] overflow-hidden"
          >
            {/* 3D Perspective Ceiling Grid */}
            <div
              className="pointer-events-none absolute inset-0 opacity-35"
              style={{
                backgroundImage:
                  "linear-gradient(to right, rgba(15,23,42,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(15,23,42,0.08) 1px, transparent 1px)",
                backgroundSize: "52px 52px",
                transform: "perspective(650px) rotateX(-52deg) scale(1.5)",
                transformOrigin: "bottom center",
                maskImage: "linear-gradient(to top, rgba(0,0,0,0.9), transparent 85%)",
              }}
            />

            {/* Top Telemetry Bar */}
            <div className="relative z-10 w-full max-w-6xl px-6 flex items-center justify-between font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.2em] text-neutral-500">
              <span className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-orange-500 animate-ping" />
                SPACE // ONLINE
              </span>
              <span>25.34° N • 74.63° E</span>
            </div>

            {/* Warm Portal Glow */}
            <div className="pointer-events-none absolute -bottom-16 h-40 w-96 rounded-full bg-orange-500/15 blur-3xl" />

            <div className="relative z-10 overflow-hidden px-4 text-center">
              <motion.div
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                className="font-display text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-[-0.04em] text-[#0F172A]"
              >
                WELCOME TO MY{" "}
                <span className="text-orange-500">DIGITAL SPACE.</span>
              </motion.div>
            </div>
          </motion.div>

          {/* Center Orange Portal Horizon Line */}
          <motion.div
            initial={{ scaleX: 0, opacity: 1 }}
            animate={
              splitting
                ? { scaleX: 1, opacity: 0 }
                : { scaleX: 1, opacity: 1 }
            }
            transition={{
              scaleX: { duration: 1.05, ease: [0.22, 1, 0.36, 1] },
              opacity: { duration: 0.25 },
            }}
            className="absolute top-1/2 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-orange-500 to-transparent origin-center z-20 -translate-y-1/2"
          />

          {/* Floating Space Crosshairs */}
          {FLOATING_NODES.map((pos, i) => (
            <motion.span
              key={i}
              initial={{ opacity: 0, scale: 0.5 }}
              animate={
                splitting
                  ? { opacity: 0, scale: 1.5 }
                  : { opacity: [0.25, 0.85, 0.25], scale: 1 }
              }
              transition={{
                duration: 1.6,
                delay: pos.delay,
                repeat: splitting ? 0 : Infinity,
              }}
              style={pos}
              className="pointer-events-none absolute z-10 font-mono text-xs text-orange-500/80"
            >
              +
            </motion.span>
          ))}

          {/* Bottom Cream 3D Space Half */}
          <motion.div
            initial={{ y: 0 }}
            animate={splitting ? { y: "100%" } : { y: 0 }}
            transition={{ duration: 0.82, ease: [0.76, 0, 0.24, 1] }}
            className="absolute inset-x-0 bottom-0 h-1/2 bg-[#FAF7F2] flex flex-col justify-between items-center pt-5 pb-6 overflow-hidden"
          >
            {/* 3D Perspective Floor Grid */}
            <div
              className="pointer-events-none absolute inset-0 opacity-35"
              style={{
                backgroundImage:
                  "linear-gradient(to right, rgba(15,23,42,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(15,23,42,0.08) 1px, transparent 1px)",
                backgroundSize: "52px 52px",
                transform: "perspective(650px) rotateX(52deg) scale(1.5)",
                transformOrigin: "top center",
                maskImage: "linear-gradient(to bottom, rgba(0,0,0,0.9), transparent 85%)",
              }}
            />

            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.2 }}
              className="relative z-10 font-mono text-[11px] sm:text-xs uppercase tracking-[0.28em] text-neutral-600 text-center px-4"
            >
              Ideas • Engineering • Execution
            </motion.p>

            {/* Bottom Telemetry Bar */}
            <div className="relative z-10 w-full max-w-6xl px-6 flex items-center justify-between font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.2em] text-neutral-400">
              <span>MOHMMAD DILSHAN</span>
              <span className="text-orange-500 font-semibold">TAP TO ENTER</span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
