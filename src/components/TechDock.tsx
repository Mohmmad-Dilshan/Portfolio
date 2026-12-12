"use client";

import { useRef } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { SkillBrandIcon } from "./TechIcons";

interface DockSkill {
  name: string;
  color: string;
}

function DockItem({
  skill,
  mouseX,
}: {
  skill: DockSkill;
  mouseX: MotionValue<number>;
}) {
  const ref = useRef<HTMLDivElement>(null);

  const distance = useTransform(mouseX, (val) => {
    const bounds = ref.current?.getBoundingClientRect() ?? { x: 0, width: 0 };
    return val - bounds.x - bounds.width / 2;
  });

  const widthSync = useTransform(distance, [-140, 0, 140], [56, 86, 56]);
  const width = useSpring(widthSync, {
    mass: 0.15,
    stiffness: 220,
    damping: 16,
  });

  return (
    <motion.div
      ref={ref}
      style={{ width, height: width }}
      className="group relative flex flex-col items-center justify-center rounded-[20px] border border-black/[0.08] bg-gradient-to-b from-white to-[#F7F4EE] shadow-[0_6px_16px_rgba(15,23,42,0.06),inset_0_1px_0_rgba(255,255,255,0.9)] hover:shadow-[0_14px_28px_rgba(249,115,22,0.18)] hover:border-orange-400/60 transition-colors cursor-pointer shrink-0"
    >
      <div
        className={`flex h-9 w-9 sm:h-11 sm:w-11 items-center justify-center rounded-xl ${skill.color}`}
      >
        <SkillBrandIcon name={skill.name} />
      </div>

      {/* Floating Tooltip */}
      <span className="pointer-events-none absolute -top-9 rounded-full bg-[#0F172A] px-2.5 py-1 font-mono text-[10px] font-semibold text-white opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap shadow-md">
        {skill.name}
      </span>
    </motion.div>
  );
}

export default function TechDock({ skills }: { skills: DockSkill[] }) {
  const mouseX = useMotionValue(Infinity);

  return (
    <div className="space-y-4">
      {/* Desktop macOS Magnifying Dock */}
      <div
        onMouseMove={(e) => mouseX.set(e.pageX)}
        onMouseLeave={() => mouseX.set(Infinity)}
        className="hidden sm:flex items-end justify-center gap-3 rounded-3xl border border-black/[0.06] bg-white/80 backdrop-blur-md px-6 py-5 shadow-sm min-h-[126px]"
      >
        {skills.map((skill) => (
          <DockItem key={skill.name} skill={skill} mouseX={mouseX} />
        ))}
      </div>

      {/* Mobile Clean Interactive Grid */}
      <div className="grid grid-cols-4 gap-2.5 sm:hidden">
        {skills.map((skill) => (
          <div
            key={skill.name}
            className="rounded-2xl border border-black/[0.06] bg-white p-3 flex flex-col items-center justify-center gap-1.5 shadow-sm active:scale-95 transition-transform"
          >
            <div
              className={`flex h-9 w-9 items-center justify-center rounded-xl ${skill.color}`}
            >
              <SkillBrandIcon name={skill.name} />
            </div>
            <span className="text-[10px] font-bold text-[#0F172A] text-center leading-tight">
              {skill.name}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
