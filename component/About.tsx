"use client";

import React from "react";
import { motion } from "framer-motion";
import { Inter_Tight } from "next/font/google";

const sans = Inter_Tight({ subsets: ["latin"], display: "swap" });

// ✏️ Edit your copy and numbers here (the stat is placeholder — use your real figure)
const CONTENT = {
  badge: "About Us",
  heading:
    "We partner with ambitious businesses to build software, run reliable infrastructure, and accelerate long-term growth.",
  card1: "Designing websites and apps that convert.",
  card2: "Engineering-Led Reliability",
  stat: { value: "99.9%", label: "Server Uptime" },
  statFooter: "Trusted by Growing Teams",
  avatars: ["AK", "RS", "MP"],
};

/* Glass "fan" artwork for card 2 */
function GlassFan() {
  const petals = Array.from({ length: 11 });
  return (
    <svg
      viewBox="0 0 400 370"
      className="absolute inset-0 w-full h-full"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden
    >
      <defs>
        <linearGradient id="petalFill" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#eaf2ff" stopOpacity="0.95" />
          <stop offset="0.45" stopColor="#6f9bff" stopOpacity="0.55" />
          <stop offset="1" stopColor="#0b1d8a" stopOpacity="0.35" />
        </linearGradient>
        <radialGradient id="fanGlow" cx="0.75" cy="0.8" r="0.6">
          <stop offset="0" stopColor="#2b4dff" stopOpacity="0.55" />
          <stop offset="1" stopColor="#000" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="400" height="370" fill="#02030a" />
      <rect width="400" height="370" fill="url(#fanGlow)" />
      <g transform="translate(330 300)">
        {petals.map((_, i) => (
          <path
            key={i}
            d="M0 0 C-60 -60 -150 -120 -270 -140 C-250 -90 -190 -30 -60 40 Z"
            transform={`rotate(${i * 9 - 8}) scale(${1 - i * 0.012})`}
            fill="url(#petalFill)"
            stroke="#cfe0ff"
            strokeOpacity="0.55"
            strokeWidth="1"
          />
        ))}
      </g>
    </svg>
  );
}

export default function About() {
  return (
    <section className={`${sans.className} relative w-full bg-white py-20 md:py-28`}>
      <div className="max-w-[1380px] mx-auto px-5 md:px-10">
        {/* Badge */}
        <span className="inline-flex items-center border-b border-slate-400 bg-white px-5 py-2 text-[17px] font-medium text-[#0a1f6e]">
          {CONTENT.badge}
        </span>

        {/* Heading */}
        <h2 className="mt-6 max-w-[800px] text-[32px] sm:text-5xl lg:text-[48pxx] leading-[1.12] tracking-[-0.04em] text-[#1f3a40]">
          {CONTENT.heading}
        </h2>

        {/* Cards */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[1fr_1fr_1.12fr] gap-5 lg:gap-6 items-center"
        >
          {/* Card 1 — gradient */}
          <div
            className="relative h-[340px] lg:h-[367px] rounded-[22px] overflow-hidden"
            style={{
              background: [
                "radial-gradient(ellipse 70% 55% at 48% 0%, #f1e6e6 0%, #b4abf0 30%, rgba(120,110,230,0) 70%)",
                "radial-gradient(ellipse 60% 45% at 100% 100%, #3a4ce0 0%, rgba(58,76,224,0) 70%)",
                "linear-gradient(to bottom, #3030cf 0%, #1818b8 40%, #0a0a98 62%, #04041f 100%)",
              ].join(","),
            }}
          >
            <p className="absolute bottom-6 left-6 right-6 text-[26px] leading-[1.1] tracking-[-0.04em] font-medium text-white max-w-[300px]">
              {CONTENT.card1}
            </p>
          </div>

          {/* Card 2 — glass artwork */}
          <div className="relative h-[340px] lg:h-[367px] rounded-[22px] overflow-hidden bg-black">
            <GlassFan />
            <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/70 to-transparent" />
            <p className="absolute bottom-6 left-6 right-6 text-[26px] leading-[1.1] tracking-[-0.04em] font-medium text-white">
              {CONTENT.card2}
            </p>
          </div>

          {/* Card 3 — stat */}
          <div className="relative h-[340px] lg:h-[348px] rounded-[22px] bg-[#f3f6ff] px-7 pt-7 pb-6 flex flex-col justify-between">
            <div className="flex items-end gap-2">
              <span className="text-[68px] sm:text-[76px] leading-none tracking-[-0.06em] font-medium text-[#0a2fa0]">
                {CONTENT.stat.value}
              </span>
              <span className="mb-2 text-sm text-[#0a2fa0]">{CONTENT.stat.label}</span>
            </div>

            <div>
              <div className="h-px w-full bg-gradient-to-r from-transparent via-[#3b6ff0]/60 to-transparent mb-5" />
              <div className="flex items-center justify-between gap-4">
                <span className="text-[26px] sm:text-[30px] leading-[1.05] tracking-[-0.04em] text-[#1f3a40]">
                  {CONTENT.statFooter}
                </span>
                <div className="flex -space-x-3 shrink-0">
                  {CONTENT.avatars.map((initials, i) => (
                    <span
                      key={initials}
                      className="w-11 h-11 rounded-full border-2 border-[#f3f6ff] flex items-center justify-center text-xs font-semibold text-white"
                      style={{
                        background: ["#3b4fe0", "#6d4bd8", "#1a8fc9"][i % 3],
                      }}
                    >
                      {initials}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}