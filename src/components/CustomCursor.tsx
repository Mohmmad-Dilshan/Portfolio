"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export default function CustomCursor() {
  const [visible, setVisible] = useState(false);
  const [hoveringInteractive, setHoveringInteractive] = useState(false);

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  const springX = useSpring(cursorX, { damping: 28, stiffness: 380, mass: 0.4 });
  const springY = useSpring(cursorY, { damping: 28, stiffness: 380, mass: 0.4 });

  useEffect(() => {
    // Only enable on fine-pointer (mouse) devices
    if (window.matchMedia("(pointer: coarse)").matches) return;

    const onMove = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      if (!visible) setVisible(true);

      const target = e.target as HTMLElement | null;
      const isInteractive = Boolean(
        target?.closest("a, button, input, textarea, [data-interactive='true']")
      );
      setHoveringInteractive(isInteractive);
    };

    const onLeave = () => setVisible(false);

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);

    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, [cursorX, cursorY, visible]);

  if (!visible) return null;

  return (
    <>
      {/* Outer tactile ring */}
      <motion.div
        style={{ x: springX, y: springY }}
        animate={{
          width: hoveringInteractive ? 44 : 28,
          height: hoveringInteractive ? 44 : 28,
          borderColor: hoveringInteractive
            ? "rgba(200, 255, 0, 0.85)"
            : "rgba(255, 255, 255, 0.3)",
          backgroundColor: hoveringInteractive
            ? "rgba(200, 255, 0, 0.08)"
            : "transparent",
        }}
        transition={{ duration: 0.15 }}
        className="pointer-events-none fixed top-0 left-0 z-[9999] -translate-x-1/2 -translate-y-1/2 rounded-full border mix-blend-difference"
      />
      {/* Precision center dot */}
      <motion.div
        style={{ x: cursorX, y: cursorY }}
        className="pointer-events-none fixed top-0 left-0 z-[9999] h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#C8FF00]"
      />
    </>
  );
}
