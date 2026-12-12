"use client";

import Tilt3DCard from "./Tilt3DCard";

function LaptopScreen({ id }: { id: string }) {
  if (id === "creatorbharat") {
    return (
      <div className="h-full w-full bg-[#0F172A] text-white p-3 sm:p-4 flex flex-col justify-between">
        <div className="flex items-center justify-between border-b border-white/10 pb-2">
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-rose-400" />
            <span className="h-2 w-2 rounded-full bg-amber-400" />
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            <span className="ml-2 font-mono text-[9px] text-slate-400">
              creatorbharat.vercel.app
            </span>
          </div>
          <span className="rounded-full bg-orange-500 px-2 py-0.5 font-mono text-[8px] font-bold">
            LIVE SAAS
          </span>
        </div>

        <div className="space-y-2 my-auto py-2">
          <div className="text-xs sm:text-sm font-extrabold">
            Creator<span className="text-orange-400">Bharat</span> — Discovery
          </div>
          <div className="grid grid-cols-3 gap-2">
            <div className="rounded-lg bg-white/5 border border-white/10 p-2">
              <div className="text-[8px] font-mono text-slate-400">CB SCORE</div>
              <div className="text-xs font-bold text-orange-400">Active</div>
            </div>
            <div className="rounded-lg bg-white/5 border border-white/10 p-2">
              <div className="text-[8px] font-mono text-slate-400">COMMISSION</div>
              <div className="text-xs font-bold text-emerald-400">0% Fee</div>
            </div>
            <div className="rounded-lg bg-white/5 border border-white/10 p-2">
              <div className="text-[8px] font-mono text-slate-400">BILLING</div>
              <div className="text-xs font-bold">Razorpay</div>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between text-[9px] font-mono text-slate-400 border-t border-white/10 pt-1.5">
          <span>Tier-2 &amp; Tier-3 India</span>
          <span className="text-emerald-400">JWT Secured</span>
        </div>
      </div>
    );
  }

  if (id === "hipro-empanelment") {
    return (
      <div className="h-full w-full bg-[#111827] text-white p-3 sm:p-4 flex flex-col justify-between">
        <div className="flex items-center justify-between border-b border-white/10 pb-2">
          <span className="font-mono text-[9px] text-slate-400">
            empanelment.hindustanprojects.in
          </span>
          <span className="rounded-full bg-emerald-500/20 border border-emerald-400/30 px-2 py-0.5 font-mono text-[8px] text-emerald-300">
            13 ENTITIES
          </span>
        </div>

        <div className="grid grid-cols-2 gap-2 my-auto py-2">
          {["SuperAdmin", "HOD", "Manager", "Employee"].map((r, i) => (
            <div
              key={r}
              className="rounded-lg bg-white/5 border border-white/10 px-2.5 py-2 flex items-center justify-between"
            >
              <span className="font-mono text-[10px] font-semibold">{r}</span>
              <span
                className={`h-1.5 w-1.5 rounded-full ${
                  i === 0 ? "bg-orange-400" : "bg-emerald-400"
                }`}
              />
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between text-[9px] font-mono text-slate-400 border-t border-white/10 pt-1.5">
          <span>Dynamic Form Engine</span>
          <span className="text-orange-400">Security Hardened</span>
        </div>
      </div>
    );
  }

  if (id === "voice-ai-live") {
    const bars = [35, 78, 48, 94, 62, 88, 44, 96, 56, 80, 42, 70];
    return (
      <div className="h-full w-full bg-[#0F172A] text-white p-3 sm:p-4 flex flex-col justify-between">
        <div className="flex items-center justify-between border-b border-white/10 pb-2">
          <span className="font-mono text-[9px] text-orange-400">
            GPT-4o + ELEVENLABS
          </span>
          <span className="flex items-center gap-1 font-mono text-[8px] text-emerald-400">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-ping" />
            STREAMING
          </span>
        </div>

        <div className="flex items-center justify-center gap-1.5 h-20 my-auto">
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

        <div className="flex items-center justify-between text-[9px] font-mono text-slate-400 border-t border-white/10 pt-1.5">
          <span>Hindi &amp; English</span>
          <span className="text-orange-400">Lip-Sync Active</span>
        </div>
      </div>
    );
  }

  if (id === "certigen-ai-now") {
    return (
      <div className="h-full w-full bg-[#FAF7F2] text-[#0F172A] p-3 sm:p-4 flex flex-col justify-between">
        <div className="flex items-center justify-between border-b border-black/10 pb-2">
          <span className="font-mono text-[9px] font-bold text-neutral-500">
            CERTIGEN AI NOW
          </span>
          <span className="rounded-full bg-orange-500 px-2 py-0.5 font-mono text-[8px] font-bold text-white">
            BULK WIZARD
          </span>
        </div>

        <div className="rounded-xl border border-dashed border-orange-300 bg-white p-3 text-center my-auto shadow-sm">
          <div className="font-mono text-[9px] uppercase tracking-wider text-orange-600 font-bold">
            Certificate of Excellence
          </div>
          <div className="text-xs font-extrabold mt-0.5">
            Multi-Step Batch Generator
          </div>
          <div className="text-[9px] text-neutral-500 mt-0.5">
            Responsive Templates • Bulk Export
          </div>
        </div>

        <div className="flex gap-1.5 pt-1">
          <div className="h-1 flex-1 rounded-full bg-orange-500" />
          <div className="h-1 flex-1 rounded-full bg-orange-500" />
          <div className="h-1 flex-1 rounded-full bg-orange-500" />
        </div>
      </div>
    );
  }

  return (
    <div className="h-full w-full bg-[#0F172A] text-white p-3 sm:p-4 flex flex-col justify-between">
      <div className="flex items-center justify-between border-b border-white/10 pb-2">
        <span className="font-mono text-[9px] text-orange-400">
          RENTDEKHO // BHILWARA
        </span>
        <span className="rounded-full bg-white/10 px-2 py-0.5 font-mono text-[8px]">
          HYPERLOCAL
        </span>
      </div>

      <div className="space-y-1.5 my-auto py-2">
        <div className="rounded-lg bg-white/5 border border-white/10 px-2.5 py-2 flex justify-between text-[10px]">
          <span className="font-semibold">Bhilwara Rentals</span>
          <span className="text-orange-400 font-mono">Local Search</span>
        </div>
        <div className="rounded-lg bg-white/5 border border-white/10 px-2.5 py-2 flex justify-between text-[10px]">
          <span className="font-semibold">Direct Listings</span>
          <span className="text-emerald-400 font-mono">Marketplace</span>
        </div>
      </div>

      <div className="flex items-center justify-between text-[9px] font-mono text-slate-400 border-t border-white/10 pt-1.5">
        <span>Community Marketplace</span>
        <span className="text-orange-400">Fast Discovery</span>
      </div>
    </div>
  );
}

function MobileScreen({ id }: { id: string }) {
  const labels: Record<string, { title: string; tag: string; accent: string }> = {
    creatorbharat: { title: "CreatorBharat", tag: "CB Score", accent: "bg-orange-500" },
    "hipro-empanelment": { title: "HiPRO Portal", tag: "13 Entities", accent: "bg-emerald-500" },
    "voice-ai-live": { title: "Voice AI", tag: "HI / EN", accent: "bg-orange-500" },
    "certigen-ai-now": { title: "CertiGen", tag: "Bulk Mode", accent: "bg-orange-500" },
    rentdekho: { title: "RentDekho", tag: "Bhilwara", accent: "bg-orange-500" },
  };
  const info = labels[id] ?? { title: "App", tag: "Live", accent: "bg-orange-500" };

  return (
    <div className="h-full w-full bg-[#0F172A] text-white p-2 flex flex-col justify-between">
      <div className="mx-auto h-1.5 w-8 rounded-full bg-white/20 mt-0.5" />
      <div className="space-y-1.5 my-auto text-center">
        <div className={`mx-auto h-5 w-5 rounded-lg ${info.accent} flex items-center justify-center text-[9px] font-extrabold`}>
          {info.title[0]}
        </div>
        <div className="text-[9px] font-bold leading-tight">{info.title}</div>
        <div className="rounded-md bg-white/10 px-1.5 py-0.5 font-mono text-[7px] text-orange-300">
          {info.tag}
        </div>
      </div>
      <div className="mx-auto h-1 w-8 rounded-full bg-white/30 mb-0.5" />
    </div>
  );
}

export default function DeviceMockup3D({ id }: { id: string }) {
  return (
    <Tilt3DCard intensity={9} className="w-full">
      <div className="relative flex items-center justify-center py-4 px-2 sm:px-4">
        {/* Soft 3D Ambient Glow */}
        <div
          className="pointer-events-none absolute inset-4 rounded-3xl bg-gradient-to-br from-orange-500/15 via-transparent to-[#0F172A]/10 blur-xl"
          aria-hidden="true"
        />

        {/* 3D Laptop Frame */}
        <div className="relative z-10 w-full max-w-[390px]">
          <div className="rounded-t-2xl border-[6px] border-[#1E293B] bg-[#0F172A] shadow-[0_24px_50px_rgba(15,23,42,0.22)] overflow-hidden">
            {/* Webcam Dot */}
            <div className="flex justify-center py-1 bg-[#1E293B]">
              <span className="h-1 w-1 rounded-full bg-slate-500" />
            </div>
            {/* Laptop Viewport */}
            <div className="h-44 sm:h-52 w-full">
              <LaptopScreen id={id} />
            </div>
          </div>
          {/* Metallic Laptop Base Lip */}
          <div className="mx-auto h-2.5 w-[106%] -ml-[3%] rounded-b-xl bg-gradient-to-b from-slate-300 to-slate-400 shadow-md flex justify-center items-center">
            <span className="h-0.5 w-12 rounded-full bg-slate-500/50" />
          </div>
        </div>

        {/* Floating 3D Mobile Frame (Overlapping Bottom-Right in 3D Depth) */}
        <div
          style={{ transform: "translateZ(26px)" }}
          className="absolute right-1 sm:right-2 bottom-2 z-20 w-[86px] sm:w-[98px] h-[168px] sm:h-[188px] rounded-[20px] border-[4px] border-[#1E293B] bg-[#0F172A] shadow-[0_20px_38px_rgba(15,23,42,0.35)] overflow-hidden"
        >
          <MobileScreen id={id} />
        </div>
      </div>
    </Tilt3DCard>
  );
}
