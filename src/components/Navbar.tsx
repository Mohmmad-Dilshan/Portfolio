"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence, useScroll, useSpring } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Globe,
  Mail,
  Menu,
  X,
} from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { GithubIcon, LinkedinIcon } from "./BrandIcons";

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

  // Lock body scroll when mobile drawer is open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <>
      <header className="sticky top-0 z-50 w-full bg-[#FAF7F2]/95 backdrop-blur-md border-b border-black/[0.04]">
        <motion.div
          style={{ scaleX }}
          className="pointer-events-none fixed top-0 left-0 right-0 z-[55] h-[3px] origin-left bg-orange-500"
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

          {/* Centered Desktop Pill Nav */}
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

          {/* Right CTA + Mobile Menu Trigger */}
          <div className="flex items-center gap-2">
            <a
              href="#contact"
              className="hidden sm:inline-flex items-center gap-2 rounded-full bg-[#0F172A] px-5 py-2.5 text-xs font-semibold text-white hover:bg-orange-500 transition-colors shadow-sm"
            >
              Let&apos;s Talk
              <ArrowRight className="h-3.5 w-3.5" />
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="md:hidden inline-flex items-center gap-2 rounded-full border border-black/15 bg-white px-4 py-2 text-xs font-bold text-[#0F172A] shadow-sm touch-manipulation active:scale-95 transition-transform cursor-pointer"
              aria-label="Open Menu"
              aria-expanded={mobileOpen}
            >
              <Menu className="h-4 w-4 text-orange-500" />
              <span>Menu</span>
            </button>
          </div>
        </div>
      </header>

      {/* Modern Mobile Editorial Slide-Over Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="fixed inset-0 z-[70] md:hidden bg-[#0F172A]/45 backdrop-blur-sm flex justify-end"
            onClick={() => setMobileOpen(false)}
          >
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 320, damping: 32 }}
              onClick={(e) => e.stopPropagation()}
              className="relative h-full w-[88%] max-w-sm bg-[#FAF7F2] shadow-2xl flex flex-col justify-between p-6 overflow-y-auto"
            >
              {/* Top Header */}
              <div className="flex items-center justify-between pb-5 border-b border-black/[0.07]">
                <div className="flex items-center gap-2.5">
                  <div className="h-9 w-9 rounded-full overflow-hidden border-2 border-orange-500/50 bg-white">
                    <img
                      src="/images/dilshan-real.jpg"
                      alt="Mohmmad Dilshan"
                      className="h-full w-full object-cover object-top"
                    />
                  </div>
                  <div className="leading-tight">
                    <div className="font-display text-sm font-extrabold text-[#0F172A]">
                      Mohmmad Dilshan
                    </div>
                    <div className="text-[10px] font-medium text-orange-600">
                      Pan India &amp; Remote
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => setMobileOpen(false)}
                  className="rounded-full bg-white border border-black/10 p-2 text-[#0F172A] shadow-sm active:scale-95 transition-transform cursor-pointer"
                  aria-label="Close Menu"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Numbered Editorial Nav Links */}
              <div className="py-6 space-y-2 flex-1">
                {NAV_LINKS.map((item, idx) => {
                  const isActive = active === item.label;
                  return (
                    <motion.a
                      key={item.label}
                      href={item.href}
                      initial={{ opacity: 0, x: 18 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.05 + idx * 0.04 }}
                      onClick={() => {
                        setActive(item.label);
                        setMobileOpen(false);
                      }}
                      className={`group flex items-center justify-between rounded-2xl px-4 py-3.5 transition-all ${
                        isActive
                          ? "bg-[#0F172A] text-white shadow-md"
                          : "bg-white/70 border border-black/[0.05] text-[#0F172A] hover:bg-white"
                      }`}
                    >
                      <div className="flex items-center gap-3.5">
                        <span
                          className={`font-mono text-[11px] font-bold ${
                            isActive ? "text-orange-400" : "text-orange-500"
                          }`}
                        >
                          0{idx + 1}
                        </span>
                        <span className="font-display text-lg font-extrabold tracking-tight">
                          {item.label}
                        </span>
                      </div>
                      <ArrowUpRight
                        className={`h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${
                          isActive ? "text-orange-400" : "text-neutral-400"
                        }`}
                      />
                    </motion.a>
                  );
                })}
              </div>

              {/* Bottom CTA + Socials */}
              <div className="space-y-4 pt-5 border-t border-black/[0.07]">
                <a
                  href="#contact"
                  onClick={() => setMobileOpen(false)}
                  className="flex w-full items-center justify-center gap-2 rounded-2xl bg-orange-500 px-5 py-3.5 text-sm font-bold text-white shadow-lg shadow-orange-500/25 active:scale-[0.98] transition-transform"
                >
                  Let&apos;s Talk
                  <ArrowRight className="h-4 w-4" />
                </a>

                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-mono text-neutral-500">
                    CONNECT
                  </span>
                  <div className="flex items-center gap-2">
                    <a
                      href={PROFILE.socials.github}
                      target="_blank"
                      rel="noreferrer"
                      aria-label="GitHub"
                      className="flex h-9 w-9 items-center justify-center rounded-full bg-white border border-black/[0.06] text-[#0F172A] shadow-sm"
                    >
                      <GithubIcon className="h-4 w-4" />
                    </a>
                    <a
                      href={PROFILE.socials.linkedin}
                      target="_blank"
                      rel="noreferrer"
                      aria-label="LinkedIn"
                      className="flex h-9 w-9 items-center justify-center rounded-full bg-white border border-black/[0.06] text-[#0A66C2] shadow-sm"
                    >
                      <LinkedinIcon className="h-4 w-4" />
                    </a>
                    <a
                      href={PROFILE.socials.website}
                      target="_blank"
                      rel="noreferrer"
                      aria-label="Website"
                      className="flex h-9 w-9 items-center justify-center rounded-full bg-white border border-black/[0.06] text-orange-500 shadow-sm"
                    >
                      <Globe className="h-4 w-4" />
                    </a>
                    <a
                      href={`mailto:${PROFILE.email}`}
                      aria-label="Email"
                      className="flex h-9 w-9 items-center justify-center rounded-full bg-white border border-black/[0.06] text-emerald-600 shadow-sm"
                    >
                      <Mail className="h-4 w-4" />
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
