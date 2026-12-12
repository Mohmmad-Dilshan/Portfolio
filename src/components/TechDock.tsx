"use client";

import { motion } from "framer-motion";
import { SkillBrandIcon } from "./TechIcons";

interface DockSkill {
  name: string;
  color: string;
}

export default function TechDock({ skills }: { skills: DockSkill[] }) {
  const loopSkills = [...skills, ...skills];

  return (
    <div className="dock-wrapper relative overflow-x-clip rounded-3xl border border-black/[0.06] bg-white/85 backdrop-blur-md py-6 shadow-sm">
      {/* Subtle Left & Right Fade Edges */}
      <div className="pointer-events-none absolute inset-y-0 left-0 z-20 w-10 sm:w-16 bg-gradient-to-r from-[#FAF7F2] via-white/80 to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-20 w-10 sm:w-16 bg-gradient-to-l from-[#FAF7F2] via-white/80 to-transparent" />

      {/* Single-Row Continuous Auto-Scrolling macOS Dock */}
      <div className="animate-dock items-center gap-3.5 px-4 pt-4 pb-1">
        {loopSkills.map((skill, idx) => (
          <motion.div
            key={`${skill.name}-${idx}`}
            whileHover={{ scale: 1.28, y: -8 }}
            transition={{ type: "spring", stiffness: 360, damping: 20 }}
            className="group relative flex h-14 w-14 sm:h-16 sm:w-16 items-center justify-center rounded-[18px] border border-black/[0.08] bg-gradient-to-b from-white to-[#F7F4EE] shadow-[0_6px_16px_rgba(15,23,42,0.06),inset_0_1px_0_rgba(255,255,255,0.9)] hover:shadow-[0_14px_28px_rgba(249,115,22,0.22)] hover:border-orange-400/70 hover:z-30 cursor-pointer shrink-0"
          >
            <div
              className={`flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-xl ${skill.color}`}
            >
              <SkillBrandIcon name={skill.name} />
            </div>

            {/* Floating Tooltip */}
            <span className="pointer-events-none absolute -top-9 z-40 rounded-full bg-[#0F172A] px-2.5 py-1 font-mono text-[10px] font-semibold text-white opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap shadow-md">
              {skill.name}
            </span>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
