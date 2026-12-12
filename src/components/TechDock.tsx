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

  const widthSync = useTransform(distance, [-130, 0, 130], [52, 78, 52]);
  const width = useSpring(widthSync, {
    mass: 0.15,
    stiffness: 220,
    damping: 16,
  });

  return (
    <motion.div
      ref={ref}
      style={{ width, height: width }}
      className="group relative flex flex-col items-center justify-center rounded-[18px] border border-black/[0.08] bg-gradient-to-b from-white to-[#F7F4EE] shadow-[0_6px_16px_rgba(15,23,42,0.06),inset_0_1px_0_rgba(255,255,255,0.9)] hover:shadow-[0_14px_28px_rgba(249,115,22,0.18)] hover:border-orange-400/60 transition-colors cursor-pointer shrink-0"
    >
      <div
        className={`flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-xl ${skill.color}`}
      >
        <SkillBrandIcon name={skill.name} />
      </div>

      {/* Floating Tooltip */}
      <span className="pointer-events-none absolute -top-9 z-30 rounded-full bg-[#0F172A] px-2.5 py-1 font-mono text-[10px] font-semibold text-white opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap shadow-md">
        {skill.name}
      </span>
    </motion.div>
  );
}

function DockRow({ skills }: { skills: DockSkill[] }) {
  const mouseX = useMotionValue(Infinity);

  return (
    <div
      onMouseMove={(e) => mouseX.set(e.pageX)}
      onMouseLeave={() => mouseX.set(Infinity)}
      className="flex items-end justify-center gap-2.5 sm:gap-3 min-h-[84px]"
    >
      {skills.map((skill) => (
        <DockItem key={skill.name} skill={skill} mouseX={mouseX} />
      ))}
    </div>
  );
}

export default function TechDock({ skills }: { skills: DockSkill[] }) {
  const midpoint = Math.ceil(skills.length / 2);
  const row1 = skills.slice(0, midpoint);
  const row2 = skills.slice(midpoint);

  return (
    <div className="space-y-4">
      {/* Desktop 2-Row macOS Magnifying Dock */}
      <div className="hidden sm:flex flex-col gap-3 rounded-3xl border border-black/[0.06] bg-white/85 backdrop-blur-md px-5 py-5 shadow-sm">
        <DockRow skills={row1} />
        {row2.length > 0 && <DockRow skills={row2} />}
      </div>

      {/* Mobile Clean 4-Column Interactive Tool Grid */}
      <div className="grid grid-cols-4 gap-2.5 sm:hidden">
        {skills.map((skill) => (
          <div
            key={skill.name}
            className="rounded-2xl border border-black/[0.06] bg-white p-2.5 flex flex-col items-center justify-center gap-1.5 shadow-sm active:scale-95 transition-transform"
          >
            <div
              className={`flex h-9 w-9 items-center justify-center rounded-xl ${skill.color}`}
            >
              <SkillBrandIcon name={skill.name} />
            </div>
            <span className="text-[10px] font-bold text-[#0F172A] text-center leading-tight line-clamp-1">
              {skill.name}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
