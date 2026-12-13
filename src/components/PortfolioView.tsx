"use client";

import { useEffect, useRef, useState } from "react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
  useInView,
  useMotionValue,
  useSpring,
} from "framer-motion";
import {
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  Award,
  Check,
  Clock,
  Code2,
  Copy,
  Download,
  ExternalLink,
  Flame,
  Globe,
  GraduationCap,
  Layers,
  Mail,
  MapPin,
  Rocket,
  Search,
  Send,
  ShieldCheck,
  Terminal,
  Trophy,
  X,
} from "lucide-react";
import Navbar from "./Navbar";
import ProjectMockup from "./ProjectMockup";
import ProjectShowcase from "./ProjectShowcase";
import TechDock from "./TechDock";
import Tilt3DCard from "./Tilt3DCard";
import HeroAmbient3D from "./HeroAmbient3D";
import SpatialWorld3D from "./SpatialWorld3D";
import Globe3D from "./Globe3D";
import TactileEffects from "./TactileEffects";
import IntroLoader from "./IntroLoader";
import Lenis from "lenis";
import { GithubIcon, LinkedinIcon } from "./BrandIcons";
import { AppleWaveIcon } from "./TechIcons";
import {
  ACHIEVEMENTS,
  EDUCATION_LIST,
  EXPERIENCE,
  PROFILE,
  PROJECTS,
  SKILL_GROUPS,
  type Achievement,
  type Project,
} from "@/data/portfolio";

const TOP_SKILLS = [
  { name: "React 19", color: "text-sky-600 bg-sky-50" },
  { name: "Next.js", color: "text-neutral-900 bg-neutral-100" },
  { name: "JavaScript", color: "text-amber-600 bg-amber-50" },
  { name: "TypeScript", color: "text-blue-600 bg-blue-50" },
  { name: "Tailwind CSS", color: "text-cyan-600 bg-cyan-50" },
  { name: "Node.js", color: "text-emerald-600 bg-emerald-50" },
  { name: "Express.js", color: "text-neutral-800 bg-neutral-100" },
  { name: "PHP", color: "text-indigo-600 bg-indigo-50" },
  { name: "PostgreSQL", color: "text-indigo-600 bg-indigo-50" },
  { name: "MySQL", color: "text-sky-700 bg-sky-50" },
  { name: "MongoDB", color: "text-green-600 bg-green-50" },
  { name: "Supabase", color: "text-emerald-600 bg-emerald-50" },
  { name: "Firebase", color: "text-amber-600 bg-amber-50" },
  { name: "Git & GitHub", color: "text-neutral-900 bg-neutral-100" },
  { name: "Vercel", color: "text-neutral-900 bg-orange-50" },
  { name: "Cloudflare", color: "text-orange-600 bg-orange-50" },
];

const FOCUS_PHRASES = [
  "CreatorBharat (Adani Selected)",
  "Security-Hardened APIs",
  "Voice AI & Next.js Systems",
];

function CountUpNumber({ target, suffix = "" }: { target: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-40px" });
  const [val, setVal] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    let start = 0;
    const duration = 900;
    const stepTime = 24;
    const steps = Math.max(1, Math.floor(duration / stepTime));
    const increment = target / steps;

    const timer = setInterval(() => {
      start += increment;
      if (start >= target) {
        setVal(target);
        clearInterval(timer);
      } else {
        setVal(Math.floor(start));
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, [isInView, target]);

  return (
    <span ref={ref}>
      {val}
      {suffix}
    </span>
  );
}

function AchievementIcon({ icon }: { icon: Achievement["icon"] }) {
  switch (icon) {
    case "trophy":
      return <Trophy className="h-5 w-5 text-orange-500" />;
    case "github":
      return <GithubIcon className="h-5 w-5 text-[#0F172A]" />;
    case "shield":
      return <ShieldCheck className="h-5 w-5 text-emerald-600" />;
    case "rocket":
      return <Rocket className="h-5 w-5 text-orange-500" />;
  }
}

export default function PortfolioView() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const expRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: expProgress } = useScroll({
    target: expRef,
    offset: ["start 80%", "end 60%"],
  });
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [consoleTab, setConsoleTab] = useState<"whoami" | "audit" | "startup">("whoami");
  const [focusIdx, setFocusIdx] = useState(0);
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [formSending, setFormSending] = useState(false);
  const [formSent, setFormSent] = useState(false);
  const [showTopBtn, setShowTopBtn] = useState(false);
  const [heroReady, setHeroReady] = useState(false);

  // Buttery smooth Lenis inertial scrolling
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      anchors: { offset: -92 },
    });
    (window as unknown as { __lenis?: Lenis }).__lenis = lenis;
    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);
    return () => {
      cancelAnimationFrame(rafId);
      delete (window as unknown as { __lenis?: Lenis }).__lenis;
      lenis.destroy();
    };
  }, []);

  // Morphing Hero focus ticker
  useEffect(() => {
    const timer = setInterval(() => {
      setFocusIdx((prev) => (prev + 1) % FOCUS_PHRASES.length);
    }, 2800);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const onScroll = () => setShowTopBtn(window.scrollY > 520);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress: pageProgress } = useScroll();
  const { scrollYProgress: heroProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  // 3D Scroll-linked parallax & spatial recede transforms
  const heroScale = useTransform(heroProgress, [0, 1], [1, 0.94]);
  const heroFade = useTransform(heroProgress, [0, 0.85, 1], [1, 1, 0.4]);
  const blobY = useTransform(heroProgress, [0, 1], [0, -28]);
  const blobRotate = useTransform(heroProgress, [0, 1], [6, 20]);
  const badgeY = useTransform(heroProgress, [0, 1], [0, -20]);

  // 3D Mouse-parallax layers in Hero
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 120, damping: 20 });
  const smoothY = useSpring(mouseY, { stiffness: 120, damping: 20 });
  const chipX = useTransform(smoothX, [-1, 1], [-14, 14]);
  const chipY = useTransform(smoothY, [-1, 1], [-10, 10]);
  const portraitX = useTransform(smoothX, [-1, 1], [6, -6]);

  const handleHeroMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    mouseX.set(nx);
    mouseY.set(ny);
  };

  const handleHeroMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormSending(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formState),
      });
      const data = (await res.json()) as { ok?: boolean; fallback?: boolean };
      if (data.fallback) {
        const subject = encodeURIComponent(
          `Portfolio Inquiry from ${formState.name || "Visitor"}`
        );
        const body = encodeURIComponent(
          `Name: ${formState.name}\nEmail: ${formState.email}\n\n${formState.message}`
        );
        window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
      } else {
        setFormState({ name: "", email: "", message: "" });
      }
      setFormSent(true);
      setTimeout(() => setFormSent(false), 5000);
    } catch {
      const subject = encodeURIComponent(
        `Portfolio Inquiry from ${formState.name || "Visitor"}`
      );
      const body = encodeURIComponent(
        `Name: ${formState.name}\nEmail: ${formState.email}\n\n${formState.message}`
      );
      window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    } finally {
      setFormSending(false);
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      // Clipboard fallback ignored
    }
  };

  return (
    <div className="relative min-h-screen bg-[#FAF7F2] text-[#0F172A] overflow-x-clip">
      <SpatialWorld3D />
      <IntroLoader onComplete={() => setHeroReady(true)} />
      <TactileEffects />
      <Navbar />

      {/* ================= HERO SECTION WITH 3D SCROLL RECEDE ================= */}
      <motion.section
        ref={heroRef}
        style={{ scale: heroScale, opacity: heroFade }}
        onMouseMove={handleHeroMouseMove}
        onMouseLeave={handleHeroMouseLeave}
        className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 pt-6 sm:pt-8 pb-0 overflow-hidden origin-top"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-4 items-center lg:items-end">
          {/* Left Copy (Staggered Post-Intro Entrance) */}
          <div className="lg:col-span-6 space-y-5 text-center lg:text-left pb-2 lg:pb-12">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={heroReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
              transition={{ duration: 0.45, delay: 0.12 }}
              className="flex justify-center lg:justify-start"
            >
              <span className="inline-flex items-center gap-2 rounded-full bg-[#FFF0E6] border border-orange-200/70 px-3.5 py-1.5 text-xs font-semibold text-orange-600">
                <span className="h-2 w-2 rounded-full bg-orange-500 animate-pulse" />
                Available for Full-Stack Roles (Pan India &amp; Remote)
              </span>
            </motion.div>

            <h1 className="font-display text-4xl sm:text-6xl lg:text-[66px] font-extrabold tracking-[-0.04em] leading-[1.02] text-[#0F172A]">
              <span className="block overflow-hidden">
                <motion.span
                  initial={{ y: "100%" }}
                  animate={heroReady ? { y: 0 } : { y: "100%" }}
                  transition={{ duration: 0.55, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
                  className="block"
                >
                  Hi, I&apos;m Dilshan{" "}
                  <AppleWaveIcon className="inline-block h-10 w-10 sm:h-12 sm:w-12 -mt-2 ml-0.5 drop-shadow-sm" />
                </motion.span>
              </span>
              <span className="block overflow-hidden">
                <motion.span
                  initial={{ y: "100%" }}
                  animate={heroReady ? { y: 0 } : { y: "100%" }}
                  transition={{ duration: 0.55, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
                  className="block"
                >
                  Developer &amp;{" "}
                  <span className="text-orange-500">Founder.</span>
                </motion.span>
              </span>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={heroReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
              transition={{ duration: 0.45, delay: 0.42 }}
              className="mx-auto lg:mx-0 max-w-lg text-sm sm:text-lg text-neutral-600 leading-relaxed"
            >
              I build modern web experiences, scalable full-stack products, and
              security-hardened digital solutions that help businesses grow.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={heroReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
              transition={{ duration: 0.45, delay: 0.52 }}
              className="flex flex-wrap items-center justify-center lg:justify-start gap-3.5 pt-1"
            >
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-full bg-[#0F172A] px-6 py-3 text-sm font-semibold text-white hover:bg-orange-500 transition-all shadow-md shadow-black/10 hover:scale-[1.02]"
              >
                View My Work
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="/cv/Mohmmad-Dilshan-CV.pdf"
                download
                className="inline-flex items-center gap-2 rounded-full border border-black/15 bg-white px-6 py-3 text-sm font-semibold text-[#0F172A] hover:border-orange-500 transition-colors shadow-sm"
              >
                <Download className="h-4 w-4 text-neutral-600" />
                Download CV
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={heroReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
              transition={{ duration: 0.45, delay: 0.62 }}
              className="flex flex-wrap items-center justify-center lg:justify-start gap-3 pt-2"
            >
              <div className="inline-flex items-center gap-2 rounded-xl border border-black/[0.08] bg-white/90 px-3.5 py-2 font-mono text-[11px] text-neutral-700 shadow-sm min-w-[260px]">
                <Terminal className="h-3.5 w-3.5 text-orange-500 shrink-0" />
                <span className="text-neutral-400">shipping:</span>
                <AnimatePresence mode="wait">
                  <motion.strong
                    key={FOCUS_PHRASES[focusIdx]}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.25 }}
                    className="text-[#0F172A]"
                  >
                    {FOCUS_PHRASES[focusIdx]}
                  </motion.strong>
                </AnimatePresence>
              </div>
            </motion.div>
          </div>

          {/* Right Real Photo Cutout + Subtle 3D WebGL + 3D Mouse Parallax */}
          <div className="lg:col-span-6 relative flex items-end justify-center min-h-[290px] sm:min-h-[420px] lg:min-h-[460px]">
            {/* Subtle 3D WebGL Orbital Rings & Particles Behind Cutout */}
            <HeroAmbient3D />

            {/* Organic Orange Blob Behind Shoulders/Torso (Continuously Orbiting) */}
            <motion.div
              style={{ y: blobY }}
              initial={{ scale: 0.72, opacity: 0 }}
              animate={{
                scale: heroReady ? 1 : 0.72,
                opacity: heroReady ? 0.95 : 0,
                rotate: [0, 360],
                borderRadius: [
                  "62% 38% 46% 54% / 55% 44% 56% 45%",
                  "45% 55% 60% 40% / 42% 58% 42% 58%",
                  "62% 38% 46% 54% / 55% 44% 56% 45%",
                ],
              }}
              transition={{
                scale: { duration: 0.65, delay: 0.25, ease: [0.22, 1, 0.36, 1] },
                opacity: { duration: 0.5, delay: 0.25 },
                rotate: { duration: 22, repeat: Infinity, ease: "linear" },
                borderRadius: { duration: 8, repeat: Infinity, ease: "easeInOut" },
              }}
              className="absolute bottom-3 h-56 w-56 sm:h-[320px] sm:w-[320px] lg:h-[360px] lg:w-[360px] bg-orange-500 shadow-2xl shadow-orange-500/20"
              aria-hidden="true"
            />

            {/* Clean Trimmed Cutout Resting Flush at Bottom */}
            <motion.div
              style={{ x: portraitX }}
              initial={{ opacity: 0, y: 40, scale: 0.95 }}
              animate={
                heroReady
                  ? { opacity: 1, y: 0, scale: 1 }
                  : { opacity: 0, y: 40, scale: 0.95 }
              }
              transition={{ duration: 0.65, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10 flex items-end justify-center"
            >
              <img
                src="/images/dilshan-cutout-v3.png"
                alt="Mohmmad Dilshan — Full-Stack Developer & Founder"
                className="h-[290px] sm:h-[420px] lg:h-[455px] w-auto object-contain select-none"
              />
            </motion.div>

            {/* 3D Floating Developer Glass Chip (Top-Left Edge, clear of MacBook/Face) */}
            <motion.div
              style={{ x: chipX, y: chipY }}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={heroReady ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.45, delay: 0.55 }}
              className="hidden sm:flex items-center gap-2 absolute left-0 lg:left-2 top-12 z-20 rounded-2xl border border-black/[0.08] bg-[#0F172A]/90 backdrop-blur-md px-3.5 py-2 text-white shadow-xl"
            >
              <Code2 className="h-3.5 w-3.5 text-orange-400" />
              <span className="font-mono text-[11px] font-semibold">
                Full-Stack Architect
              </span>
            </motion.div>

            {/* 3D Floating Founder Chip (Right Edge, clear of Blazer/Watch) */}
            <motion.div
              style={{ x: chipX, y: badgeY }}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={heroReady ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.45, delay: 0.65 }}
              className="hidden sm:flex items-center gap-2 absolute right-0 lg:-right-2 bottom-16 z-20 rounded-2xl border border-black/[0.08] bg-white/95 backdrop-blur-md px-3.5 py-2 shadow-xl"
            >
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              <span className="text-[11px] font-bold text-[#0F172A]">
                Founder @ CreatorBharat
              </span>
            </motion.div>

            {/* Rotating Circular Studio Stamp (Top-Right Corner) */}
            <motion.a
              href="#projects"
              style={{ x: chipX, y: badgeY }}
              initial={{ opacity: 0, scale: 0.75 }}
              animate={heroReady ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.75 }}
              transition={{ duration: 0.45, delay: 0.7 }}
              aria-label="Explore Projects"
              className="hidden sm:flex items-center justify-center absolute right-1 lg:right-0 top-3 z-20 h-24 w-24 group"
            >
              <motion.svg
                viewBox="0 0 100 100"
                animate={{ rotate: 360 }}
                transition={{ duration: 16, repeat: Infinity, ease: "linear" }}
                className="h-full w-full text-[#0F172A]/80 group-hover:text-orange-600 transition-colors"
              >
                <defs>
                  <path
                    id="stampCircle"
                    d="M 50, 50 m -36, 0 a 36,36 0 1,1 72,0 a 36,36 0 1,1 -72,0"
                  />
                </defs>
                <text className="font-mono text-[9.2px] font-bold uppercase tracking-[0.22em] fill-current">
                  <textPath href="#stampCircle" startOffset="0%">
                    BUILD • SHIP • SCALE • FOUNDER •
                  </textPath>
                </text>
              </motion.svg>
              <span className="absolute flex h-9 w-9 items-center justify-center rounded-full bg-orange-500 text-white shadow-lg shadow-orange-500/30 group-hover:scale-110 transition-transform">
                <Code2 className="h-4 w-4" />
              </span>
            </motion.a>
          </div>
        </div>
      </motion.section>

      {/* ================= TRUST / TECH STRIP ================= */}
      <div className="relative z-20 bg-white/80 backdrop-blur-xl border-y border-black/[0.06] py-5">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <span className="text-xs font-semibold text-neutral-500">
            Core stack &amp; platforms
          </span>
          <div className="flex flex-wrap items-center justify-center gap-5 sm:gap-9 text-xs sm:text-sm font-bold text-neutral-700">
            <span>React 19</span>
            <span>Next.js</span>
            <span>Node.js</span>
            <span>▲ Vercel</span>
            <span>GitHub</span>
            <span>Razorpay</span>
            <span>OpenAI</span>
          </div>
        </div>
      </div>

      {/* ================= MAIN SECTIONS (FLOATING OVER 3D SPATIAL WORLD) ================= */}
      <main className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-14 sm:py-24 space-y-20 sm:space-y-24">
        {/* ================= ABOUT ME (ATTACHED 3D CHARACTER + INTERACTIVE BENTO) ================= */}
        <motion.section
          id="about"
          initial={{ y: 18 }}
          whileInView={{ y: 0 }}
          viewport={{ once: true, amount: 0.05 }}
          transition={{ duration: 0.4 }}
          className="scroll-mt-24 pt-4"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            {/* Left/Center: About Me Card with 3D Character Inside Beside Text */}
            <div className="lg:col-span-8">
              <Tilt3DCard intensity={4} className="h-full">
                <div className="h-full rounded-3xl border border-white/70 bg-white/80 backdrop-blur-xl p-5 sm:p-8 shadow-[0_16px_45px_rgba(15,23,42,0.06)] grid grid-cols-1 sm:grid-cols-12 gap-5 sm:gap-6 items-center">
                  {/* Desktop 3D Character (Left Inside Card) */}
                  <div className="hidden sm:flex sm:col-span-4 items-center justify-center">
                    <motion.img
                      src="/images/dilshan-chibi.png"
                      alt="Mohmmad Dilshan 3D Character"
                      animate={{ y: [0, -6, 0] }}
                      transition={{
                        duration: 4,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                      className="h-64 w-auto object-contain drop-shadow-[0_14px_22px_rgba(15,23,42,0.16)] select-none"
                    />
                  </div>

                  {/* Text Content (Desktop unchanged; Mobile has full-width heading + summary/character row) */}
                  <div className="sm:col-span-8 flex flex-col justify-between space-y-4">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-block rounded-full bg-[#FFF0E6] px-3 py-1 text-xs font-semibold text-orange-600">
                          About Me
                        </span>
                        <span className="font-mono text-[11px] font-semibold text-neutral-400">
                          @Mohmmad-Dilshan
                        </span>
                      </div>

                      <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0F172A] leading-tight">
                        I&apos;m Mohmmad Dilshan — Building{" "}
                        <span className="text-orange-500">Digital Products.</span>
                      </h2>

                      <div className="flex items-center gap-3 sm:block">
                        <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed flex-1">
                          I am a Full-Stack Developer who builds and ships complete
                          products, from database and API design to production
                          deployment. Currently, I work as a Senior Developer at{" "}
                          <strong className="text-[#0F172A]">SnapTech Digital</strong>{" "}
                          and I&apos;m the founder of{" "}
                          <strong className="text-[#0F172A]">CreatorBharat</strong>, a
                          live creator-brand discovery platform. I specialize in React,
                          Next.js, Node.js/Express, security auditing, SEO/GEO/AEO, and
                          scalable system design.
                        </p>
                        <motion.img
                          src="/images/dilshan-chibi.png"
                          alt="Mohmmad Dilshan 3D Character"
                          animate={{ y: [0, -4, 0] }}
                          transition={{
                            duration: 3.8,
                            repeat: Infinity,
                            ease: "easeInOut",
                          }}
                          className="sm:hidden h-36 w-auto object-contain drop-shadow-[0_10px_16px_rgba(15,23,42,0.16)] shrink-0 select-none"
                        />
                      </div>
                    </div>

                    <div className="flex items-center gap-2 sm:gap-3 pt-1">
                      <a
                        href="#experience"
                        className="inline-flex items-center gap-1.5 rounded-full bg-[#0F172A] px-3.5 sm:px-5 py-2 sm:py-2.5 text-[11px] sm:text-xs font-semibold text-white hover:bg-orange-500 transition-colors whitespace-nowrap"
                      >
                        Explore Experience
                        <ArrowRight className="h-3.5 w-3.5" />
                      </a>
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFF8F3] border border-orange-200 px-3 sm:px-3.5 py-2 text-[11px] font-bold text-orange-600 whitespace-nowrap">
                        <Flame className="h-3.5 w-3.5 shrink-0" />
                        SEO / GEO / AEO
                      </span>
                    </div>
                  </div>
                </div>
              </Tilt3DCard>
            </div>

            {/* Right: Sleek Interactive Terminal */}
            <div className="lg:col-span-4 h-full">
              <Tilt3DCard intensity={5} className="h-full">
                <div className="h-full rounded-3xl bg-[#0F172A] p-5 sm:p-6 text-white shadow-xl flex flex-col justify-start gap-4">
                  <div className="flex items-center justify-between border-b border-white/10 pb-3">
                    <div className="flex items-center gap-1.5">
                      <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
                      <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                      <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                    </div>
                    <div className="flex gap-1">
                      {(
                        [
                          { id: "whoami", label: "bio" },
                          { id: "audit", label: "audit" },
                          { id: "startup", label: "win" },
                        ] as const
                      ).map((t) => (
                        <button
                          key={t.id}
                          type="button"
                          onClick={() => setConsoleTab(t.id)}
                          className={`rounded-lg px-2.5 py-1 font-mono text-[10px] cursor-pointer transition-colors ${
                            consoleTab === t.id
                              ? "bg-orange-500 text-white font-bold"
                              : "bg-white/5 text-slate-400 hover:text-white"
                          }`}
                        >
                          {t.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {consoleTab === "whoami" && (
                    <div className="font-mono text-xs space-y-2 text-slate-300">
                      <p className="text-orange-400">$ whoami --full</p>
                      <p>• Senior Dev @ SnapTech Digital</p>
                      <p>• Founder @ CreatorBharat</p>
                      <p>• Stack: React 19, Next.js, Node.js</p>
                    </div>
                  )}

                  {consoleTab === "audit" && (
                    <div className="font-mono text-xs space-y-2 text-slate-300">
                      <p className="text-emerald-400">$ security-audit --pass</p>
                      <p>• Unauth API routes fixed</p>
                      <p>• RBAC 4-tier architecture</p>
                      <p>• DB indexing &amp; pagination</p>
                    </div>
                  )}

                  {consoleTab === "startup" && (
                    <div className="font-mono text-xs space-y-2 text-slate-300">
                      <p className="text-orange-400">$ milestones --verified</p>
                      <p>• Vande Bharatam (Adani Group)</p>
                      <p>• iStart Rajasthan Shortlisted</p>
                      <p>• Pull Shark ×3 • YOLO • Quickdraw</p>
                    </div>
                  )}
                </div>
              </Tilt3DCard>
            </div>
          </div>
        </motion.section>

        {/* ================= MY SKILLS (MAC DOCK + FULL SKILL MATRIX) ================= */}
        <motion.section
          id="skills"
          initial={{ y: 18 }}
          whileInView={{ y: 0 }}
          viewport={{ once: true, amount: 0.05 }}
          transition={{ duration: 0.4 }}
          className="scroll-mt-24 space-y-6"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-4 space-y-2.5">
              <span className="inline-block rounded-full bg-[#FFF0E6] px-3 py-1 text-xs font-semibold text-orange-600">
                My Skills
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0F172A]">
                Technologies I Work With.
              </h2>
              <p className="text-sm text-neutral-600">
                Full-stack engineering across frontend, backend APIs, SQL/NoSQL
                databases, security auditing, and cloud deployment.
              </p>
            </div>

            <div className="lg:col-span-8">
              <TechDock skills={TOP_SKILLS} />
            </div>
          </div>

          {/* Always-Visible 3D Tilt Skill Matrix with Tactile Keycap Pills */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {SKILL_GROUPS.map((group, idx) => {
              const accents = [
                { dot: "bg-sky-500", bar: "from-sky-400 to-blue-500" },
                { dot: "bg-orange-500", bar: "from-orange-400 to-amber-500" },
                { dot: "bg-emerald-500", bar: "from-emerald-400 to-teal-500" },
                { dot: "bg-indigo-500", bar: "from-indigo-400 to-violet-500" },
              ][idx % 4];

              return (
                <Tilt3DCard key={group.category} intensity={7} className="h-full">
                  <div className="relative h-full overflow-hidden rounded-3xl border border-white/70 bg-white/80 backdrop-blur-xl p-5 shadow-[0_12px_32px_rgba(15,23,42,0.05)] hover:shadow-[0_20px_44px_rgba(15,23,42,0.09)] transition-shadow space-y-4">
                    <div
                      className={`absolute top-0 inset-x-0 h-1 bg-gradient-to-r ${accents.bar}`}
                    />
                    <div className="flex items-center justify-between pt-1">
                      <div className="flex items-center gap-2">
                        <span className={`h-2 w-2 rounded-full ${accents.dot}`} />
                        <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-[#0F172A]">
                          {group.category}
                        </h3>
                      </div>
                      <span className="font-mono text-[10px] font-bold text-neutral-300">
                        0{idx + 1}
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {group.items.map((item) => (
                        <span
                          key={item}
                          className="rounded-xl border border-black/[0.08] bg-white px-2.5 py-1.5 text-xs font-semibold text-neutral-800 shadow-[0_2px_0_rgba(15,23,42,0.08)] hover:-translate-y-0.5 hover:border-orange-400 hover:text-orange-600 hover:shadow-[0_4px_10px_rgba(249,115,22,0.15)] transition-all cursor-default"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                </Tilt3DCard>
              );
            })}
          </div>
        </motion.section>

        {/* ================= MY PROJECTS (STICKY INTERACTIVE SHOWCASE) ================= */}
        <motion.section
          id="projects"
          initial={{ y: 18 }}
          whileInView={{ y: 0 }}
          viewport={{ once: true, amount: 0.05 }}
          transition={{ duration: 0.4 }}
          className="scroll-mt-24 space-y-10"
        >
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2">
              <span className="inline-block rounded-full bg-[#FFF0E6] px-3 py-1 text-xs font-semibold text-orange-600">
                My Projects
              </span>
              <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-[#0F172A]">
                Featured <span className="text-orange-500">Projects.</span>
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-neutral-600 max-w-sm">
              Every build showcased in 3D Laptop &amp; Mobile view with architecture
              highlights, live links, and source code.
            </p>
          </div>

          <ProjectShowcase onSelectProject={setSelectedProject} />
        </motion.section>

        {/* ================= DARK "MY JOURNEY IN NUMBERS" BANNER + 3D GLOBE ================= */}
        <motion.section
          initial={{ y: 18 }}
          whileInView={{ y: 0 }}
          viewport={{ once: true, amount: 0.05 }}
          transition={{ duration: 0.4 }}
          className="relative overflow-hidden rounded-3xl bg-[#0F172A] px-6 sm:px-10 py-10 text-white shadow-xl"
        >
          <div className="pointer-events-none absolute -right-16 -bottom-16 h-64 w-64 rounded-full bg-orange-500/20 blur-3xl" />
          <div className="hidden lg:block pointer-events-none absolute -right-6 -bottom-10 opacity-80">
            <Globe3D />
          </div>

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-3">
              <h2 className="text-2xl sm:text-3xl font-extrabold leading-tight">
                My Journey
                <br />
                <span className="text-orange-400">in Numbers.</span>
              </h2>
            </div>

            <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-4 gap-6">
              <div className="space-y-1 border-l border-white/10 pl-4">
                <Rocket className="h-5 w-5 text-orange-400 mb-2" />
                <div className="text-2xl sm:text-3xl font-extrabold">
                  <CountUpNumber target={5} suffix="+" />
                </div>
                <div className="text-xs text-slate-400">
                  Live Products Shipped
                </div>
              </div>
              <div className="space-y-1 border-l border-white/10 pl-4">
                <Code2 className="h-5 w-5 text-orange-400 mb-2" />
                <div className="text-2xl sm:text-3xl font-extrabold">
                  <CountUpNumber target={18} suffix="+" />
                </div>
                <div className="text-xs text-slate-400">
                  Public GitHub Repos
                </div>
              </div>
              <div className="space-y-1 border-l border-white/10 pl-4">
                <Award className="h-5 w-5 text-orange-400 mb-2" />
                <div className="text-2xl sm:text-3xl font-extrabold">
                  Pull Shark ×3
                </div>
                <div className="text-xs text-slate-400">
                  YOLO &amp; Quickdraw Badges
                </div>
              </div>
              <div className="space-y-1 border-l border-white/10 pl-4">
                <Trophy className="h-5 w-5 text-orange-400 mb-2" />
                <div className="text-xl sm:text-2xl font-extrabold">
                  Vande Bharatam
                </div>
                <div className="text-xs text-slate-400">
                  Adani Group Selected
                </div>
              </div>
            </div>
          </div>
        </motion.section>

        {/* ================= ACHIEVEMENTS ================= */}
        <motion.section
          id="achievements"
          initial={{ y: 18 }}
          whileInView={{ y: 0 }}
          viewport={{ once: true, amount: 0.05 }}
          transition={{ duration: 0.4 }}
          className="scroll-mt-24 space-y-8"
        >
          <div>
            <span className="inline-block rounded-full bg-[#FFF0E6] px-3 py-1 text-xs font-semibold text-orange-600">
              Achievements &amp; Recognition
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-[#0F172A] mt-2">
              Milestones &amp;{" "}
              <span className="text-orange-500">Proof of Work.</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {ACHIEVEMENTS.map((ach) => (
              <Tilt3DCard
                key={ach.title}
                intensity={5}
                className="rounded-3xl border border-black/[0.06] bg-white p-6 shadow-sm hover:shadow-lg transition-shadow space-y-3"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="rounded-2xl bg-[#FFF0E6] p-3">
                      <AchievementIcon icon={ach.icon} />
                    </div>
                    <div>
                      <p className="text-[11px] font-mono uppercase tracking-wider text-neutral-400">
                        {ach.organization}
                      </p>
                      <h3 className="text-base sm:text-lg font-extrabold text-[#0F172A]">
                        {ach.title}
                      </h3>
                    </div>
                  </div>
                  <span className="rounded-full bg-[#FAF7F2] border border-black/[0.06] px-3 py-1 text-[11px] font-semibold text-orange-600 shrink-0">
                    {ach.badge}
                  </span>
                </div>
                <p className="text-sm text-neutral-600 leading-relaxed">
                  {ach.description}
                </p>
              </Tilt3DCard>
            ))}
          </div>
        </motion.section>

        {/* ================= SCROLL-DRIVEN 3D EXPERIENCE TIMELINE ================= */}
        <section id="experience" className="scroll-mt-24 space-y-10">
          <div>
            <span className="inline-block rounded-full bg-[#FFF0E6] px-3 py-1 text-xs font-semibold text-orange-600">
              Career Journey
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-[#0F172A] mt-2">
              Where I&apos;ve <span className="text-orange-500">Worked.</span>
            </h2>
          </div>

          <div ref={expRef} className="relative pl-6 sm:pl-10 space-y-6">
            {/* Background Track Line */}
            <div className="absolute left-2.5 sm:left-4 top-2 bottom-2 w-[2px] bg-black/[0.08] rounded-full" />
            {/* Scroll-Driven Animated Orange Progress Line */}
            <motion.div
              style={{ scaleY: expProgress }}
              className="absolute left-2.5 sm:left-4 top-2 bottom-2 w-[2px] origin-top bg-orange-500 rounded-full"
            />

            {EXPERIENCE.map((exp, idx) => (
              <div
                key={`${exp.company}-${exp.role}`}
                className="relative"
              >
                {/* Timeline Dot */}
                <span
                  className={`absolute -left-[21px] sm:-left-[31px] top-6 h-3.5 w-3.5 rounded-full border-2 ${
                    exp.current
                      ? "border-orange-500 bg-orange-500 shadow-[0_0_12px_rgba(249,115,22,0.7)]"
                      : "border-orange-400 bg-[#FAF7F2]"
                  }`}
                />

                <Tilt3DCard intensity={4}>
                  <div className="rounded-3xl border border-white/70 bg-white/80 backdrop-blur-xl p-5 sm:p-7 shadow-[0_12px_35px_rgba(15,23,42,0.05)] hover:border-orange-300/80 transition-colors space-y-4">
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2 border-b border-black/[0.05] pb-4">
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-mono text-[11px] font-bold text-orange-500">
                            0{idx + 1}
                          </span>
                          <h3 className="text-lg sm:text-xl font-extrabold text-[#0F172A]">
                            {exp.role}
                          </h3>
                          {exp.current && (
                            <span className="rounded-full bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 font-mono text-[10px] font-bold text-emerald-700">
                              CURRENT
                            </span>
                          )}
                        </div>
                        <div className="mt-1 flex flex-wrap items-center gap-2 text-sm font-semibold text-orange-600">
                          {exp.url ? (
                            <a
                              href={exp.url}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center gap-1 hover:underline"
                            >
                              {exp.company}
                              <ArrowUpRight className="h-3.5 w-3.5" />
                            </a>
                          ) : (
                            <span>{exp.company}</span>
                          )}
                          {exp.location && (
                            <span className="text-neutral-400 font-normal text-xs">
                              • {exp.location}
                            </span>
                          )}
                        </div>
                      </div>

                      <span className="rounded-full bg-[#FAF7F2] px-3 py-1 font-mono text-[11px] font-semibold text-neutral-600 w-fit shrink-0">
                        {exp.period}
                      </span>
                    </div>

                    <ul className="space-y-2 text-xs sm:text-sm text-neutral-600">
                      {exp.highlights.map((h) => (
                        <li key={h} className="flex items-start gap-2.5">
                          <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-orange-500 shrink-0" />
                          <span className="leading-relaxed">{h}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {exp.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-lg bg-[#FAF7F2] px-2.5 py-1 font-mono text-[11px] font-medium text-neutral-700"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </Tilt3DCard>
              </div>
            ))}
          </div>
        </section>

        {/* ================= SEPARATE EDUCATION SECTION (10th -> 12th -> BCA) ================= */}
        <section id="education" className="scroll-mt-24 space-y-6">
          <div>
            <span className="inline-block rounded-full bg-[#FFF0E6] px-3 py-1 text-xs font-semibold text-orange-600">
              Education
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-[#0F172A] mt-2">
              Academic <span className="text-orange-500">Foundation.</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {EDUCATION_LIST.map((edu, idx) => (
              <Tilt3DCard key={edu.level} intensity={5} className="h-full">
                <div
                  className={`h-full rounded-3xl border p-6 shadow-sm flex flex-col justify-between space-y-4 ${
                    idx === 0
                      ? "border-orange-200 bg-gradient-to-br from-white via-[#FFFBF7] to-[#FFF4EC]"
                      : "border-black/[0.06] bg-white"
                  }`}
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <div
                        className={`flex h-10 w-10 items-center justify-center rounded-2xl ${
                          idx === 0
                            ? "bg-orange-500 text-white"
                            : "bg-[#FFF0E6] text-orange-500"
                        }`}
                      >
                        <GraduationCap className="h-5 w-5" />
                      </div>
                      <span className="rounded-full bg-[#0F172A] px-3 py-1 font-mono text-[10px] font-bold text-white">
                        {edu.period}
                      </span>
                    </div>

                    <div>
                      <span className="font-mono text-[11px] uppercase tracking-wider text-orange-600 font-semibold">
                        {edu.level}
                      </span>
                      <h3 className="text-lg font-extrabold text-[#0F172A] mt-0.5">
                        {edu.degree}
                      </h3>
                      <p className="text-xs sm:text-sm text-neutral-600 mt-1">
                        {edu.institution}
                      </p>
                    </div>
                  </div>

                  {edu.highlight && (
                    <div className="pt-3 border-t border-black/[0.06] font-mono text-[11px] font-semibold text-orange-600">
                      • {edu.highlight}
                    </div>
                  )}
                </div>
              </Tilt3DCard>
            ))}
          </div>
        </section>

        {/* ================= WHAT I BUILD (3-PILLAR STRIP) ================= */}
        <motion.section
          initial={{ y: 18 }}
          whileInView={{ y: 0 }}
          viewport={{ once: true, amount: 0.05 }}
          transition={{ duration: 0.4 }}
          className="space-y-8"
        >
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <span className="inline-block rounded-full bg-[#FFF0E6] px-3 py-1 text-xs font-semibold text-orange-600">
                What I Deliver
              </span>
              <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-[#0F172A] mt-2">
                How I Help <span className="text-orange-500">Teams Ship.</span>
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <Tilt3DCard intensity={6} className="h-full">
              <div className="h-full rounded-3xl border border-black/[0.06] bg-white p-6 shadow-sm space-y-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#FFF0E6] text-orange-500">
                  <Layers className="h-5 w-5" />
                </div>
                <h3 className="text-lg font-extrabold text-[#0F172A]">
                  Zero-to-One SaaS &amp; MVPs
                </h3>
                <p className="text-sm text-neutral-600 leading-relaxed">
                  End-to-end architecture from PostgreSQL/MongoDB schema and REST
                  APIs to Razorpay billing and production deployment.
                </p>
              </div>
            </Tilt3DCard>

            <Tilt3DCard intensity={6} className="h-full">
              <div className="h-full rounded-3xl border border-black/[0.06] bg-white p-6 shadow-sm space-y-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600">
                  <ShieldCheck className="h-5 w-5" />
                </div>
                <h3 className="text-lg font-extrabold text-[#0F172A]">
                  Security &amp; Scale Audits
                </h3>
                <p className="text-sm text-neutral-600 leading-relaxed">
                  Hardening unauthenticated endpoints, secrets hygiene, RBAC
                  permissions, pagination, and database indexing.
                </p>
              </div>
            </Tilt3DCard>

            <Tilt3DCard intensity={6} className="h-full">
              <div className="h-full rounded-3xl border border-orange-200 bg-[#FFF8F3] p-6 shadow-sm space-y-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-orange-500 text-white">
                  <Search className="h-5 w-5" />
                </div>
                <h3 className="text-lg font-extrabold text-[#0F172A]">
                  SEO / GEO / AEO Growth
                </h3>
                <p className="text-sm text-neutral-600 leading-relaxed">
                  Engineering technical SEO, Generative Engine Optimization, and
                  Answer Engine visibility for search &amp; AI discovery.
                </p>
              </div>
            </Tilt3DCard>
          </div>
        </motion.section>

        {/* ================= GET IN TOUCH (FORM + INFO + 3D ROCKET CARD) ================= */}
        <motion.section
          id="contact"
          initial={{ y: 18 }}
          whileInView={{ y: 0 }}
          viewport={{ once: true, amount: 0.05 }}
          transition={{ duration: 0.4 }}
          className="scroll-mt-24"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Info + Rocket Card */}
            <div className="lg:col-span-5 space-y-6">
              <div className="space-y-3">
                <span className="inline-block rounded-full bg-[#FFF0E6] px-3 py-1 text-xs font-semibold text-orange-600">
                  Get In Touch
                </span>
                <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0F172A] leading-tight">
                  Let&apos;s Build Something Great{" "}
                  <span className="text-orange-500">Together.</span>
                </h2>
                <p className="text-sm text-neutral-600">
                  Have a role, startup, or product in mind? Send a message or
                  reach out directly.
                </p>
              </div>

              <div className="space-y-3.5">
                <button
                  onClick={handleCopyEmail}
                  className="flex items-center gap-3.5 text-left group cursor-pointer"
                >
                  <div className="rounded-xl bg-white border border-black/[0.06] p-3 text-[#0F172A] shadow-sm group-hover:border-orange-400">
                    <Mail className="h-4 w-4 text-orange-500" />
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-neutral-400">
                      Email (click to copy)
                    </div>
                    <div className="text-sm font-bold text-[#0F172A]">
                      {copiedEmail ? "Copied to clipboard!" : PROFILE.email}
                    </div>
                  </div>
                </button>

                <div className="flex items-center gap-3.5">
                  <div className="rounded-xl bg-white border border-black/[0.06] p-3 text-[#0F172A] shadow-sm">
                    <MapPin className="h-4 w-4 text-orange-500" />
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-neutral-400">
                      Location
                    </div>
                    <div className="text-sm font-bold text-[#0F172A]">
                      {PROFILE.location}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-3.5">
                  <div className="rounded-xl bg-white border border-black/[0.06] p-3 text-[#0F172A] shadow-sm">
                    <Clock className="h-4 w-4 text-orange-500" />
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-neutral-400">
                      Availability
                    </div>
                    <div className="text-sm font-bold text-[#0F172A]">
                      Pan India &amp; Remote Roles
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Interactive Form + Tilted 3D Rocket Card */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-12 gap-6 items-center">
              <form
                onSubmit={handleContactSubmit}
                className="sm:col-span-7 rounded-3xl border border-black/[0.06] bg-white p-6 shadow-sm space-y-4"
              >
                <div>
                  <label className="block text-xs font-semibold text-neutral-500 mb-1">
                    Your Name
                  </label>
                  <input
                    type="text"
                    required
                    value={formState.name}
                    onChange={(e) =>
                      setFormState({ ...formState, name: e.target.value })
                    }
                    placeholder="Alex Sharma"
                    className="w-full rounded-xl border border-black/10 bg-[#FAF7F2] px-3.5 py-2.5 text-sm text-[#0F172A] placeholder:text-neutral-400 focus:border-orange-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-neutral-500 mb-1">
                    Email Address
                  </label>
                  <input
                    type="email"
                    required
                    value={formState.email}
                    onChange={(e) =>
                      setFormState({ ...formState, email: e.target.value })
                    }
                    placeholder="alex@company.com"
                    className="w-full rounded-xl border border-black/10 bg-[#FAF7F2] px-3.5 py-2.5 text-sm text-[#0F172A] placeholder:text-neutral-400 focus:border-orange-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-neutral-500 mb-1">
                    Message
                  </label>
                  <textarea
                    rows={3}
                    required
                    value={formState.message}
                    onChange={(e) =>
                      setFormState({ ...formState, message: e.target.value })
                    }
                    placeholder="Tell me about the role or project..."
                    className="w-full rounded-xl border border-black/10 bg-[#FAF7F2] px-3.5 py-2.5 text-sm text-[#0F172A] placeholder:text-neutral-400 focus:border-orange-500 focus:outline-none resize-none"
                  />
                </div>
                <button
                  type="submit"
                  disabled={formSending}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#0F172A] px-5 py-3 text-xs font-semibold text-white hover:bg-orange-500 disabled:opacity-60 transition-colors cursor-pointer"
                >
                  <Send className="h-3.5 w-3.5" />
                  {formSending
                    ? "Sending..."
                    : formSent
                      ? "Message Sent! I'll reply soon."
                      : "Send Message"}
                </button>
              </form>

              <div className="sm:col-span-5 flex justify-center">
                <Tilt3DCard intensity={10} className="w-full max-w-[280px]">
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="relative block w-full h-60 rounded-3xl bg-[#0F172A] overflow-hidden shadow-2xl rotate-2 hover:rotate-0 transition-transform duration-300 group"
                  >
                    <img
                      src="/images/rocket-connect.jpg"
                      alt="Let's Connect"
                      className="absolute inset-0 h-full w-full object-cover opacity-90 group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="relative z-10 p-6 h-full flex flex-col justify-between bg-gradient-to-r from-[#0F172A]/85 via-[#0F172A]/30 to-transparent">
                      <p className="font-script text-3xl font-bold text-white leading-tight -rotate-3">
                        Let&apos;s
                        <br />
                        <span className="text-orange-400">Connect!</span>
                      </p>
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-white/90">
                        Start a conversation{" "}
                        <ArrowRight className="h-3.5 w-3.5" />
                      </span>
                    </div>
                  </a>
                </Tilt3DCard>
              </div>
            </div>
          </div>
        </motion.section>
      </main>

      {/* ================= LAYERED PEACH + CURVED ORANGE FOOTER ================= */}
      <footer className="relative mt-24 sm:mt-28 bg-[#FCECE3] pt-10 sm:pt-14 text-[#0F172A]">
        {/* Overlapping Vibrant Orange CTA Banner */}
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 -mt-20 sm:-mt-24 mb-8 sm:mb-12 relative z-10">
          <div className="rounded-2xl bg-orange-500 px-5 sm:px-10 py-5 sm:py-7 shadow-[0_20px_45px_rgba(249,115,22,0.28)] flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
            <div>
              <h3 className="font-display text-lg sm:text-2xl font-extrabold text-white">
                Ready to get started?
              </h3>
              <p className="text-xs sm:text-sm text-orange-100 mt-1">
                Open to Full-Stack roles (Pan India &amp; Remote) &amp; product builds.
              </p>
            </div>
            <a
              href="#contact"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl border border-white/70 bg-white/15 hover:bg-white hover:text-orange-600 px-5 py-2.5 text-xs sm:text-sm font-bold text-white transition-all shrink-0"
            >
              Contact Me
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>

        {/* Multi-Column Footer Content (Clean 2-Col Links on Mobile) */}
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 pb-8 sm:pb-12 grid grid-cols-2 lg:grid-cols-12 gap-x-6 gap-y-8 sm:gap-10">
          {/* Brand Column */}
          <div className="col-span-2 lg:col-span-4 space-y-3.5">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-full overflow-hidden border-2 border-orange-500/60 shrink-0 bg-white">
                <img
                  src="/images/dilshan-real.jpg"
                  alt="Mohmmad Dilshan"
                  className="h-full w-full object-cover object-top"
                />
              </div>
              <div>
                <div className="font-display text-base font-extrabold text-[#0F172A]">
                  Mohmmad Dilshan
                </div>
                <div className="text-xs text-neutral-600 font-medium">
                  Developer • Founder
                </div>
              </div>
            </div>
            <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed max-w-xs">
              Building complete full-stack products from database &amp; API
              architecture to security auditing and SEO/GEO/AEO.
            </p>
            <div className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-[#0F172A] shadow-sm border border-black/[0.05]">
              <MapPin className="h-3.5 w-3.5 text-orange-500 shrink-0" />
              <span>{PROFILE.location}</span>
            </div>
            <div className="flex items-center gap-2.5 pt-1">
              <a
                href={PROFILE.socials.github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#0F172A] shadow-sm hover:bg-orange-500 hover:text-white transition-colors"
              >
                <GithubIcon className="h-4 w-4" />
              </a>
              <a
                href={PROFILE.socials.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#0A66C2] shadow-sm hover:bg-orange-500 hover:text-white transition-colors"
              >
                <LinkedinIcon className="h-4 w-4" />
              </a>
              <a
                href={PROFILE.socials.website}
                target="_blank"
                rel="noreferrer"
                aria-label="Website"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-orange-500 shadow-sm hover:bg-orange-500 hover:text-white transition-colors"
              >
                <Globe className="h-4 w-4" />
              </a>
              <a
                href={`mailto:${PROFILE.email}`}
                aria-label="Email"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-emerald-600 shadow-sm hover:bg-orange-500 hover:text-white transition-colors"
              >
                <Mail className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Navigation Column (Left half on mobile) */}
          <div className="col-span-1 lg:col-span-2 space-y-2.5">
            <h4 className="font-display text-sm font-extrabold text-[#0F172A]">
              Explore
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm text-neutral-600">
              <li>
                <a href="#" className="hover:text-orange-600 transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-orange-600 transition-colors">
                  About Me
                </a>
              </li>
              <li>
                <a href="#skills" className="hover:text-orange-600 transition-colors">
                  Skills
                </a>
              </li>
              <li>
                <a href="#projects" className="hover:text-orange-600 transition-colors">
                  Projects
                </a>
              </li>
              <li>
                <a href="#achievements" className="hover:text-orange-600 transition-colors">
                  Achievements
                </a>
              </li>
            </ul>
          </div>

          {/* Featured Work Column (Right half on mobile) */}
          <div className="col-span-1 lg:col-span-3 space-y-2.5">
            <h4 className="font-display text-sm font-extrabold text-[#0F172A]">
              Featured Work
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm text-neutral-600">
              {PROJECTS.slice(0, 4).map((p) => (
                <li key={p.id}>
                  <button
                    onClick={() => setSelectedProject(p)}
                    className="hover:text-orange-600 transition-colors cursor-pointer text-left"
                  >
                    {p.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect Column */}
          <div className="col-span-2 lg:col-span-3 space-y-2.5 border-t border-black/[0.06] pt-5 lg:border-t-0 lg:pt-0">
            <h4 className="font-display text-sm font-extrabold text-[#0F172A]">
              Connect
            </h4>
            <ul className="space-y-1.5 text-xs sm:text-sm text-neutral-600">
              <li>
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="hover:text-orange-600 transition-colors break-all"
                >
                  {PROFILE.email}
                </a>
              </li>
              <li className="flex items-center gap-1.5 font-medium text-[#0F172A]">
                <MapPin className="h-3.5 w-3.5 text-orange-500 shrink-0" />
                <span>{PROFILE.location}</span>
              </li>
              <li className="font-semibold text-orange-600">
                Pan India &amp; Remote
              </li>
            </ul>
          </div>
        </div>

        {/* Curved Vibrant Orange Bottom Arc */}
        <div className="relative overflow-hidden pt-2">
          <svg
            viewBox="0 0 1440 70"
            preserveAspectRatio="none"
            className="block w-full h-8 sm:h-14 text-orange-500"
            aria-hidden="true"
          >
            <path
              fill="currentColor"
              d="M0,64 C360,0 1080,0 1440,64 L1440,70 L0,70 Z"
            />
          </svg>
          <div className="bg-orange-500 pb-4 pt-1 px-4 text-center text-[11px] sm:text-xs font-semibold text-white">
            © 2026 {PROFILE.name}. All rights reserved.
          </div>
        </div>
      </footer>

      {/* ================= BACK TO TOP WITH SCROLL PROGRESS RING ================= */}
      <AnimatePresence>
        {showTopBtn && (
          <motion.button
            initial={{ opacity: 0, scale: 0.85, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.85, y: 12 }}
            onClick={() => {
              const lenis = (window as unknown as { __lenis?: Lenis }).__lenis;
              if (lenis) {
                lenis.scrollTo(0, { duration: 1.1 });
              } else {
                window.scrollTo({ top: 0, behavior: "smooth" });
              }
            }}
            aria-label="Back to Top"
            className="fixed bottom-6 right-6 z-40 flex h-12 w-12 items-center justify-center rounded-full bg-[#0F172A] text-white shadow-xl hover:bg-orange-500 transition-colors cursor-pointer"
          >
            <svg
              className="absolute inset-0 h-full w-full -rotate-90"
              viewBox="0 0 48 48"
              aria-hidden="true"
            >
              <circle
                cx="24"
                cy="24"
                r="21"
                fill="none"
                stroke="rgba(255,255,255,0.15)"
                strokeWidth="2.5"
              />
              <motion.circle
                cx="24"
                cy="24"
                r="21"
                fill="none"
                stroke="#F97316"
                strokeWidth="2.5"
                strokeLinecap="round"
                style={{ pathLength: pageProgress }}
              />
            </svg>
            <ArrowUp className="relative z-10 h-4 w-4" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* ================= CASE STUDY MODAL ================= */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-xl rounded-3xl border border-black/10 bg-white p-6 sm:p-8 shadow-2xl space-y-5"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="rounded-full bg-[#FFF0E6] px-2.5 py-1 text-[11px] font-semibold text-orange-600">
                    {selectedProject.category}
                  </span>
                  <h3 className="text-2xl font-extrabold text-[#0F172A] mt-2">
                    {selectedProject.title}
                  </h3>
                  <p className="text-sm text-neutral-500 mt-0.5">
                    {selectedProject.tagline}
                  </p>
                </div>
                <button
                  onClick={() => setSelectedProject(null)}
                  className="rounded-full border border-black/10 p-2 text-neutral-500 hover:text-black cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <ProjectMockup id={selectedProject.id} />

              <p className="text-sm leading-relaxed text-neutral-600">
                {selectedProject.description}
              </p>

              <ul className="space-y-1.5 text-sm text-neutral-700 list-disc list-inside marker:text-orange-500">
                {selectedProject.highlights.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-3 pt-3 border-t border-black/[0.06]">
                {selectedProject.liveUrl && (
                  <a
                    href={selectedProject.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-[#0F172A] px-5 py-2.5 text-xs font-semibold text-white hover:bg-orange-500 transition-colors"
                  >
                    Visit Live Site
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
                {selectedProject.githubUrl && (
                  <a
                    href={selectedProject.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-black/15 px-5 py-2.5 text-xs font-semibold text-[#0F172A] hover:border-orange-500 transition-colors"
                  >
                    <GithubIcon className="h-3.5 w-3.5" />
                    View Code
                  </a>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
