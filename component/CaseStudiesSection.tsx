"use client";

import React, { useRef } from "react";
import Link from "next/link";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";
import {
  Check,
  Cloud,
  Container,
  Megaphone,
  Smartphone,
  Sparkles,
} from "lucide-react";
import { Inter_Tight } from "next/font/google";

const sans = Inter_Tight({ subsets: ["latin"], display: "swap" });

const ACCENT = "#3b5bff";

/* ------------------------------------------------------------------ */
/*  CONTENT                                                            */
/* ------------------------------------------------------------------ */

const HEADING = ["Proven Results Across", "Cloud, Code And Customers"];
const INTRO =
  "Explore selected projects where infrastructure, engineering and marketing helped businesses ship faster, stay online and grow.";

type Study = {
  service: string;
  client: string;
  summary: string;
  result: string;
  resultLabel: string;
  cta: string;
  href: string;
  icon: React.ReactNode;
  /** Optional: set a screenshot URL to replace the built-in mockup */
  image?: string;
  mockup: React.ReactNode;
};

/* ------------------------------------------------------------------ */
/*  MOCKUPS (shown in the gray panel, replace with real screenshots)   */
/* ------------------------------------------------------------------ */

function PipelineMockup() {
  const steps = [
    { n: "Build", t: "2m 10s", w: "35%" },
    { n: "Test", t: "6m 40s", w: "75%" },
    { n: "Deploy", t: "3m 05s", w: "50%" },
  ];
  return (
    <div className="w-[min(380px,86%)] rounded-2xl bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <span className="text-[14px] font-medium">Release pipeline</span>
        <span className="rounded-full bg-emerald-100 px-2.5 py-1 text-[10px] font-medium text-emerald-700">
          Passing
        </span>
      </div>
      <div className="mt-5 space-y-4">
        {steps.map((s) => (
          <div key={s.n}>
            <div className="mb-1.5 flex items-center justify-between text-[11px] text-neutral-500">
              <span className="flex items-center gap-1.5 text-neutral-800">
                <Check size={12} className="text-emerald-600" /> {s.n}
              </span>
              <span>{s.t}</span>
            </div>
            <div className="h-1.5 rounded-full bg-neutral-100">
              <div
                className="h-full rounded-full"
                style={{ width: s.w, background: ACCENT }}
              />
            </div>
          </div>
        ))}
      </div>
      <div className="mt-5 flex items-end justify-between border-t border-neutral-100 pt-4">
        <div>
          <p className="text-[10px] text-neutral-400">Merge to live</p>
          <p className="text-[22px] font-medium leading-none tracking-[-0.04em]">
            12 min
          </p>
        </div>
        <p className="text-[12px] text-neutral-400 line-through">6 hrs</p>
      </div>
    </div>
  );
}

function StoreMockup() {
  const Phone = ({ children }: { children: React.ReactNode }) => (
    <div className="h-[250px] w-[128px] rounded-[22px] border-[4px] border-neutral-900 bg-white p-2.5 shadow-md sm:h-[290px] sm:w-[148px]">
      <div className="mx-auto mb-2 h-1.5 w-10 rounded-full bg-neutral-900" />
      {children}
    </div>
  );
  return (
    <div className="flex items-center gap-4">
      <Phone>
        <p className="text-[10px] font-medium">ShopMax</p>
        <div className="mt-2 grid grid-cols-2 gap-1.5">
          {["#dbe3ff", "#f1dcc2", "#d8f0e3", "#e6dcf8"].map((c) => (
            <div key={c} className="rounded-lg p-1.5" style={{ background: c }}>
              <div className="h-12 rounded-md bg-white/60" />
              <div className="mt-1.5 h-1.5 w-8 rounded bg-black/20" />
            </div>
          ))}
        </div>
      </Phone>
      <Phone>
        <p className="text-[10px] font-medium">Checkout</p>
        <div className="mt-2 space-y-1.5">
          {[0, 1].map((i) => (
            <div key={i} className="flex gap-1.5 rounded-lg bg-neutral-100 p-1.5">
              <div className="h-8 w-8 rounded-md bg-white" />
              <div className="flex-1 space-y-1 pt-1">
                <div className="h-1.5 w-full rounded bg-black/20" />
                <div className="h-1.5 w-1/2 rounded bg-black/10" />
              </div>
            </div>
          ))}
        </div>
        <p className="mt-3 text-[9px] text-neutral-500">Conversion</p>
        <p
          className="text-[22px] font-medium leading-none tracking-[-0.04em]"
          style={{ color: ACCENT }}
        >
          +28%
        </p>
        <div
          className="mt-3 rounded-full py-1.5 text-center text-[10px] font-medium text-white"
          style={{ background: ACCENT }}
        >
          Pay now
        </div>
      </Phone>
    </div>
  );
}

function LeadsMockup() {
  const bars = [
    { l: "Before", h: "100%", c: "#d4d4d8" },
    { l: "After", h: "48%", c: ACCENT },
  ];
  const sources = [
    ["Google Search", "46%"],
    ["Maps", "31%"],
    ["Paid ads", "23%"],
  ];
  return (
    <div className="w-[min(400px,88%)] rounded-2xl bg-white p-5 shadow-sm">
      <p className="text-[14px] font-medium">Cost per lead</p>
      <div className="mt-4 grid grid-cols-[1fr_1.2fr] gap-5">
        <div className="flex h-[130px] items-end gap-4">
          {bars.map((b) => (
            <div key={b.l} className="flex flex-1 flex-col items-center gap-1.5">
              <div className="flex h-[108px] w-full items-end">
                <div
                  className="w-full rounded-t-lg"
                  style={{ height: b.h, background: b.c }}
                />
              </div>
              <span className="text-[10px] text-neutral-500">{b.l}</span>
            </div>
          ))}
        </div>
        <div className="space-y-3 self-center">
          <p className="text-[10px] text-neutral-400">Lead sources</p>
          {sources.map(([n, v]) => (
            <div key={n}>
              <div className="mb-1 flex justify-between text-[10px] text-neutral-600">
                <span>{n}</span>
                <span>{v}</span>
              </div>
              <div className="h-1.5 rounded-full bg-neutral-100">
                <div
                  className="h-full rounded-full"
                  style={{ width: v, background: ACCENT }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function UptimeMockup() {
  return (
    <div className="w-[min(400px,88%)] rounded-2xl bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <span className="text-[14px] font-medium">Platform status</span>
        <span className="flex items-center gap-1.5 text-[10px] text-emerald-700">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
          All systems operational
        </span>
      </div>
      <p
        className="mt-5 text-[46px] font-medium leading-none tracking-[-0.06em]"
        style={{ color: ACCENT }}
      >
        99.99%
      </p>
      <p className="mt-1 text-[11px] text-neutral-500">Uptime, last 30 days</p>

      <div className="mt-4 flex gap-[3px]">
        {Array.from({ length: 30 }).map((_, i) => (
          <span
            key={i}
            className={`h-7 flex-1 rounded-[3px] ${
              i === 11 ? "bg-amber-400" : "bg-emerald-400/80"
            }`}
          />
        ))}
      </div>

      <div className="mt-4 grid grid-cols-3 gap-2 text-center">
        {["Azure East", "Azure West", "On-prem"].map((r) => (
          <div key={r} className="rounded-lg bg-neutral-100 py-2 text-[10px] text-neutral-600">
            {r}
          </div>
        ))}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  STUDIES                                                            */
/* ------------------------------------------------------------------ */

const STUDIES: Study[] = [
  {
    service: "Cloud DevOps",
    client: "NorthRail Logistics",
    summary:
      "We containerised a hand-managed stack, defined infrastructure as code and automated build, test and deploy, so the team now ships safely on every merge.",
    result: "6 hrs → 12 min",
    resultLabel: "Time to release a change",
    cta: "View case study",
    href: "/case-studies",
    icon: <Container size={22} />,
    mockup: <PipelineMockup />,
  },
  {
    service: "Web & Mobile Apps",
    client: "ShopMax",
    summary:
      "One storefront rebuilt for web, iOS and Android on a shared backend, fast enough to hold through Black Friday traffic.",
    result: "+28%",
    resultLabel: "Checkout conversion",
    cta: "View case study",
    href: "/case-studies",
    icon: <Smartphone size={22} />,
    mockup: <StoreMockup />,
  },
  {
    service: "Digital Marketing",
    client: "BrightSmile Dental",
    summary:
      "Search and paid campaigns rebuilt around local intent, with every enquiry tracked back to its source.",
    result: "52% lower",
    resultLabel: "Cost per lead",
    cta: "View case study",
    href: "/case-studies",
    icon: <Megaphone size={22} />,
    mockup: <LeadsMockup />,
  },
  {
    service: "Azure DevOps",
    client: "FinTech Global",
    summary:
      "A zero-downtime move to hybrid Azure for 5M+ users, with Repos, Boards and Pipelines behind every release.",
    result: "99.99%",
    resultLabel: "Uptime achieved",
    cta: "View case study",
    href: "/case-studies",
    icon: <Cloud size={22} />,
    mockup: <UptimeMockup />,
  },
];

/* ------------------------------------------------------------------ */
/*  STACKING CARD                                                      */
/* ------------------------------------------------------------------ */

function StackCard({
  study,
  index,
  total,
  progress,
}: {
  study: Study;
  index: number;
  total: number;
  progress: MotionValue<number>;
}) {
  const reduce = useReducedMotion();

  // Each card shrinks a little as the next ones stack on top of it.
  const target = 1 - (total - 1 - index) * 0.05;
  const start = total > 1 ? index / (total - 1) : 0;
  const isLast = index === total - 1;

  const scale = useTransform(
    progress,
    isLast ? [0, 1] : [start, 1],
    reduce || isLast ? [1, 1] : [1, target]
  );

  return (
    <div className="sticky top-0 flex h-screen items-start justify-center px-4 md:px-8">
      <motion.article
        style={{
          scale,
          marginTop: `calc(7vh + ${index * 22}px)`,
          transformOrigin: "top center",
        }}
        className="grid w-full max-w-[1040px] gap-3 rounded-[28px] bg-white p-2.5 shadow-[0_30px_80px_-30px_rgba(0,0,0,0.25)] ring-1 ring-black/5 md:rounded-[44px] md:p-3 lg:grid-cols-[1.1fr_1fr]"
      >
        {/* Left: gray panel with mockup */}
        <div className="relative flex min-h-[200px] items-center justify-center overflow-hidden rounded-[22px] bg-[#f2f2f2] md:min-h-[300px] md:rounded-[34px] lg:min-h-[480px]">
          {study.image ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={study.image}
              alt={`${study.client} project`}
              className="h-full w-full object-cover"
            />
          ) : (
            study.mockup
          )}
        </div>

        {/* Right: details */}
        <div className="flex flex-col p-4 md:p-6 lg:p-8">
          <span
            className="flex h-12 w-12 items-center justify-center rounded-full text-white md:h-14 md:w-14 bg-black"
          >
            {study.icon}
          </span>

          <h3 className="mt-5 text-[30px] font-medium leading-none tracking-[-0.05em] md:mt-8 md:text-[42px]">
            {study.client}
          </h3>
          <p className="mt-2 text-[14px] tracking-[-0.02em] text-black/55 md:mt-3 md:text-[16px]">
            {study.service}
          </p>

          <p className="mt-4 text-[14px] leading-relaxed tracking-[-0.02em] text-black/85 md:mt-7 md:text-[17px]">
            {study.summary}
          </p>

          <div className="mt-5 md:mt-auto md:pt-8">
            <p className="text-[30px] font-medium leading-none tracking-[-0.05em] md:text-[42px]">
              {study.result}
            </p>
            <p className="mt-1.5 text-[13px] tracking-[-0.02em] text-black/55">
              {study.resultLabel}
            </p>

            <Link
              href={study.href}
              className="mt-5 inline-flex rounded-full bg-black px-7 py-3.5 text-[15px] font-medium tracking-[-0.02em] text-white shadow-[10px_12px_22px_-10px_rgba(0,0,0,0.4)] transition-transform duration-300 hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black md:mt-7"
            >
              {study.cta}
            </Link>
          </div>
        </div>
      </motion.article>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  SECTION                                                            */
/* ------------------------------------------------------------------ */

export default function CaseStudiesSection() {
  const stackRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: stackRef,
    offset: ["start start", "end end"],
  });

  return (
    <section
      className={`${sans.className} relative w-full bg-[#fafafa] text-[#0b0b0b]`}
    >
      {/* Heading */}
      <div className="mx-auto flex max-w-[860px] flex-col items-center px-5 pb-14 pt-20 text-center md:pb-20 md:pt-28">
        <h2 className="text-[34px] font-medium leading-[1.1] tracking-[-0.05em] sm:text-5xl md:text-[56px]">
          {HEADING[0]}
          <br />
          {HEADING[1]}
        </h2>

        <p className="mt-7 max-w-[620px] text-[16px] leading-relaxed tracking-[-0.02em] text-black/65 md:text-[18px]">
          {INTRO}
        </p>

        <Link
          href="/case-studies"
          className="mt-9 inline-flex items-center gap-4 rounded-full bg-white px-7 py-4 text-[15px] font-medium tracking-[-0.02em] shadow-[12px_16px_28px_-12px_rgba(0,0,0,0.3)] transition-transform duration-300 hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black"
        >
          View All Projects
          <Sparkles size={16} aria-hidden="true" />
        </Link>
      </div>

      {/* Stack: every card is sticky, so they pile up as you scroll */}
      <div ref={stackRef} className="relative">
        {STUDIES.map((study, i) => (
          <StackCard
            key={study.client}
            study={study}
            index={i}
            total={STUDIES.length}
            progress={scrollYProgress}
          />
        ))}
      </div>
    </section>
  );
}