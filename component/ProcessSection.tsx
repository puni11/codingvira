
"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  ShieldCheck,
  Globe,
  Database,
  Server,
  CheckCircle2,
} from "lucide-react";
import { Inter_Tight } from "next/font/google";

const sans = Inter_Tight({
  subsets: ["latin"],
  display: "swap",
});

const CONTENT = {
  badge: "Our Process",
  heading: "From code to cloud, we handle it all.",
  description:
    "We don't just build high-performance web applications; we manage the entire infrastructure that powers them. One partner for your entire digital lifecycle.",

  card1: "Scalable Web Development.",
  card2: "Managed Cloud Infrastructure.",
  card3: "24/7 Security & Support.",

  stat: "99.99%",
  statLabel: "Server Uptime",
  statFooter: "Reliable Digital Infrastructure",
  avatars: ["AK", "RS", "MP"],
};

/* Glass Fan Artwork */
function GlassFan() {
  const petals = Array.from({ length: 11 });

  return (
    <svg
      viewBox="0 0 400 370"
      className="absolute inset-0 w-full h-full"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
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

export default function ProcessSection() {
  return (
    <section
      className={` relative w-full bg-black text-white py-24 px-6`}
    >
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-12 lg:gap-16">

        {/* LEFT COLUMN - STICKY CONTENT */}
        <div className="lg:w-3/5">
          <div className="sticky top-32">
            <div className="inline-block px-5 py-2 border-b text-sm text-white/80 mb-6">
              {CONTENT.badge}
            </div>

            <h2 className="text-3xl md:text-4xl lg:text-5xl mb-6 tracking-tight leading-[1.1] max-w-2xl">
              From code to
              <br />
              cloud, we handle it all.
            </h2>

            <p className="text-lg text-white/50 mb-8 leading-relaxed max-w-xl">
              {CONTENT.description}
            </p>
          </div>
        </div>

        {/* RIGHT COLUMN - STACKING CARDS */}
        <div className="lg:w-2/5 flex flex-col gap-8 relative pb-32">

          {/* CARD 1 - GRADIENT */}
          <div className="sticky top-24 z-10 rounded-[22px] shadow-2xl">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="relative min-h-[460px] lg:min-h-[500px] overflow-hidden"
              style={{
                background: [
                  "radial-gradient(ellipse 70% 55% at 48% 0%, #f1e6e6 0%, #b4abf0 30%, rgba(120,110,230,0) 70%)",
                  "radial-gradient(ellipse 60% 45% at 100% 100%, #3a4ce0 0%, rgba(58,76,224,0) 70%)",
                  "linear-gradient(to bottom, #3030cf 0%, #1818b8 40%, #0a0a98 62%, #04041f 100%)",
                ].join(","),
              }}
            >
              <div className="absolute top-7 left-7">
                <span className="text-white/70 text-sm tracking-wide">
                  01 / DEVELOPMENT
                </span>
              </div>

              <div className="absolute bottom-0 left-0 right-0 p-7 md:p-8">
                <p className="text-white/60 text-sm mb-3">
                  Design & Development
                </p>

                <h3 className="text-[28px] md:text-[32px] leading-[1.1] tracking-[-0.04em] font-medium text-white max-w-[320px]">
                  {CONTENT.card1}
                </h3>

                <p className="mt-4 text-sm text-white/70 max-w-sm leading-relaxed">
                  Full-cycle development using modern runtimes and robust
                  databases. Built for speed, security, and scale.
                </p>
              </div>
            </motion.div>
          </div>

          {/* CARD 2 - GLASS FAN */}
          <div className="sticky top-32 z-20  shadow-2xl">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="relative min-h-[460px] lg:min-h-[500px] overflow-hidden bg-[#02030a]"
            >
              <GlassFan />

              {/* Gradient overlay */}
              <div className="absolute inset-x-0 bottom-0 h-52 bg-gradient-to-t from-black via-black/60 to-transparent" />

              <div className="absolute top-7 left-7 z-10">
                <span className="text-white/70 text-sm tracking-wide">
                  02 / INFRASTRUCTURE
                </span>
              </div>

              <div className="absolute bottom-0 left-0 right-0 p-7 md:p-8 z-10">
                <p className="text-white/60 text-sm mb-3">
                  Hosting & Infrastructure
                </p>

                <h3 className="text-[28px] md:text-[32px] leading-[1.1] tracking-[-0.04em] font-medium text-white max-w-[340px]">
                  {CONTENT.card2}
                </h3>

                <p className="mt-4 text-sm text-white/70 max-w-sm leading-relaxed">
                  Forget server maintenance. We handle hosting, backups,
                  and scaling so your site stays reliable.
                </p>
              </div>
            </motion.div>
          </div>

          {/* CARD 3 - STAT DESIGN */}
          <div className="sticky top-40 z-30 rounded-[22px] shadow-2xl">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="relative min-h-[460px] lg:min-h-[500px] bg-[#f3f6ff] px-7 md:px-8 pt-8 pb-7 flex flex-col justify-between overflow-hidden"
            >
              {/* Top label */}
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-[#0a2fa0]/60 tracking-wide">
                  03 / SECURITY
                </span>

                <ShieldCheck
                  size={24}
                  className="text-[#0a2fa0]"
                />
              </div>

              {/* Statistics */}
              <div>
                <div className="flex flex-wrap items-end gap-2">
                  <span className="text-[64px] sm:text-[76px] leading-none tracking-[-0.06em] font-medium text-[#0a2fa0]">
                    {CONTENT.stat}
                  </span>

                  <span className="mb-2 text-sm text-[#0a2fa0]">
                    {CONTENT.statLabel}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-3 mt-8">
                  <div className="bg-white/80 rounded-xl p-4">
                    <Globe className="w-5 h-5 text-[#3155c8] mb-3" />
                    <p className="text-sm font-medium text-[#1f3a40]">
                      24/7 Monitoring
                    </p>
                  </div>

                  <div className="bg-white/80 rounded-xl p-4">
                    <Database className="w-5 h-5 text-[#3155c8] mb-3" />
                    <p className="text-sm font-medium text-[#1f3a40]">
                      Secure Backups
                    </p>
                  </div>
                </div>
              </div>

              {/* Footer */}
              <div>
                <div className="h-px w-full bg-gradient-to-r from-transparent via-[#3b6ff0]/60 to-transparent mb-6" />

                <div className="flex items-center justify-between gap-3">
                  <span className="text-[23px] md:text-[26px] leading-[1.05] tracking-[-0.04em] text-[#1f3a40] max-w-[230px]">
                    {CONTENT.card3}
                  </span>

                  <div className="flex -space-x-3 shrink-0">
                    {CONTENT.avatars.map((initials, i) => (
                      <span
                        key={initials}
                        className="w-10 h-10 rounded-full border-2 border-[#f3f6ff] flex items-center justify-center text-xs font-semibold text-white"
                        style={{
                          background: [
                            "#3b4fe0",
                            "#6d4bd8",
                            "#1a8fc9",
                          ][i % 3],
                        }}
                      >
                        {initials}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex items-center gap-2 mt-4 text-[#0a2fa0]/60 text-sm">
                  <CheckCircle2 size={15} />
                  {CONTENT.statFooter}
                </div>
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
