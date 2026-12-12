"use client";

import { useState } from "react";
import { ArrowUpRight, ExternalLink, ShieldCheck, Volume2 } from "lucide-react";
import { PROJECTS, type Project } from "@/data/portfolio";
import { GithubIcon } from "./BrandIcons";

function InteractiveProjectDemo({ id }: { id: string }) {
  const [cbTier, setCbTier] = useState<"scoring" | "portfolio" | "security">(
    "scoring"
  );
  const [rbacRole, setRbacRole] = useState<
    "SuperAdmin" | "HOD" | "Manager" | "Employee"
  >("SuperAdmin");
  const [voiceLang, setVoiceLang] = useState<"hi" | "en">("hi");

  if (id === "creatorbharat") {
    const viewMap = {
      scoring: {
        badge: "CB SCORE",
        col1Label: "TARGET",
        col1Val: "Tier-2 & 3",
        col2Label: "COMMISSION",
        col2Val: "0% Fee",
        col3Label: "BILLING",
        col3Val: "Razorpay",
      },
      portfolio: {
        badge: "PORTFOLIOS",
        col1Label: "PAGES",
        col1Val: "Creator Bio",
        col2Label: "AUTH",
        col2Val: "JWT Secured",
        col3Label: "DISCOVERY",
        col3Val: "Brand Match",
      },
      security: {
        badge: "AUDITED",
        col1Label: "SECRETS",
        col1Val: "Protected",
        col2Label: "INPUTS",
        col2Val: "Validated",
        col3Label: "PROGRAM",
        col3Val: "iStart + Adani",
      },
    }[cbTier];

    return (
      <div className="rounded-2xl bg-[#0F172A] p-5 text-white space-y-4 shadow-inner">
        <div className="flex items-center justify-between">
          <span className="font-mono text-[11px] text-orange-400">
            CREATORBHARAT // ARCHITECTURE
          </span>
          <span className="rounded-full bg-orange-500 px-2.5 py-0.5 font-mono text-[10px] font-bold">
            {viewMap.badge}
          </span>
        </div>

        <div className="flex gap-1.5">
          {(
            [
              { id: "scoring", label: "CB Score" },
              { id: "portfolio", label: "Portfolios" },
              { id: "security", label: "Security" },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setCbTier(tab.id);
              }}
              className={`flex-1 rounded-xl py-2 font-mono text-[11px] font-semibold transition-all cursor-pointer ${
                cbTier === tab.id
                  ? "bg-orange-500 text-white"
                  : "bg-white/10 text-slate-300 hover:bg-white/15"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-3 gap-2">
          <div className="rounded-xl bg-white/5 border border-white/10 p-3">
            <div className="text-[10px] font-mono text-slate-400">
              {viewMap.col1Label}
            </div>
            <div className="text-xs sm:text-sm font-bold mt-0.5">
              {viewMap.col1Val}
            </div>
          </div>
          <div className="rounded-xl bg-white/5 border border-white/10 p-3">
            <div className="text-[10px] font-mono text-slate-400">
              {viewMap.col2Label}
            </div>
            <div className="text-xs sm:text-sm font-bold text-emerald-400 mt-0.5">
              {viewMap.col2Val}
            </div>
          </div>
          <div className="rounded-xl bg-white/5 border border-white/10 p-3">
            <div className="text-[10px] font-mono text-slate-400">
              {viewMap.col3Label}
            </div>
            <div className="text-xs sm:text-sm font-bold text-orange-400 mt-0.5">
              {viewMap.col3Val}
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (id === "hipro-empanelment") {
    const perms = {
      SuperAdmin: "Full System • 13 Entity Schemas • Audit Logs",
      HOD: "Department Approvals • Vendor Verification",
      Manager: "Task Allocation • Empanelment Review",
      Employee: "Form Submission • Status Tracking",
    }[rbacRole];

    return (
      <div className="rounded-2xl bg-[#111827] p-5 text-white space-y-4 shadow-inner">
        <div className="flex items-center justify-between">
          <span className="font-mono text-[11px] text-emerald-400">
            INTERACTIVE RBAC MATRIX
          </span>
          <ShieldCheck className="h-4 w-4 text-emerald-400" />
        </div>

        <div className="grid grid-cols-2 gap-2">
          {(["SuperAdmin", "HOD", "Manager", "Employee"] as const).map(
            (role) => (
              <button
                key={role}
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setRbacRole(role);
                }}
                className={`rounded-xl px-3 py-2 font-mono text-[11px] font-semibold text-left transition-all cursor-pointer ${
                  rbacRole === role
                    ? "bg-orange-500 text-white"
                    : "bg-white/5 border border-white/10 text-slate-300 hover:bg-white/10"
                }`}
              >
                {role}
              </button>
            )
          )}
        </div>

        <div className="rounded-xl bg-white/5 border border-white/10 p-3 font-mono text-[11px] text-slate-200">
          <span className="text-orange-400">scope:</span> {perms}
        </div>
      </div>
    );
  }

  // Voice AI Live interactive bilingual preview
  const bars = [35, 78, 48, 94, 62, 88, 44, 96, 56, 80, 42, 70, 86, 50];
  return (
    <div className="rounded-2xl bg-[#0F172A] p-5 text-white space-y-4 shadow-inner">
      <div className="flex items-center justify-between">
        <span className="font-mono text-[11px] text-orange-400 flex items-center gap-1.5">
          <Volume2 className="h-3.5 w-3.5" />
          GPT-4o + ELEVENLABS
        </span>
        <div className="flex gap-1">
          {(["hi", "en"] as const).map((lang) => (
            <button
              key={lang}
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setVoiceLang(lang);
              }}
              className={`rounded-lg px-2.5 py-1 font-mono text-[10px] font-bold uppercase cursor-pointer ${
                voiceLang === lang
                  ? "bg-orange-500 text-white"
                  : "bg-white/10 text-slate-300"
              }`}
            >
              {lang}
            </button>
          ))}
        </div>
      </div>

      <div className="flex items-center justify-center gap-1.5 h-16">
        {bars.map((h, i) => (
          <div
            key={i}
            style={{ height: `${h}%`, animationDelay: `${i * 75}ms` }}
            className={`w-1.5 rounded-full animate-eq ${
              i % 2 === 0 ? "bg-orange-500" : "bg-white/40"
            }`}
          />
        ))}
      </div>

      <div className="rounded-xl bg-white/5 border border-white/10 px-3 py-2 text-xs text-slate-200">
        {voiceLang === "hi"
          ? '"नमस्ते! रियल-टाइम हिंदी और इंग्लिश वॉइस असिस्टेंट तैयार है।"'
          : '"Hello! Streaming low-latency voice responses with lip-sync."'}
      </div>
    </div>
  );
}

export default function ProjectShowcase({
  onSelectProject,
}: {
  onSelectProject: (p: Project) => void;
}) {
  const flagship = PROJECTS.slice(0, 3);
  const secondary = PROJECTS.slice(3);

  return (
    <div className="space-y-8">
      {/* Sticky Scroll-Stacking Flagship Cards */}
      <div className="space-y-6">
        {flagship.map((project, idx) => (
          <article
            key={project.id}
            onClick={() => onSelectProject(project)}
            style={{ top: `${88 + idx * 18}px` }}
            className="lg:sticky rounded-3xl border border-black/[0.08] bg-white p-6 sm:p-8 shadow-[0_18px_50px_rgba(15,23,42,0.07)] hover:border-orange-400/50 transition-colors cursor-pointer"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
              {/* Left Details */}
              <div className="lg:col-span-7 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 rounded-full bg-[#FFF0E6] px-3 py-1 font-mono text-[11px] font-bold text-orange-600">
                    0{idx + 1} // {project.category}
                  </span>

                  <div
                    className="flex items-center gap-2"
                    onClick={(e) => e.stopPropagation()}
                  >
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`${project.title} GitHub`}
                        className="rounded-full border border-black/10 p-2 text-neutral-700 hover:bg-[#0F172A] hover:text-white transition-colors"
                      >
                        <GithubIcon className="h-4 w-4" />
                      </a>
                    )}
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`${project.title} Live`}
                        className="rounded-full bg-orange-500 p-2 text-white hover:bg-[#0F172A] transition-colors"
                      >
                        <ExternalLink className="h-4 w-4" />
                      </a>
                    )}
                  </div>
                </div>

                <div>
                  <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0F172A]">
                    {project.title}
                  </h3>
                  <p className="text-sm font-semibold text-orange-600 mt-0.5">
                    {project.tagline}
                  </p>
                </div>

                <p className="text-sm text-neutral-600 leading-relaxed">
                  {project.description}
                </p>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-black/[0.06]">
                  <div className="flex flex-wrap gap-1.5">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg bg-[#FAF7F2] px-2.5 py-1 font-mono text-[11px] font-medium text-neutral-700"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-[#0F172A]">
                    Full Case Study
                    <ArrowUpRight className="h-3.5 w-3.5 text-orange-500" />
                  </span>
                </div>
              </div>

              {/* Right Interactive Demo */}
              <div className="lg:col-span-5">
                <InteractiveProjectDemo id={project.id} />
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Additional Shipped Builds */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-2">
        {secondary.map((project, idx) => (
          <article
            key={project.id}
            onClick={() => onSelectProject(project)}
            className="group rounded-3xl border border-black/[0.07] bg-white p-6 shadow-sm hover:shadow-lg hover:-translate-y-0.5 transition-all cursor-pointer flex flex-col justify-between space-y-4"
          >
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[11px] font-bold text-orange-600">
                  0{idx + 4} // {project.category}
                </span>
                <ArrowUpRight className="h-4 w-4 text-neutral-400 group-hover:text-orange-500 transition-colors" />
              </div>
              <h3 className="font-display text-xl font-extrabold text-[#0F172A] group-hover:text-orange-500 transition-colors">
                {project.title}
              </h3>
              <p className="text-sm text-neutral-600">{project.description}</p>
            </div>
            <div className="flex flex-wrap gap-1.5 pt-2 border-t border-black/[0.05]">
              {project.stack.map((t) => (
                <span
                  key={t}
                  className="rounded-lg bg-[#FAF7F2] px-2.5 py-1 font-mono text-[11px] text-neutral-700"
                >
                  {t}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
