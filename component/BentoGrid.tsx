"use client";

import React from "react";
import Link from "next/link";
import { motion, MotionConfig } from "framer-motion";
import { Inter_Tight } from "next/font/google";
import { ArrowRight, ArrowUpRight, CheckCircle2, Server, ShieldCheck, TrendingUp } from "lucide-react";

const sans = Inter_Tight({ subsets: ["latin"], display: "swap" });

/* ---------------------------------------------------------------- *
 *  Tokens
 * ---------------------------------------------------------------- */

const INK = "#14101f";
const SOFT = "#d8c6ff"; // light lavender accent (readable on the violet / dark background)

// Header area: lavender-white that melts into violet at its bottom edge
const HEADER_BG =
  "linear-gradient(to bottom, #fff 0%, #e6dcf3 72%, #e6dcf3 100%)";
// Grid area: continues from violet down to black (like the reference image)
const GRID_BG =
  "linear-gradient(to bottom, #e6dcf3 0%, #6d28c9 25%, #3b0f78 60%, #05010d 100%)";

// Cards have NO background — only thin lines. Sharp corners, zero gap.
// Each cell draws its own right + bottom line; the grid draws the top + left line.
const CARD = "p-6 md:p-7 flex flex-col text-white border-r border-b border-white/25";

/* ---------------------------------------------------------------- *
 *  Content — edit copy here
 * ---------------------------------------------------------------- */

const PLATFORM_STATUS = ["Network", "Security", "Cloud"];

const WEEK = [
  { d: "M", v: 42 },
  { d: "T", v: 68 },
  { d: "W", v: 48 },
  { d: "T", v: 88 },
  { d: "F", v: 62 },
  { d: "S", v: 76 },
  { d: "S", v: 92 },
];

const ENGINEERS = [
  { initials: "AK", bg: "#14101f", fg: "#ffffff" },
  { initials: "RS", bg: "#7c5cff", fg: "#ffffff" },
  { initials: "MP", bg: "#d8c6ff", fg: "#14101f" },
];

const UPTIME = 99.9;
const RING_R = 56;
const RING_C = 2 * Math.PI * RING_R;

/* ---------------------------------------------------------------- *
 *  Small pieces
 * ---------------------------------------------------------------- */

function Label({ children }: { children: React.ReactNode }) {
  return <p className="text-[13px] font-medium text-white/70">{children}</p>;
}

function UptimeRing() {
  return (
    <div className="relative h-36 w-36">
      <svg viewBox="0 0 128 128" className="h-full w-full -rotate-90" aria-hidden>
        <circle cx="64" cy="64" r={RING_R} fill="none" stroke="#ffffff" strokeOpacity="0.18" strokeWidth="10" />
        <motion.circle
          cx="64"
          cy="64"
          r={RING_R}
          fill="none"
          stroke="#ffffff"
          strokeWidth="10"
          strokeLinecap="butt"
          strokeDasharray={RING_C}
          initial={{ strokeDashoffset: RING_C }}
          whileInView={{ strokeDashoffset: RING_C * (1 - UPTIME / 100) }}
          viewport={{ once: true }}
          transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-[28px] font-semibold tracking-[-0.03em]">{UPTIME}%</span>
        <span className="text-[11px] text-white/60">Uptime</span>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------- *
 *  Section
 * ---------------------------------------------------------------- */

const BentoGrid = () => {
  return (
    <MotionConfig reducedMotion="user">
      <section className={`${sans.className} w-full`}>
        {/* Header */}
        <div
          className="px-5 pb-12 pt-16 md:px-10 md:pb-16 md:pt-24"
          style={{ color: INK, background: HEADER_BG }}
        >
          <div className="mx-auto grid max-w-[1380px] grid-cols-1 items-end gap-x-6 gap-y-6 lg:grid-cols-12">
            <h2 className="text-[40px] leading-[0.95] tracking-[-0.04em] sm:text-6xl lg:col-span-7 lg:text-[56px]">
              The command center
              <br />
              for your IT.
            </h2>
            <p className="max-w-[360px] text-[13px] leading-6 text-[#14101f]/70 lg:col-span-3 lg:col-start-10">
              A unified view of your infrastructure health, security status and cloud spend, in one
              place.
            </p>
          </div>
        </div>

        {/* Grid */}
        <div className="px-5 pb-16 md:px-10 md:pb-24" style={{ background: GRID_BG }}>
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto grid max-w-[1380px] auto-rows-[minmax(220px,auto)] grid-cols-1 gap-0 border-l border-t border-white/25 sm:grid-cols-2 lg:grid-cols-4"
          >
            {/* 1. Hero */}
            <div
              className={`${CARD} relative min-h-[440px] justify-between overflow-hidden sm:col-span-2 lg:row-span-2 md:p-10`}
            >
              <div className="relative flex items-center gap-2 text-[13px] font-medium text-white/80">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400/60" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                </span>
                NextMSP
              </div>

              <div className="relative">
                <h3 className="max-w-[520px] text-[40px] leading-[0.98] tracking-[-0.045em] md:text-[56px]">
                  Intelligent IT,
                  <br />
                  powered by AI.
                </h3>
                <p className="mt-5 max-w-[420px] text-[14px] leading-6 text-white/70">
                  Unified management for your network, security and cloud infrastructure.
                </p>

                <ul className="mt-8 divide-y divide-white/20 border border-white/20">
                  {PLATFORM_STATUS.map((s) => (
                    <li key={s} className="flex items-center justify-between px-4 py-3 text-[13px]">
                      <span className="text-white/90">{s}</span>
                      <span className="flex items-center gap-2 text-white/65">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                        Healthy
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* 2. Uptime */}
            <div className={`${CARD} items-center justify-between`}>
              <div className="self-start">
                <Label>Platform availability</Label>
              </div>
              <UptimeRing />
            </div>

            {/* 3. Savings */}
            <div className={`${CARD} justify-between`}>
              <Label>Average cloud savings</Label>
              <div>
                <p className="text-[48px] font-medium leading-none tracking-[-0.05em]">₹3.59L</p>
                <p className="mt-3 text-[13px] text-white/70">Per year through cost optimization</p>
              </div>
            </div>

            {/* 4. Quote */}
            <div className={`${CARD} justify-between sm:col-span-2`}>
              <Label>Predictive monitoring</Label>
              <p className="max-w-[560px] text-[26px] font-medium leading-[1.1] tracking-[-0.03em] md:text-[32px]">
                Monitor infrastructure in real time, with predictive analytics that flag issues before
                they reach your users.
              </p>
            </div>

            {/* 5. Pricing */}
            <div className={`${CARD} justify-between lg:row-span-2`}>
              <div>
                <Label>Our services</Label>
                <p className="mt-1 text-[13px] leading-5 text-white/60">
                  Flexible solutions tailored to your needs and budget.
                </p>
                <p className="mt-8 text-[30px] font-medium leading-[1.05] tracking-[-0.04em]">
                  ₹15,000 –
                  <br />
                  ₹10,00,000
                </p>
                <p className="mt-2 text-[13px] text-white/60">Onwards, scoped to your project</p>
              </div>

              <div className="my-8 space-y-2 lg:my-0">
                {[
                  { label: "Infrastructure", href: "/services" },
                  { label: "Security", href: "/services" },
                ].map((item) => (
                  <Link
                    key={item.label}
                    href={item.href}
                    className="group flex items-center justify-between border border-white/25 px-4 py-3 text-[14px] font-medium transition-colors hover:border-white/70"
                  >
                    {item.label}
                    <ArrowUpRight
                      size={16}
                      className="text-white/60 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    />
                  </Link>
                ))}
              </div>

              <Link
                href="/contact-us"
                className="group flex items-center justify-center gap-2 bg-white py-3.5 text-[14px] font-medium text-[#14101f] transition-colors hover:bg-[#e4d8ff]"
              >
                Get a custom quote
                <ArrowRight
                  size={16}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </Link>
            </div>

            {/* 6. SOC */}
            <div className={`${CARD} relative justify-between overflow-hidden`}>
              <Server
                aria-hidden
                className="absolute -bottom-4 -right-4 h-28 w-28 text-white/[0.08]"
                strokeWidth={1.2}
              />
              <span className="flex h-10 w-10 items-center justify-center border border-white/25">
                <ShieldCheck size={20} strokeWidth={1.7} />
              </span>
              <div className="relative">
                <h3 className="text-[22px] font-medium tracking-[-0.03em]">SOC service</h3>
                <p className="mt-1.5 text-[13px] text-white/70">24/7 cybersecurity monitoring.</p>
              </div>
            </div>

            {/* 7. Threats blocked */}
            <div className={`${CARD} justify-between`}>
              <div className="flex items-start justify-between">
                <Label>Threats blocked</Label>
                <span className="text-[13px] font-semibold">92%</span>
              </div>
              <div>
                <div className="flex h-24 items-end gap-2">
                  {WEEK.map((w, i) => (
                    <motion.div
                      key={i}
                      className="w-full bg-white"
                      style={{ opacity: i === WEEK.length - 1 ? 1 : 0.3 }}
                      initial={{ height: 0 }}
                      whileInView={{ height: `${w.v}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.7, delay: i * 0.05, ease: [0.22, 1, 0.36, 1] }}
                    />
                  ))}
                </div>
                <div className="mt-2 flex gap-2">
                  {WEEK.map((w, i) => (
                    <span key={i} className="w-full text-center text-[10px] text-white/55">
                      {w.d}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* 8. Resolved */}
            <div className={`${CARD} justify-between`}>
              <div className="flex items-center justify-between">
                <Label>Total resolved</Label>
                <CheckCircle2 size={16} style={{ color: SOFT }} />
              </div>
              <div>
                <p className="text-[44px] font-medium leading-none tracking-[-0.05em]">10,333</p>
                <p className="mt-3 flex items-center gap-1.5 text-[13px] text-emerald-300">
                  <TrendingUp size={14} />
                  +12.5% efficiency
                </p>
              </div>
            </div>

            {/* 9. Expert team */}
            <div className={`${CARD} justify-between gap-6 sm:col-span-2 md:flex-row md:items-end`}>
              <div className="flex flex-col justify-between gap-8">
                <div className="flex -space-x-3">
                  {ENGINEERS.map((e) => (
                    <span
                      key={e.initials}
                      className="flex h-12 w-12 items-center justify-center text-[13px] font-semibold"
                      style={{ background: e.bg, color: e.fg, boxShadow: "0 0 0 3px rgba(255,255,255,0.9)" }}
                    >
                      {e.initials}
                    </span>
                  ))}
                </div>
                <div>
                  <h3 className="text-[22px] font-medium tracking-[-0.03em]">Dedicated support</h3>
                  <p className="mt-1.5 max-w-[320px] text-[13px] leading-5 text-white/70">
                    Certified engineers assigned to your account.
                  </p>
                </div>
              </div>

              <div className="md:text-right">
                <p className="text-[40px] font-medium leading-none tracking-[-0.05em]">&lt; 15 min</p>
                <p className="mt-2 text-[13px] text-white/60">Average response time</p>
              </div>
            </div>

            {/* 10. Award */}
            <div className={`${CARD} justify-between sm:col-span-2 lg:col-span-1`}>
              <CheckCircle2 size={20} strokeWidth={1.7} style={{ color: SOFT }} />
              <div>
                <h3 className="text-[22px] font-medium leading-[1.05] tracking-[-0.03em]">
                  Award-winning MSP partner
                </h3>
                <p className="mt-2 text-[13px] leading-5 text-white/70">
                  Recognized for excellence in cloud migration.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </MotionConfig>
  );
};

export default BentoGrid;