
"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import {
  ShieldCheck,
  Globe,
  Database,
  MessageSquare,
  Link2,
  FolderClosed,
  Plus,
  ArrowRight,
  Lock,
  Server,
  ChevronDown,
} from "lucide-react";
import { Inter_Tight } from "next/font/google";

const sans = Inter_Tight({
  subsets: ["latin"],
  display: "swap",
});

/* ------------------------------------------------------------------ */
/* TYPES                                                               */
/* ------------------------------------------------------------------ */

type ProcessId =
  | "development"
  | "infrastructure"
  | "security"
  | "growth";

type ProcessItem = {
  id: ProcessId;
  theme: "light" | "dark";
  title: [string, string];
  description: string;
};

type EarsProps = {
  side: "left" | "right";
};

type PanelProps = {
  item: ProcessItem;
  isLast: boolean;
  width: number;
};

/* ------------------------------------------------------------------ */
/* CONTENT                                                             */
/* ------------------------------------------------------------------ */

const PROCESSES: ProcessItem[] = [
  {
    id: "development",
    theme: "light",
    title: ["Scalable", "Web Development"],
    description:
      "Full-cycle development using modern runtimes and robust databases. Built for speed, security, and scale.",
  },
  {
    id: "infrastructure",
    theme: "dark",
    title: ["Managed Cloud", "Infrastructure"],
    description:
      "Forget server maintenance. We handle hosting, backups, and scaling so your site stays reliable.",
  },
  {
    id: "security",
    theme: "light",
    title: ["24/7 Security", "& Support"],
    description:
      "Round-the-clock monitoring and a team on call, so issues are fixed before your users notice them.",
  },
  {
    id: "growth",
    theme: "dark",
    title: ["Optimise & Grow", "Every Month"],
    description:
      "We track performance, ship improvements and scale your product as your traffic and goals grow.",
  },
];

const INTRO = {
  badge: "Our Process",
  heading: ["From code to", "cloud, we handle it all."],
  description:
    "We don't just build high-performance web applications; we manage the entire infrastructure that powers them. One partner for your entire digital lifecycle.",
};

const ACCENT = "#3b5bff";

/* ------------------------------------------------------------------ */
/* MOCKUPS                                                              */
/* ------------------------------------------------------------------ */

/* 01 — Development: timeline card */

function DevelopmentMockup() {
  return (
    <div className="relative mx-auto w-full max-w-[460px]">
      <div className="absolute inset-x-0 top-[12%] bottom-[-4%] rounded-3xl bg-[#f6f7f6]" />

      <div className="relative mx-auto w-[min(300px,72vw)] rounded-[28px] border-[5px] border-[#e9ebee] bg-white p-5 shadow-sm">
        <div className="flex items-center justify-between">
          <span className="text-[13px] font-medium text-neutral-900">
            Build Timeline
          </span>

          <span className="rounded-full bg-neutral-100 px-2 py-1 text-[9px] text-neutral-700">
            On track
          </span>
        </div>

        <p className="mt-6 text-[10px] text-neutral-400">
          Ship Product
        </p>

        <p className="text-[24px] font-medium leading-tight tracking-[-0.03em] text-neutral-900">
          In Weeks
        </p>

        <svg viewBox="0 0 260 150" className="mt-2 w-full">
          <defs>
            <linearGradient
              id="devLine"
              x1="0"
              y1="1"
              x2="1"
              y2="0"
            >
              <stop offset="0" stopColor={ACCENT} stopOpacity="0.1" />
              <stop offset="1" stopColor={ACCENT} />
            </linearGradient>
          </defs>

          <path
            d="M6 140 C 70 138 120 120 160 90 S 225 40 244 18"
            fill="none"
            stroke="url(#devLine)"
            strokeWidth="3"
            strokeLinecap="round"
          />

          {[
            { x: 52, y: 136, l: "Plan", dx: -4, dy: -12 },
            { x: 118, y: 118, l: "Design", dx: -10, dy: -14 },
            { x: 178, y: 80, l: "Build", dx: -8, dy: -14 },
          ].map((p) => (
            <g key={p.l}>
              <circle
                cx={p.x}
                cy={p.y}
                r="4"
                fill={ACCENT}
              />

              <text
                x={p.x + p.dx}
                y={p.y + p.dy}
                fontSize="9"
                fill="#8a8f98"
              >
                {p.l}
              </text>
            </g>
          ))}

          <circle
            cx="244"
            cy="18"
            r="13"
            fill={ACCENT}
            fillOpacity="0.18"
          />

          <circle cx="244" cy="18" r="6" fill={ACCENT} />

          <text x="204" y="14" fontSize="9" fill="#8a8f98">
            Launch
          </text>
        </svg>

        <div className="mt-3 flex items-end justify-between">
          <p className="max-w-[140px] text-[10px] leading-snug text-neutral-400">
            Let&apos;s build your next product and launch it in weeks.
          </p>

          <span
            className="flex h-9 w-9 items-center justify-center rounded-full text-white"
            style={{ background: ACCENT }}
          >
            <ArrowRight size={15} />
          </span>
        </div>
      </div>
    </div>
  );
}

/* 02 — Infrastructure */

function InfrastructureMockup() {
  const avatars = [
    { t: "AK", c: "#3b4fe0" },
    { t: "RS", c: "#6d4bd8" },
    { t: "M", c: "#f5c518", dark: true },
    { t: "+6", c: "#2b2f36" },
  ];

  return (
    <div className="relative mx-auto w-full max-w-[580px] rounded-[26px] bg-gradient-to-b from-[#365277] to-[#5f7fb0] px-5 py-8 sm:px-10 sm:py-12">
      <div className="relative">
        <div className="absolute inset-x-6 -bottom-2 h-6 rounded-b-2xl bg-white/40" />
        <div className="absolute inset-x-3 -bottom-1 h-6 rounded-b-2xl bg-white/70" />

        <div className="relative rounded-2xl bg-white p-5 text-neutral-900">
          <div className="flex items-start justify-between">
            <span className="text-[17px] font-medium tracking-[-0.02em]">
              Cloud Cluster
            </span>

            <span className="text-[10px] text-neutral-400">
              Region: Mumbai
            </span>
          </div>

          <p className="mt-3 max-w-[330px] text-[11px] leading-relaxed text-neutral-700">
            Hosting, automatic backups and scaling rules managed for your
            application, with zero downtime deploys.
          </p>

          <div className="mt-8 flex items-center justify-between">
            <div className="flex -space-x-2">
              {avatars.map((a) => (
                <span
                  key={a.t}
                  className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-white text-[10px] font-semibold"
                  style={{
                    background: a.c,
                    color: a.dark ? "#111" : "#fff",
                  }}
                >
                  {a.t}
                </span>
              ))}
            </div>

            <span className="rounded-full bg-emerald-100 px-3 py-1 text-[10px] font-medium text-emerald-700">
              Healthy
            </span>
          </div>

          <div className="mt-4 flex items-center gap-2 border-t border-neutral-100 pt-4">
            {[
              { i: <Server size={11} />, n: "3", l: "Nodes" },
              { i: <Link2 size={11} />, n: "4", l: "Domains" },
              { i: <FolderClosed size={11} />, n: "12", l: "Backups" },
            ].map((c) => (
              <span
                key={c.l}
                className="flex items-center gap-1.5 rounded-full bg-neutral-100 px-3 py-1.5 text-[10px] text-neutral-600"
              >
                {c.i}
                <b className="font-semibold">{c.n}</b> {c.l}
              </span>
            ))}

            <span className="ml-auto flex h-9 w-9 items-center justify-center rounded-full bg-black text-white">
              <Plus size={15} />
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

/* 03 — Security & Support */

function SecurityMockup() {
  const rows = [
    { l: "SSL certificate", v: "Valid", w: "100%" },
    { l: "Firewall rules", v: "Active", w: "92%" },
    { l: "Backups verified", v: "Today", w: "84%" },
  ];

  return (
    <div className="relative mx-auto w-full max-w-[600px] overflow-hidden rounded-t-xl border border-neutral-200 bg-[#f5f5f5]">
      <div className="flex items-center gap-2 border-b border-neutral-200 bg-white px-3 py-2">
        <span className="h-2 w-2 rounded-full bg-red-400" />
        <span className="h-2 w-2 rounded-full bg-amber-400" />
        <span className="h-2 w-2 rounded-full bg-green-400" />

        <span className="mx-auto flex w-3/5 items-center justify-center gap-1 rounded-md bg-neutral-100 py-0.5 text-[8px] text-neutral-500">
          <Lock size={8} />
          https://status.yourcompany.com
        </span>
      </div>

      <div className="grid gap-4 p-4 sm:grid-cols-[1.1fr_1fr] sm:p-6">
        <div className="rounded-2xl bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-[12px] font-medium text-neutral-900">
              Security Overview
            </span>

            <ShieldCheck size={18} style={{ color: ACCENT }} />
          </div>

          <p
            className="mt-5 text-[52px] font-medium leading-none tracking-[-0.06em]"
            style={{ color: ACCENT }}
          >
            99.99%
          </p>

          <p className="mt-1 text-[11px] text-neutral-500">
            Server uptime
          </p>

          <div className="mt-5 space-y-3">
            {rows.map((r) => (
              <div key={r.l}>
                <div className="mb-1 flex justify-between text-[9px] text-neutral-500">
                  <span>{r.l}</span>
                  <span>{r.v}</span>
                </div>

                <div className="h-1.5 rounded-full bg-neutral-100">
                  <div
                    className="h-full rounded-full"
                    style={{
                      width: r.w,
                      background: ACCENT,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 content-start gap-3 sm:grid-cols-1">
          {[
            {
              i: <Globe size={16} />,
              t: "24/7 Monitoring",
              s: "Alerts in under 1 min",
            },
            {
              i: <Database size={16} />,
              t: "Secure Backups",
              s: "Every 6 hours",
            },
            {
              i: <MessageSquare size={16} />,
              t: "Priority Support",
              s: "Avg. reply 8 min",
            },
          ].map((c) => (
            <div
              key={c.t}
              className="rounded-xl bg-white p-4 shadow-sm"
            >
              <span style={{ color: ACCENT }}>{c.i}</span>

              <p className="mt-2 text-[12px] font-medium text-neutral-900">
                {c.t}
              </p>

              <p className="text-[10px] text-neutral-400">
                {c.s}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* 04 — Optimise & Grow */

function GrowthMockup() {
  const pills = [
    { x: "62%", y: "8%", c: "#5b3df0", t: "134M" },
    { x: "50%", y: "27%", c: "#7a62f3", t: "134M" },
    { x: "32%", y: "48%", c: "#8f7ef5", t: "134M" },
    { x: "10%", y: "68%", c: "#b3a8f8", t: "134M" },
  ];

  return (
    <div className="relative mx-auto w-full max-w-[600px]">
      <div className="absolute inset-x-[6%] -top-5 bottom-[-5%] rounded-3xl bg-[#14141a]" />

      <div className="relative rounded-[24px] border-[3px] border-[#ecebf5] bg-white p-5 sm:p-6">
        <div className="flex items-start justify-between">
          <p className="text-[14px] font-medium leading-tight text-neutral-900">
            3x Traffic
            <br />
            Growth
          </p>

          <span className="flex items-center gap-1 rounded-lg bg-neutral-100 px-2 py-1 text-[9px] text-neutral-700">
            This Month
            <ChevronDown size={10} />
          </span>
        </div>

        <div className="mt-2 grid grid-cols-[1fr_1.3fr] gap-2 sm:min-h-[210px]">
          <div className="flex flex-col justify-end">
            <p
              className="text-[40px] font-medium leading-none tracking-[-0.05em] sm:text-[46px]"
              style={{ color: "#5b3df0" }}
            >
              93.3%
            </p>

            <p className="mt-2 text-[11px] text-neutral-500">
              Customer satisfaction
            </p>

            <p className="mt-6 text-[10px] italic text-neutral-400">
              Key Performance Indicator
            </p>
          </div>

          <div className="relative min-h-[170px]">
            <div className="absolute inset-0 flex justify-between">
              {[0, 1, 2, 3, 4].map((i) => (
                <span key={i} className="w-px bg-neutral-100" />
              ))}
            </div>

            {pills.map((p, i) => (
              <span
                key={i}
                className="absolute rounded-full px-4 py-1.5 text-[10px] font-medium text-white shadow-md"
                style={{
                  left: p.x,
                  top: p.y,
                  background: p.c,
                }}
              >
                {p.t}
              </span>
            ))}

            <div className="absolute inset-x-0 -bottom-5 flex justify-between text-[8px] text-neutral-400">
              {["2023", "2023", "2024", "2025", "2026"].map((y, i) => (
                <span key={i}>{y}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* MOCKUP REGISTRY                                                      */
/* ------------------------------------------------------------------ */

const MOCKUPS: Record<ProcessId, React.ComponentType> = {
  development: DevelopmentMockup,
  infrastructure: InfrastructureMockup,
  security: SecurityMockup,
  growth: GrowthMockup,
};

/* ------------------------------------------------------------------ */
/* CURVED EARS                                                          */
/* ------------------------------------------------------------------ */

function Ears({ side }: EarsProps) {
  const right = side === "right";

  const base: React.CSSProperties = {
    position: "absolute",
    width: 24,
    height: 48,
    zIndex: 20,
    pointerEvents: "none",
    [right ? "right" : "left"]: -24,
    transform: right ? undefined : "scaleX(-1)",
  };

  const path = "M0 0 H24 V10 C24 28 14 40 0 48 Z";

  return (
    <>
      <svg
        aria-hidden="true"
        viewBox="0 0 24 48"
        style={{
          ...base,
          top: 0,
        }}
      >
        <path d={path} fill="#000" />
      </svg>

      <svg
        aria-hidden="true"
        viewBox="0 0 24 48"
        style={{
          ...base,
          bottom: 0,
          transform: `${right ? "" : "scaleX(-1) "}scaleY(-1)`,
        }}
      >
        <path d={path} fill="#000" />
      </svg>
    </>
  );
}

/* ------------------------------------------------------------------ */
/* PANEL                                                                */
/* ------------------------------------------------------------------ */

function Panel({ item, isLast, width }: PanelProps) {
  const dark = item.theme === "dark";
  const Mockup = MOCKUPS[item.id];

  return (
    <div
      className={`relative h-screen shrink-0 ${
        dark ? "bg-black text-white" : "bg-white text-neutral-900"
      }`}
      style={{ width: `${width}vw` }}
    >
      {dark && <Ears side="left" />}
      {dark && !isLast && <Ears side="right" />}

      <div className="mx-auto flex h-full max-w-2xl flex-col items-center px-6 pt-[9vh] text-center">
        <h2 className="text-[34px] font-medium leading-[1.1] tracking-[-0.045em] sm:text-5xl lg:text-[56px]">
          {item.title[0]}
          <br />
          {item.title[1]}
        </h2>

        <p
          className={`mt-6 max-w-[520px] text-[15px] leading-relaxed tracking-[-0.02em] sm:text-lg ${
            dark ? "text-white/85" : "text-neutral-800"
          }`}
        >
          {item.description}
        </p>

        <div className="mt-auto w-full pb-[14vh]">
          <Mockup />
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* INTRO PANEL                                                          */
/* ------------------------------------------------------------------ */

function IntroPanel() {
  return (
    <div className="relative flex h-screen w-screen shrink-0 items-center justify-center bg-black text-white">
      <Ears side="right" />

      <div className="mx-auto flex w-full max-w-4xl flex-col items-center px-6 text-center">
        <div className="mb-6 inline-block border-b border-white/40 px-5 py-2 text-sm text-white/80">
          {INTRO.badge}
        </div>

        <h2 className="text-4xl font-medium leading-[1.05] tracking-[-0.045em] md:text-6xl lg:text-7xl">
          {INTRO.heading[0]}
          <br />
          {INTRO.heading[1]}
        </h2>

        <p className="mx-auto mt-8 max-w-xl text-lg leading-relaxed text-white/50">
          {INTRO.description}
        </p>

        <p className="mt-12 text-sm text-white/40">
          Keep scrolling
        </p>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* MAIN SECTION                                                         */
/* ------------------------------------------------------------------ */

export default function ProcessSection() {
  const ref = useRef<HTMLElement | null>(null);
  const count = PROCESSES.length;

  // Cards are half the screen on desktop, full width on mobile.
  const [cardW, setCardW] = useState(50);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");

    const update = () => {
      setCardW(mq.matches ? 50 : 100);
    };

    update();

    mq.addEventListener("change", update);

    return () => {
      mq.removeEventListener("change", update);
    };
  }, []);

  // Intro is 100vw, then the cards.
  // Total travel = count * cardW (vw).
  const travel = count * cardW;
  const hold = 100;
  const split = travel / (travel + hold);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  const smooth = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 28,
    mass: 0.4,
  });

  const x = useTransform(
    smooth,
    [0, split, 1],
    ["0vw", `-${travel}vw`, `-${travel}vw`]
  );

  return (
    <section
      ref={ref}
      className={`${sans.className} relative w-full bg-black`}
      style={{
        height: `${100 + travel + hold}vh`,
      }}
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        <motion.div
          style={{ x }}
          className="flex h-full w-max will-change-transform"
        >
          <IntroPanel />

          {PROCESSES.map((item, i) => (
            <Panel
              key={item.id}
              item={item}
              width={cardW}
              isLast={i === count - 1}
            />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
