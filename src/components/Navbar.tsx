"use client";

import { useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { ArrowRight, Menu, X } from "lucide-react";

const NAV_LINKS = [
  { label: "Home", href: "#" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Achievements", href: "#achievements" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [active, setActive] = useState("Home");
  const [mobileOpen, setMobileOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <header className="sticky top-0 z-40 w-full bg-[#FAF7F2]/90 backdrop-blur-md border-b border-black/[0.04]">
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 z-50 h-[3px] origin-left bg-orange-500"
      />
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
        {/* Brand Avatar + Name */}
        <a href="#" className="flex items-center gap-3 group">
          <div className="h-10 w-10 rounded-full overflow-hidden border-2 border-orange-500/40 shadow-sm group-hover:border-orange-500 transition-colors bg-white shrink-0">
            <img
              src="/images/dilshan-real.jpg"
              alt="Mohmmad Dilshan"
              className="h-full w-full object-cover object-top"
            />
          </div>
          <div className="leading-tight">
            <div className="text-sm sm:text-base font-bold text-[#0F172A]">
              Mohmmad Dilshan
            </div>
            <div className="text-[11px] text-neutral-500 font-medium">
              Developer • Founder
            </div>
          </div>
        </a>

        {/* Centered Pill Nav */}
        <nav className="hidden md:flex items-center gap-1 rounded-full bg-white/80 border border-black/[0.06] px-2 py-1.5 shadow-sm">
          {NAV_LINKS.map((item) => {
            const isActive = active === item.label;
            return (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setActive(item.label)}
                className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-all ${
                  isActive
                    ? "bg-[#0F172A] text-white shadow-sm"
                    : "text-neutral-600 hover:text-[#0F172A]"
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Right CTA + Mobile Menu Button */}
        <div className="flex items-center gap-2">
          <a
            href="#contact"
            className="hidden sm:inline-flex items-center gap-2 rounded-full bg-[#0F172A] px-5 py-2.5 text-xs font-semibold text-white hover:bg-orange-500 transition-colors shadow-sm"
          >
            Let&apos;s Talk
            <ArrowRight className="h-3.5 w-3.5" />
          </a>

          <button
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden rounded-xl border border-black/10 bg-white p-2 text-[#0F172A] cursor-pointer"
            aria-label="Toggle Menu"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div className="md:hidden border-t border-black/[0.06] bg-[#FAF7F2] px-4 py-4 space-y-2">
          {NAV_LINKS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={() => {
                setActive(item.label);
                setMobileOpen(false);
              }}
              className="block rounded-xl px-4 py-2.5 text-sm font-semibold text-[#0F172A] hover:bg-white"
            >
              {item.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setMobileOpen(false)}
            className="block rounded-xl bg-[#0F172A] px-4 py-2.5 text-center text-sm font-semibold text-white"
          >
            Let&apos;s Talk →
          </a>
        </div>
      )}
    </header>
  );
}
