"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence, useScroll, useSpring } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Command,
  Globe,
  Mail,
  Menu,
  X,
} from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { GithubIcon, LinkedinIcon } from "./BrandIcons";

const NAV_LINKS = [
  { label: "Home", href: "#", id: "top" },
  { label: "About", href: "#about", id: "about" },
  { label: "Skills", href: "#skills", id: "skills" },
  { label: "Projects", href: "#projects", id: "projects" },
  { label: "Achievements", href: "#achievements", id: "achievements" },
  { label: "Contact", href: "#contact", id: "contact" },
];

export default function Navbar() {
  const [active, setActive] = useState("Home");
  const [hovered, setHovered] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [cmdOpen, setCmdOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 30,
    restDelta: 0.001,
  });

  // Track scroll state + active section spy
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      if (window.scrollY < 260) {
        setActive("Home");
        return;
      }
      const sections = NAV_LINKS.slice(1)
        .map((n) => ({
          label: n.label,
          el: document.getElementById(n.id),
        }))
        .filter((s) => s.el);

      for (let i = sections.length - 1; i >= 0; i--) {
        const rect = sections[i].el!.getBoundingClientRect();
        if (rect.top <= 220) {
          setActive(sections[i].label);
          break;
        }
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Cmd/Ctrl + K Spotlight shortcut
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCmdOpen((prev) => !prev);
      } else if (e.key === "Escape") {
        setCmdOpen(false);
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  // Lock body scroll when mobile drawer is open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const jumpTo = (href: string, label: string) => {
    setActive(label);
    setCmdOpen(false);
    setMobileOpen(false);
    if (href === "#") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      {/* Top Orange Scroll Hairline */}
      <motion.div
        style={{ scaleX }}
        className="pointer-events-none fixed top-0 left-0 right-0 z-[55] h-[2.5px] origin-left bg-orange-500"
      />

      {/* macOS Floating Frosted-Glass Navbar */}
      <header className="sticky top-3 sm:top-4 z-50 mx-auto w-[95%] max-w-6xl transition-all duration-300">
        <div
          className={`flex items-center justify-between gap-3 rounded-full border px-3 sm:px-5 py-2 transition-all duration-300 ${
            scrolled
              ? "border-black/[0.08] bg-white/80 backdrop-blur-2xl shadow-[0_14px_40px_rgba(15,23,42,0.10)]"
              : "border-black/[0.06] bg-white/65 backdrop-blur-xl shadow-[0_8px_24px_rgba(15,23,42,0.05)]"
          }`}
        >
          {/* Brand Avatar + Name */}
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              jumpTo("#", "Home");
            }}
            className="flex items-center gap-2.5 group shrink-0"
          >
            <div className="h-9 w-9 rounded-full overflow-hidden border-2 border-orange-500/50 shadow-sm group-hover:scale-105 group-hover:border-orange-500 transition-all bg-white">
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
              <div className="text-[10px] text-neutral-500 font-medium">
                Developer • Founder
              </div>
            </div>
          </a>

          {/* macOS Segmented Gliding Pill Navigation */}
          <nav
            onMouseLeave={() => setHovered(null)}
            className="hidden md:flex items-center gap-0.5 rounded-full bg-[#FAF7F2]/90 border border-black/[0.05] p-1"
          >
            {NAV_LINKS.map((item) => {
              const isActive = active === item.label;
              const isHovered = hovered === item.label;
              return (
                <a
                  key={item.label}
                  href={item.href}
                  onMouseEnter={() => setHovered(item.label)}
                  onClick={(e) => {
                    e.preventDefault();
                    jumpTo(item.href, item.label);
                  }}
                  className={`relative rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors z-10 ${
                    isActive
                      ? "text-white"
                      : "text-neutral-600 hover:text-[#0F172A]"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="macActivePill"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      className="absolute inset-0 -z-10 rounded-full bg-[#0F172A] shadow-sm"
                    />
                  )}
                  {!isActive && isHovered && (
                    <motion.span
                      layoutId="macHoverPill"
                      transition={{ type: "spring", stiffness: 400, damping: 32 }}
                      className="absolute inset-0 -z-20 rounded-full bg-black/[0.05]"
                    />
                  )}
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Right macOS Spotlight Trigger + Let's Talk */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setCmdOpen(true)}
              className="hidden lg:inline-flex items-center gap-1.5 rounded-full border border-black/[0.08] bg-[#FAF7F2] px-3 py-1.5 font-mono text-[11px] font-semibold text-neutral-600 hover:border-orange-400 hover:text-[#0F172A] transition-colors cursor-pointer"
              title="Spotlight Quick Jump (Ctrl+K)"
            >
              <Command className="h-3 w-3 text-orange-500" />
              <span>K</span>
            </button>

            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                jumpTo("#contact", "Contact");
              }}
              className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-[#0F172A] px-4 py-2 text-xs font-semibold text-white hover:bg-orange-500 transition-colors shadow-sm"
            >
              Let&apos;s Talk
              <ArrowRight className="h-3.5 w-3.5" />
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="md:hidden inline-flex items-center gap-1.5 rounded-full border border-black/10 bg-[#FAF7F2] px-3.5 py-2 text-xs font-bold text-[#0F172A] shadow-sm touch-manipulation active:scale-95 transition-transform cursor-pointer"
              aria-label="Open Menu"
              aria-expanded={mobileOpen}
            >
              <Menu className="h-4 w-4 text-orange-500" />
              <span>Menu</span>
            </button>
          </div>
        </div>
      </header>

      {/* macOS Spotlight Quick-Jump Modal (Ctrl/Cmd + K) */}
      <AnimatePresence>
        {cmdOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setCmdOpen(false)}
            className="fixed inset-0 z-[80] flex items-start justify-center bg-[#0F172A]/35 backdrop-blur-md pt-24 px-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: -10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: -10 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md rounded-3xl border border-black/10 bg-white/95 backdrop-blur-2xl shadow-2xl overflow-hidden"
            >
              <div className="flex items-center justify-between border-b border-black/[0.06] px-5 py-3.5">
                <div className="flex items-center gap-2 font-mono text-xs font-semibold text-neutral-500">
                  <Command className="h-3.5 w-3.5 text-orange-500" />
                  SPOTLIGHT NAVIGATION
                </div>
                <button
                  onClick={() => setCmdOpen(false)}
                  className="rounded-full p-1 text-neutral-400 hover:bg-black/5 hover:text-black cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="p-2.5 space-y-1">
                {NAV_LINKS.map((item, idx) => (
                  <button
                    key={item.label}
                    onClick={() => jumpTo(item.href, item.label)}
                    className="flex w-full items-center justify-between rounded-2xl px-4 py-2.5 text-sm font-semibold text-[#0F172A] hover:bg-[#FAF7F2] hover:text-orange-600 transition-colors cursor-pointer"
                  >
                    <span className="flex items-center gap-3">
                      <span className="font-mono text-[11px] text-orange-500">
                        0{idx + 1}
                      </span>
                      {item.label}
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-neutral-400" />
                  </button>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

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
                      onClick={(e) => {
                        e.preventDefault();
                        jumpTo(item.href, item.label);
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

              <div className="space-y-4 pt-5 border-t border-black/[0.07]">
                <a
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault();
                    jumpTo("#contact", "Contact");
                  }}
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
