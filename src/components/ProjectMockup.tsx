"use client";

export default function ProjectMockup({ id }: { id: string }) {
  if (id === "creatorbharat") {
    return (
      <div className="relative h-44 w-full overflow-hidden rounded-2xl bg-[#0F172A] p-4 text-white flex flex-col justify-between">
        <div className="flex items-center justify-between">
          <span className="font-mono text-[10px] text-orange-400">
            creatorbharat.vercel.app
          </span>
          <span className="rounded-full bg-orange-500 px-2 py-0.5 font-mono text-[10px] font-bold text-white">
            LIVE SAAS
          </span>
        </div>
        <div>
          <div className="text-lg font-extrabold tracking-tight">
            Creator<span className="text-orange-400">Bharat</span>
          </div>
          <div className="text-[11px] text-slate-400 mt-0.5">
            CB Score • Portfolio Pages • Razorpay Billing
          </div>
        </div>
        <div className="flex items-center justify-between pt-2 border-t border-white/10">
          <span className="rounded-full bg-white/10 px-2.5 py-0.5 text-[10px] font-medium">
            Web App
          </span>
          <span className="font-mono text-[10px] text-emerald-400">
            0% Commission
          </span>
        </div>
      </div>
    );
  }

  if (id === "hipro-empanelment") {
    return (
      <div className="relative h-44 w-full overflow-hidden rounded-2xl bg-[#111827] p-4 text-white flex flex-col justify-between">
        <div className="flex items-center justify-between">
          <span className="font-mono text-[10px] text-slate-400">
            HiPRO ENTERPRISE
          </span>
          <span className="rounded-full bg-emerald-500/20 border border-emerald-400/30 px-2 py-0.5 font-mono text-[10px] text-emerald-300">
            13 ENTITIES
          </span>
        </div>
        <div className="grid grid-cols-2 gap-1.5 my-1">
          {["SuperAdmin", "HOD", "Manager", "Employee"].map((r) => (
            <div
              key={r}
              className="rounded-lg bg-white/5 border border-white/10 px-2.5 py-1.5 text-[10px] font-mono text-slate-200"
            >
              {r}
            </div>
          ))}
        </div>
        <div className="flex items-center justify-between pt-2 border-t border-white/10">
          <span className="rounded-full bg-white/10 px-2.5 py-0.5 text-[10px] font-medium">
            Enterprise Portal
          </span>
          <span className="font-mono text-[10px] text-orange-400">
            Security Audited
          </span>
        </div>
      </div>
    );
  }

  if (id === "voice-ai-live") {
    const bars = [35, 75, 45, 92, 58, 86, 40, 95, 52, 78, 42, 68];
    return (
      <div className="relative h-44 w-full overflow-hidden rounded-2xl bg-[#0F172A] p-4 text-white flex flex-col justify-between">
        <div className="flex items-center justify-between">
          <span className="font-mono text-[10px] text-orange-400">
            GPT-4o + ELEVENLABS
          </span>
          <span className="flex items-center gap-1 text-[10px] font-mono text-emerald-400">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-ping" />
            LIVE
          </span>
        </div>
        <div className="flex items-center justify-center gap-1.5 h-16">
          {bars.map((h, i) => (
            <div
              key={i}
              style={{ height: `${h}%`, animationDelay: `${i * 80}ms` }}
              className={`w-1.5 rounded-full animate-eq ${
                i % 2 === 0 ? "bg-orange-500" : "bg-white/40"
              }`}
            />
          ))}
        </div>
        <div className="flex items-center justify-between pt-2 border-t border-white/10">
          <span className="rounded-full bg-white/10 px-2.5 py-0.5 text-[10px] font-medium">
            AI Voice
          </span>
          <span className="font-mono text-[10px] text-slate-300">
            Hindi &amp; English
          </span>
        </div>
      </div>
    );
  }

  if (id === "certigen-ai-now") {
    return (
      <div className="relative h-44 w-full overflow-hidden rounded-2xl bg-white border border-black/[0.08] p-4 flex flex-col justify-between">
        <div className="flex items-center justify-between font-mono text-[10px] text-neutral-400">
          <span>CERTIGEN AI NOW</span>
          <span className="text-orange-500 font-bold">BULK WIZARD</span>
        </div>
        <div className="rounded-xl border border-dashed border-orange-300 bg-orange-50/60 p-3 text-center">
          <div className="text-xs font-bold text-[#0F172A]">
            Batch Certificate Engine
          </div>
          <div className="text-[10px] text-neutral-500 mt-0.5">
            Multi-step Wizard • Responsive Templates
          </div>
        </div>
        <div className="flex items-center justify-between">
          <span className="rounded-full bg-[#FAF7F2] px-2.5 py-0.5 text-[10px] font-semibold text-[#0F172A]">
            Web App
          </span>
          <span className="font-mono text-[10px] text-neutral-500">
            Bulk Export
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className="relative h-44 w-full overflow-hidden rounded-2xl bg-[#0F172A] p-4 text-white flex flex-col justify-between">
      <div className="flex items-center justify-between font-mono text-[10px] text-orange-400">
        <span>RENTDEKHO</span>
        <span>BHILWARA</span>
      </div>
      <div className="space-y-1.5">
        <div className="rounded-lg bg-white/10 px-3 py-1.5 text-[11px] flex justify-between">
          <span>Shastri Nagar • 2BHK</span>
          <span className="text-orange-400">Verified</span>
        </div>
        <div className="rounded-lg bg-white/10 px-3 py-1.5 text-[11px] flex justify-between">
          <span>Subhash Nagar • Studio</span>
          <span className="text-emerald-400">Direct</span>
        </div>
      </div>
      <div className="flex items-center justify-between pt-2 border-t border-white/10">
        <span className="rounded-full bg-white/10 px-2.5 py-0.5 text-[10px] font-medium">
          Marketplace
        </span>
        <span className="font-mono text-[10px] text-slate-300">Hyperlocal</span>
      </div>
    </div>
  );
}
