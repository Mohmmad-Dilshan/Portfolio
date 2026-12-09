"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence, useMotionValue, useSpring } from "framer-motion";

interface Ripple {
  id: number;
  x: number;
  y: number;
}

export default function TactileEffects() {
  const [isFinePointer, setIsFinePointer] = useState(false);
  const [cursorVisible, setCursorVisible] = useState(false);
  const [hoverMode, setHoverMode] = useState<"default" | "pointer" | "card">("default");
  const [isPressed, setIsPressed] = useState(false);
  const [ripples, setRipples] = useState<Ripple[]>([]);

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  const springX = useSpring(cursorX, { damping: 26, stiffness: 360, mass: 0.35 });
  const springY = useSpring(cursorY, { damping: 26, stiffness: 360, mass: 0.35 });

  useEffect(() => {
    const fine = !window.matchMedia("(pointer: coarse)").matches;
    setIsFinePointer(fine);

    const spawnRipple = (x: number, y: number) => {
      const id = Date.now() + Math.random();
      setRipples((prev) => [...prev.slice(-4), { id, x, y }]);
      setTimeout(() => {
        setRipples((prev) => prev.filter((r) => r.id !== id));
      }, 650);
    };

    const onPointerDown = (e: PointerEvent) => {
      setIsPressed(true);
      spawnRipple(e.clientX, e.clientY);
    };

    const onPointerUp = () => {
      setIsPressed(false);
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!fine) return;
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      if (!cursorVisible) setCursorVisible(true);

      const target = e.target as HTMLElement | null;
      if (target?.closest("article")) {
        setHoverMode("card");
      } else if (target?.closest("a, button, input, textarea")) {
        setHoverMode("pointer");
      } else {
        setHoverMode("default");
      }
    };

    const onMouseLeave = () => setCursorVisible(false);

    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    window.addEventListener("pointerup", onPointerUp, { passive: true });
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("mouseleave", onMouseLeave);

    return () => {
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("mouseleave", onMouseLeave);
    };
  }, [cursorX, cursorY, cursorVisible]);

  return (
    <>
      {/* Global Tap / Click Orange Ripple Bursts (Desktop + Mobile) */}
      <div className="pointer-events-none fixed inset-0 z-[9998] overflow-hidden">
        <AnimatePresence>
          {ripples.map((r) => (
            <motion.span
              key={r.id}
              initial={{ scale: 0.2, opacity: 0.75 }}
              animate={{ scale: 2.3, opacity: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.55, ease: "easeOut" }}
              style={{ left: r.x, top: r.y }}
              className="absolute -translate-x-1/2 -translate-y-1/2 h-10 w-10 rounded-full border-2 border-orange-500/80 bg-orange-500/10"
            />
          ))}
        </AnimatePresence>
      </div>

      {/* Desktop Tactile Custom Cursor */}
      {isFinePointer && cursorVisible && (
        <>
          <motion.div
            style={{ x: springX, y: springY }}
            animate={{
              width: hoverMode === "card" ? 56 : hoverMode === "pointer" ? 42 : 28,
              height: hoverMode === "card" ? 56 : hoverMode === "pointer" ? 42 : 28,
              scale: isPressed ? 0.82 : 1,
              borderColor:
                hoverMode !== "default"
                  ? "rgba(249, 115, 22, 0.9)"
                  : "rgba(15, 23, 42, 0.35)",
              backgroundColor:
                hoverMode === "card"
                  ? "rgba(249, 115, 22, 0.14)"
                  : hoverMode === "pointer"
                    ? "rgba(249, 115, 22, 0.08)"
                    : "rgba(255, 255, 255, 0)",
            }}
            transition={{ duration: 0.14 }}
            className="pointer-events-none fixed top-0 left-0 z-[9999] -translate-x-1/2 -translate-y-1/2 rounded-full border-2 flex items-center justify-center"
          >
            {hoverMode === "card" && (
              <span className="font-mono text-[9px] font-extrabold tracking-wider text-orange-600">
                VIEW
              </span>
            )}
          </motion.div>

          <motion.div
            style={{ x: cursorX, y: cursorY }}
            animate={{ scale: isPressed ? 1.6 : 1 }}
            transition={{ duration: 0.1 }}
            className="pointer-events-none fixed top-0 left-0 z-[9999] h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-orange-500"
          />
        </>
      )}
    </>
  );
}
