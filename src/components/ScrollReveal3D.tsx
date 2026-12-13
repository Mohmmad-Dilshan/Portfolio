"use client";

import { useRef, type ReactNode } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";

export default function ScrollReveal3D({
  children,
  id,
  className = "",
}: {
  children: ReactNode;
  id?: string;
  className?: string;
}) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 95%", "start 45%"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 26,
    mass: 0.4,
  });

  const rotateX = useTransform(smoothProgress, [0, 1], [5, 0]);
  const scale = useTransform(smoothProgress, [0, 1], [0.965, 1]);
  const y = useTransform(smoothProgress, [0, 1], [26, 0]);

  return (
    <div style={{ perspective: "1200px" }}>
      <motion.section
        ref={ref}
        id={id}
        style={{
          rotateX,
          scale,
          y,
          transformStyle: "preserve-3d",
        }}
        className={className}
      >
        {children}
      </motion.section>
    </div>
  );
}
