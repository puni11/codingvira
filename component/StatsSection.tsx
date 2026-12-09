
"use client";

import React from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { RefreshCw } from "lucide-react";
import { Inter_Tight } from "next/font/google";

const sans = Inter_Tight({ subsets: ["latin"], display: "swap" });

/* ------------------------------------------------------------------ */
/* CONTENT */
/* ------------------------------------------------------------------ */

const CONTENT = {
  heading: ["Numbers That Back Up", "The Way We Work"],

  team: {
    badge: "Engineering Team",
    value: "50+",
    label: "Certified cloud engineers.",
    avatars: ["AK", "RS", "MP"],
    more: "+47",
  },

  response: {
    value: "< 15m",
    label: "Average support response time.",
    cta: { label: "Talk to an engineer", href: "/contact-us" },
  },

  uptime: {
    value: "99.99%",
    label: "Uptime guaranteed SLA.",
  },

  threats: {
    value: "10k+",
    label: "Cyber threats blocked daily.",
  },
};

/* ------------------------------------------------------------------ */
/* DOTTED WORLD MAP */
/* ------------------------------------------------------------------ */

const CONTINENTS = [
  "22,30 60,22 100,18 125,26 130,40 115,52 105,62 100,74 88,80 75,70 62,58 52,48 40,38 28,34",
  "130,10 160,8 150,28 135,26",
  "92,82 110,86 125,98 118,115 105,140 98,150 92,125 88,100",
  "172,48 190,40 205,36 210,52 192,60 178,56",
  "172,58 200,56 215,70 225,92 212,115 200,128 190,115 182,92 170,72",
  "205,36 240,26 290,28 320,38 310,58 290,74 270,84 255,72 240,66 225,62 215,52",
  "290,108 315,104 325,120 310,132 292,126",
];

function DotMap() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 360 180"
      preserveAspectRatio="xMaxYMid slice"
      className="absolute inset-0 h-full w-full"
    >
      <defs>
        <pattern
          id="dots"
          width="3.2"
          height="3.2"
          patternUnits="userSpaceOnUse"
        >
          <circle cx="1.6" cy="1.6" r="0.9" fill="#8fb8aa" />
        </pattern>

        <mask id="land">
          {CONTINENTS.map((pts) => (
            <polygon key={pts} points={pts} fill="#fff" />
          ))}
        </mask>

        <linearGradient id="fade" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0.1" />
          <stop offset="1" stopColor="#fff" stopOpacity="0.55" />
        </linearGradient>

        <mask id="fadeMask">
          <rect width="360" height="180" fill="url(#fade)" />
        </mask>
      </defs>

      <g mask="url(#fadeMask)" opacity="0.55">
        <rect
          width="360"
          height="180"
          fill="url(#dots)"
          mask="url(#land)"
        />
      </g>
    </svg>
  );
}

/* ------------------------------------------------------------------ */

const AVATAR_COLORS = ["#3b4fe0", "#6d4bd8", "#1a8fc9"];

export default function StatsSection() {
  const reduce = useReducedMotion();

  // FIX: Explicitly type the parameter
  const rise = (i: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 28 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, margin: "-60px" },
          transition: {
            duration: 0.7,
            delay: i * 0.1,
            ease: [0.22, 1, 0.36, 1] as [
              number,
              number,
              number,
              number
            ],
          },
        };

  return (
    <section
      className={`${sans.className} w-full bg-[#fafafa] px-5 py-20 text-[#0b0b0b] md:px-10 md:py-28`}
    >
      <div className="mx-auto max-w-[1400px]">
        <h2 className="mx-auto text-center text-[34px] font-medium leading-[1.1] tracking-[-0.05em] sm:text-5xl md:text-[56px]">
          {CONTENT.heading[0]}
          <br />
          {CONTENT.heading[1]}
        </h2>

        <div className="mt-14 grid gap-4 md:mt-20 lg:grid-cols-[1fr_1fr_1.34fr]">

          {/* CARD 1 — TEAM */}

          <motion.div
            {...rise(0)}
            className="flex min-h-[420px] flex-col justify-between rounded-[32px] bg-[#f1dcc2] p-7 md:min-h-[490px] md:rounded-[40px] md:p-8"
          >
            <span className="self-start rounded-full bg-black px-4 py-2.5 text-[14px] tracking-[-0.02em] text-white">
              {CONTENT.team.badge}
            </span>

            <div>
              <p className="text-[56px] font-medium leading-none tracking-[-0.05em]">
                {CONTENT.team.value}
              </p>

              <p className="mt-4 text-[17px] tracking-[-0.03em] text-black/80">
                {CONTENT.team.label}
              </p>

              <div className="mt-6 flex -space-x-3">
                {CONTENT.team.avatars.map((a, i) => (
                  <span
                    key={a}
                    className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-[#f1dcc2] text-[11px] font-semibold text-white"
                    style={{
                      background: AVATAR_COLORS[i % 3],
                    }}
                  >
                    {a}
                  </span>
                ))}

                <span className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-[#f1dcc2] bg-[#4a4540] text-[11px] font-semibold text-white">
                  {CONTENT.team.more}
                </span>
              </div>
            </div>
          </motion.div>

          {/* CARD 2 — RESPONSE TIME */}

          <motion.div
            {...rise(1)}
            className="flex min-h-[420px] flex-col rounded-[32px] bg-[#f0f0f0] p-7 md:min-h-[490px] md:rounded-[40px] md:p-8"
          >
            <RefreshCw
              size={46}
              strokeWidth={1.3}
              aria-hidden="true"
            />

            <p className="mt-14 text-[56px] font-medium leading-none tracking-[-0.05em] md:text-[64px]">
              {CONTENT.response.value}
            </p>

            <p className="mt-4 max-w-[260px] text-[17px] tracking-[-0.03em] text-black/80">
              {CONTENT.response.label}
            </p>

            <Link
              href={CONTENT.response.cta.href}
              className="mt-auto self-start rounded-full bg-black px-7 py-4 text-[15px] font-medium tracking-[-0.02em] text-white shadow-[12px_14px_24px_-10px_rgba(0,0,0,0.35)] transition-transform duration-300 hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black"
            >
              {CONTENT.response.cta.label}
            </Link>
          </motion.div>

          {/* CARD 3 — UPTIME + THREATS */}

          <motion.div
            {...rise(2)}
            className="relative flex min-h-[420px] flex-col justify-between overflow-hidden rounded-[32px] bg-[#0f1f1d] p-7 text-white md:min-h-[490px] md:rounded-[40px] md:p-8"
          >
            <DotMap />

            <div className="relative">
              <p className="text-[48px] font-medium leading-none tracking-[-0.05em] md:text-[56px]">
                {CONTENT.uptime.value}
              </p>

              <p className="mt-3 text-[14px] tracking-[-0.02em] text-white/85">
                {CONTENT.uptime.label}
              </p>
            </div>

            <div className="relative">
              <p className="text-[40px] font-medium leading-none tracking-[-0.05em] md:text-[48px]">
                {CONTENT.threats.value}
              </p>

              <p className="mt-3 text-[14px] tracking-[-0.02em] text-white/85">
                {CONTENT.threats.label}
              </p>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
