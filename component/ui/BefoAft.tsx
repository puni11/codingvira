"use client";

import { useState, type PointerEvent } from "react";
import { Gauge, IndianRupee, Rocket, ShieldCheck } from "lucide-react";

const BRAND = "yourcloud"; // replace with your company name

// Sample figures: replace with real client results before publishing
const areas = [
  { name: "Cost", Icon: IndianRupee, label: "Monthly cloud bill", before: "₹8.4L", after: "₹5.2L", change: "38% lower", tone: "from-emerald-300 via-emerald-200 to-emerald-100", work: ["Resized idle servers", "Moved to savings plans", "Set budget alerts"] },
  { name: "Releases", Icon: Rocket, label: "Time to deploy", before: "2 days", after: "15 min", change: "No manual steps", tone: "from-indigo-300 via-indigo-200 to-indigo-100", work: ["Built CI/CD pipelines", "Wrote infrastructure as code", "Added one-click rollback"] },
  { name: "Reliability", Icon: Gauge, label: "Uptime", before: "98.2%", after: "99.95%", change: "About 13 hrs less downtime a month", tone: "from-amber-300 via-yellow-200 to-yellow-100", work: ["Added auto scaling", "Spread across zones", "Tested backup recovery"] },
  { name: "Security", Icon: ShieldCheck, label: "Open critical risks", before: "23", after: "2", change: "21 closed", tone: "from-rose-300 via-rose-200 to-rose-100", work: ["Locked down access", "Encrypted stored data", "Turned on monitoring"] },
];

function After() {
  return (
    <div className="space-y-6 bg-[#fdfdf9] p-4 pb-40 text-neutral-900 sm:p-8 sm:pb-44">
      <div className="flex items-center justify-between">
        <b className="text-lg">✦ {BRAND}</b>
        <span className="rounded-full bg-neutral-900 px-4 py-2 text-xs text-white">Book a free cloud audit</span>
      </div>

      <h2 className="max-w-md text-3xl font-semibold tracking-tight sm:text-4xl">Your cloud, after you hire us</h2>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {areas.map(({ name, Icon, label, before, after, change, tone, work }) => (
          <div key={name} className={`rounded-2xl bg-gradient-to-br p-4 shadow ${tone}`}>
            <p className="flex items-center justify-between text-sm font-semibold">
              {name} <Icon size={16} />
            </p>
            <p className="mt-6 text-xs text-neutral-700">{label}</p>
            <p className="text-3xl font-semibold tracking-tight">{after}</p>
            <p className="text-xs text-neutral-700">was <s>{before}</s></p>
            <p className="mt-3 inline-block rounded-full bg-white px-3 py-1 text-[11px] font-medium">{change}</p>
            <ul className="mt-4 space-y-1.5 border-t border-black/10 pt-3 text-xs">
              {work.map((item) => (
                <li key={item}>✓ {item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <p className="text-[11px] text-neutral-500">Example figures for illustration.</p>
    </div>
  );
}

// Before: the client's cloud without expert help
function Before() {
  return (
    <div className="flex h-full flex-col gap-3 overflow-hidden bg-slate-200 p-3 text-slate-700" style={{ fontFamily: "Arial, sans-serif" }}>
      <p className="bg-slate-800 p-3 text-xs font-bold text-white">Cloud Console (root user)</p>
      <p className="border border-red-500 bg-red-100 p-2 text-xs font-bold text-red-700">⚠ Bill exceeded again. Server CPU at 100%. Last backup: unknown.</p>
      <h2 className="text-xl font-bold">Your cloud, before you hire us</h2>

      <table className="w-full border border-slate-400 bg-white text-left text-xs">
        <thead className="bg-slate-300">
          <tr>
            {["Problem", "Current", "Status"].map((h) => (
              <th key={h} className="border border-slate-400 p-2">{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {areas.map(({ name, label, before }) => (
            <tr key={name}>
              <td className="border border-slate-400 p-2">{label}</td>
              <td className="border border-slate-400 p-2 font-bold">{before}</td>
              <td className="border border-slate-400 p-2 text-red-700">Needs attention</td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="space-y-1 border border-slate-400 bg-black p-3 font-mono text-[11px] text-green-400">
        <p>$ ssh admin@prod-server-final-v2</p>
        <p>$ git pull &amp;&amp; restart (fingers crossed)</p>
        <p className="text-red-400">ERROR: disk full. Deploy failed.</p>
      </div>
    </div>
  );
}

export default function CloudBeforeAfter() {
  const [showBefore, setShowBefore] = useState(false);
  const [pos, setPos] = useState<{ x: number; y: number } | null>(null);

  const follow = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    const box = e.currentTarget.getBoundingClientRect();
    setPos({ x: e.clientX - box.left, y: e.clientY - box.top });
  };

  return (
    <section className="bg-[#f3f4f6] px-4 py-12 md:px-12 lg:py-20">
      <div className="mx-auto max-w-[1100px] overflow-hidden rounded-2xl bg-neutral-900 shadow-2xl">
        <div className="flex items-center gap-2 px-4 py-3">
          <span className="h-3 w-3 rounded-full bg-red-500" />
          <span className="h-3 w-3 rounded-full bg-yellow-400" />
          <span className="h-3 w-3 rounded-full bg-green-500" />
          <span className="mx-auto text-xs text-neutral-400">
            {showBefore ? "Before hiring us" : "After hiring us"}
          </span>
        </div>

        <div
          className="relative grid cursor-pointer"
          onClick={() => setShowBefore((v) => !v)}
          onPointerMove={follow}
          onPointerLeave={() => setPos(null)}
        >
          <div aria-hidden={showBefore} className={`min-w-0 transition-opacity duration-500 [grid-area:1/1] ${showBefore ? "pointer-events-none opacity-0" : "opacity-100"}`}>
            <After />
          </div>
          <div aria-hidden={!showBefore} className={`relative min-w-0 transition-opacity duration-500 [grid-area:1/1] ${showBefore ? "opacity-100" : "pointer-events-none opacity-0"}`}>
            <div className="absolute inset-0">
              <Before />
            </div>
          </div>

          <button
            type="button"
            style={pos ? { left: pos.x, top: pos.y } : undefined}
            className="absolute bottom-4 left-1/2 flex h-24 w-24 -translate-x-1/2 flex-col items-center justify-center rounded-full bg-white/30 text-xs text-black shadow-2xl backdrop-blur-sm sm:h-32 sm:w-32 sm:text-sm [@media(hover:hover)]:bottom-auto [@media(hover:hover)]:top-1/2 [@media(hover:hover)]:-translate-y-1/2"
          >
            Click to see
            <b className="text-lg sm:text-xl">{showBefore ? "After" : "Before"}</b>
          </button>
        </div>
      </div>
    </section>
  );
}