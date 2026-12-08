"use client";

import React from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  Check,
  Cloud,
  Container,
  Megaphone,
  Smartphone,
} from "lucide-react";
import { Inter_Tight } from "next/font/google";

const sans = Inter_Tight({ subsets: ["latin"], display: "swap" });
const ACCENT = "#3b5bff";

/* ------------------------------------------------------------------ */
/*  CONTENT (edit freely: details marked "placeholder" are examples)   */
/* ------------------------------------------------------------------ */

type Metric = { value: string; label: string };

type Study = {
  id: string;
  service: string;
  client: string;
  industry: string;
  duration: string;
  summary: string;
  headline: string; // hero result
  headlineLabel: string;
  challenge: string;
  approach: { title: string; text: string }[];
  metrics: Metric[];
  stack: string[];
  quote: { text: string; name: string; role: string };
  icon: React.ReactNode;
  image?: string; // optional screenshot to replace the result panel
};

const STUDIES: Study[] = [
  {
    id: "northrail-logistics",
    service: "Cloud DevOps",
    client: "NorthRail Logistics",
    industry: "Freight & logistics",
    duration: "10 weeks",
    summary:
      "We containerised a hand-managed stack, defined infrastructure as code and automated build, test and deploy, so the team now ships safely on every merge.",
    headline: "6 hrs → 12 min",
    headlineLabel: "Time to release a change",
    challenge:
      "Releases were manual, run by two engineers over a long afternoon. Servers had drifted apart over the years, so a change that worked in staging could still fail in production. The team released rarely because every release felt risky.",
    approach: [
      {
        title: "Containerise the stack",
        text: "Each service was packaged into a container so it runs the same on a laptop, in staging and in production.",
      },
      {
        title: "Infrastructure as code",
        text: "Servers, networks and permissions were written as code, reviewed like any other change and rebuilt on demand.",
      },
      {
        title: "Automated pipeline",
        text: "Every merge now builds, runs tests and deploys with a rollback ready, with no manual steps in between.",
      },
    ],
    metrics: [
      { value: "12 min", label: "Merge to live" },
      { value: "0", label: "Manual deploy steps" },
      { value: "10x", label: "More frequent releases" }, // placeholder
    ],
    stack: ["Docker", "Kubernetes", "Terraform", "GitHub Actions"],
    quote: {
      text: "We went from dreading release day to shipping several times a day without thinking about it.",
      name: "Placeholder name",
      role: "Head of Engineering, NorthRail Logistics",
    },
    icon: <Container size={22} />,
  },
  {
    id: "shopmax",
    service: "Web & Mobile Apps",
    client: "ShopMax",
    industry: "Retail e-commerce",
    duration: "5 months",
    summary:
      "One storefront rebuilt for web, iOS and Android on a shared backend, fast enough to hold through Black Friday traffic.",
    headline: "+28%",
    headlineLabel: "Checkout conversion",
    challenge:
      "ShopMax ran three separate codebases for web, iOS and Android. Features shipped at different times, checkout behaved differently on each, and the site slowed down badly during sales.",
    approach: [
      {
        title: "One shared backend",
        text: "A single API now powers web and both mobile apps, so pricing, stock and orders always match.",
      },
      {
        title: "Simpler checkout",
        text: "We cut the number of steps, saved customer details securely and made payment a single tap.",
      },
      {
        title: "Built for peak load",
        text: "Caching, autoscaling and load tests ahead of Black Friday kept pages quick under heavy traffic.",
      },
    ],
    metrics: [
      { value: "+28%", label: "Checkout conversion" },
      { value: "3 → 1", label: "Backends to maintain" },
      { value: "0", label: "Outages on Black Friday" }, // placeholder
    ],
    stack: ["Next.js", "React Native", "Node.js", "PostgreSQL", "AWS"],
    quote: {
      text: "Black Friday was the first year we didn't stay up all night watching the servers.",
      name: "Placeholder name",
      role: "Product Lead, ShopMax",
    },
    icon: <Smartphone size={22} />,
  },
  {
    id: "brightsmile-dental",
    service: "Digital Marketing",
    client: "BrightSmile Dental",
    industry: "Healthcare",
    duration: "6 months",
    summary:
      "Search and paid campaigns rebuilt around local intent, with every enquiry tracked back to its source.",
    headline: "52% lower",
    headlineLabel: "Cost per lead",
    challenge:
      "BrightSmile was paying for broad ads that reached people far from its clinics. Calls and form fills were not tracked, so nobody knew which campaigns brought in real patients.",
    approach: [
      {
        title: "Local search first",
        text: "We rebuilt the Google Business profiles and location pages so the clinic appears when people nearby search for a dentist.",
      },
      {
        title: "Focused paid campaigns",
        text: "Ads were limited to nearby areas and high-intent searches, and spend moved away from keywords that did not convert.",
      },
      {
        title: "Full tracking",
        text: "Calls, bookings and form fills now report back to one dashboard, tagged with their source.",
      },
    ],
    metrics: [
      { value: "52%", label: "Lower cost per lead" },
      { value: "46%", label: "Leads from Google Search" },
      { value: "31%", label: "Leads from Maps" },
    ],
    stack: ["Google Ads", "Google Business Profile", "GA4", "Looker Studio"],
    quote: {
      text: "For the first time we know exactly which campaign brought in which patient.",
      name: "Placeholder name",
      role: "Practice Manager, BrightSmile Dental",
    },
    icon: <Megaphone size={22} />,
  },
  {
    id: "fintech-global",
    service: "Azure DevOps",
    client: "FinTech Global",
    industry: "Financial services",
    duration: "8 months",
    summary:
      "A zero-downtime move to hybrid Azure for 5M+ users, with Repos, Boards and Pipelines behind every release.",
    headline: "99.99%",
    headlineLabel: "Uptime achieved",
    challenge:
      "FinTech Global needed to move critical systems to the cloud without interrupting more than five million users, while keeping some workloads on-premise for compliance.",
    approach: [
      {
        title: "Hybrid architecture",
        text: "Regulated workloads stayed on-premise while customer-facing services moved to Azure East and West regions.",
      },
      {
        title: "Phased migration",
        text: "Traffic moved over in small steps with a tested rollback at each one, so users never saw downtime.",
      },
      {
        title: "Azure DevOps delivery",
        text: "Repos, Boards and Pipelines now sit behind every release, with approvals and an audit trail built in.",
      },
    ],
    metrics: [
      { value: "99.99%", label: "Uptime, last 30 days" },
      { value: "5M+", label: "Users migrated" },
      { value: "0 min", label: "Downtime during cutover" },
    ],
    stack: ["Azure", "Azure DevOps", "AKS", "Terraform", "Prometheus"],
    quote: {
      text: "We moved millions of users and most of them never knew it happened.",
      name: "Placeholder name",
      role: "CTO, FinTech Global",
    },
    icon: <Cloud size={22} />,
  },
];

/* ------------------------------------------------------------------ */
/*  PIECES                                                             */
/* ------------------------------------------------------------------ */

function ResultPanel({ s }: { s: Study }) {
  if (s.image) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={s.image} alt={`${s.client} project`} className="h-full w-full object-cover" />;
  }
  return (
    <div className="flex h-full w-full flex-col justify-between p-6 md:p-9">
      <span className="flex h-12 w-12 items-center justify-center rounded-full bg-black text-white">
        {s.icon}
      </span>
      <div>
        <p
          className="text-[44px] font-medium leading-none tracking-[-0.06em] md:text-[64px]"
          style={{ color: ACCENT }}
        >
          {s.headline}
        </p>
        <p className="mt-2 text-[14px] tracking-[-0.02em] text-black/55 md:text-[16px]">
          {s.headlineLabel}
        </p>
      </div>
    </div>
  );
}

function StudySection({ s }: { s: Study }) {
  const reduce = useReducedMotion();
  return (
    <motion.article
      id={s.id}
      initial={reduce ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.5 }}
      className="scroll-mt-28 rounded-[28px] bg-white p-2.5 shadow-[0_30px_80px_-30px_rgba(0,0,0,0.2)] ring-1 ring-black/5 md:rounded-[44px] md:p-3"
    >
      {/* Top: result panel + overview */}
      <div className="grid gap-3 lg:grid-cols-[1.1fr_1fr]">
        <div className="min-h-[240px] overflow-hidden rounded-[22px] bg-[#f2f2f2] md:min-h-[340px] md:rounded-[34px] lg:min-h-[420px]">
          <ResultPanel s={s} />
        </div>

        <div className="flex flex-col p-4 md:p-6 lg:p-8">
          <p className="text-[14px] tracking-[-0.02em] text-black/55 md:text-[16px]">
            {s.service}
          </p>
          <h2 className="mt-2 text-[32px] font-medium leading-none tracking-[-0.05em] md:text-[46px]">
            {s.client}
          </h2>
          <p className="mt-5 text-[15px] leading-relaxed tracking-[-0.02em] text-black/80 md:text-[17px]">
            {s.summary}
          </p>

          <dl className="mt-6 grid grid-cols-2 gap-4 border-t border-black/10 pt-5 text-[14px] tracking-[-0.01em] md:mt-auto">
            <div>
              <dt className="text-black/45">Industry</dt>
              <dd className="mt-0.5 font-medium">{s.industry}</dd>
            </div>
            <div>
              <dt className="text-black/45">Timeline</dt>
              <dd className="mt-0.5 font-medium">{s.duration}</dd>
            </div>
            <div className="col-span-2">
              <dt className="text-black/45">Tools used</dt>
              <dd className="mt-2 flex flex-wrap gap-1.5">
                {s.stack.map((t) => (
                  <span key={t} className="rounded-full bg-neutral-100 px-3 py-1 text-[12px] font-medium text-neutral-700">
                    {t}
                  </span>
                ))}
              </dd>
            </div>
          </dl>
        </div>
      </div>

      {/* Detail: challenge, approach, results */}
      <div className="grid gap-10 px-4 pb-6 pt-10 md:px-8 md:pb-10 md:pt-14 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
        <div>
          <h3 className="text-[22px] font-medium tracking-[-0.04em] md:text-[26px]">
            The challenge
          </h3>
          <p className="mt-3 max-w-[46ch] text-[15px] leading-relaxed tracking-[-0.01em] text-black/70 md:text-[16px]">
            {s.challenge}
          </p>
        </div>

        <div>
          <h3 className="text-[22px] font-medium tracking-[-0.04em] md:text-[26px]">
            What we did
          </h3>
          <ul className="mt-4 space-y-5">
            {s.approach.map((a) => (
              <li key={a.title} className="flex gap-3.5">
                <span
                  className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-white"
                  style={{ background: ACCENT }}
                >
                  <Check size={14} aria-hidden="true" />
                </span>
                <div>
                  <p className="text-[16px] font-medium tracking-[-0.02em]">{a.title}</p>
                  <p className="mt-1 max-w-[56ch] text-[15px] leading-relaxed text-black/65">
                    {a.text}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Results */}
      <div className="mx-2 grid gap-px overflow-hidden rounded-[22px] bg-black/10 sm:grid-cols-3 md:mx-4 md:rounded-[28px]">
        {s.metrics.map((m) => (
          <div key={m.label} className="bg-[#f7f7f7] p-6 md:p-8">
            <p className="text-[34px] font-medium leading-none tracking-[-0.05em] md:text-[44px]">
              {m.value}
            </p>
            <p className="mt-2 text-[14px] tracking-[-0.02em] text-black/55">{m.label}</p>
          </div>
        ))}
      </div>

      {/* Quote */}
      <figure className="px-4 pb-6 pt-8 md:px-8 md:pb-9 md:pt-10">
        <blockquote className="max-w-[760px] text-[20px] font-medium leading-snug tracking-[-0.03em] md:text-[26px]">
          “{s.quote.text}”
        </blockquote>
        <figcaption className="mt-4 text-[14px] tracking-[-0.01em] text-black/55">
          {s.quote.name}, {s.quote.role}
        </figcaption>
      </figure>
    </motion.article>
  );
}

/* ------------------------------------------------------------------ */
/*  PAGE                                                               */
/* ------------------------------------------------------------------ */

export default function CaseStudiesPage() {
  return (
    <main className={`${sans.className} w-full bg-[#fafafa] text-[#0b0b0b]`}>
      {/* Hero */}
      <section className="mx-auto flex max-w-[860px] flex-col items-center px-5 pb-12 pt-36 text-center md:pb-16 md:pt-44">
        <h1 className="text-[36px] font-medium leading-[1.1] tracking-[-0.05em] sm:text-5xl md:text-[60px]">
          Proven Results Across
          <br />
          Cloud, Code And Customers
        </h1>
        <p className="mt-6 max-w-[620px] text-[16px] leading-relaxed tracking-[-0.02em] text-black/65 md:text-[18px]">
          Four projects where infrastructure, engineering and marketing helped
          businesses ship faster, stay online and grow. Each one covers the
          problem, what we built and what changed.
        </p>

        {/* Jump links */}
        <nav aria-label="Case studies" className="mt-9 flex flex-wrap justify-center gap-2">
          {STUDIES.map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              className="rounded-full bg-white px-5 py-2.5 text-[14px] font-medium tracking-[-0.02em] shadow-[6px_8px_18px_-10px_rgba(0,0,0,0.3)] ring-1 ring-black/5 transition-transform duration-300 hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black"
            >
              {s.client}
            </a>
          ))}
        </nav>
      </section>

      {/* Studies */}
      <section className="mx-auto flex max-w-[1040px] flex-col gap-10 px-4 pb-24 md:gap-16 md:px-8">
        {STUDIES.map((s) => (
          <StudySection key={s.id} s={s} />
        ))}
      </section>

      {/* CTA */}
      <section className="bg-black px-5 py-20 text-center text-white md:py-28">
        <h2 className="mx-auto max-w-[640px] text-[30px] font-medium leading-[1.1] tracking-[-0.05em] md:text-[46px]">
          Have a project like these in mind?
        </h2>
        <p className="mx-auto mt-5 max-w-[480px] text-[16px] tracking-[-0.02em] text-white/60">
          Tell us what you are trying to ship, fix or grow and we will reply
          with a plan.
        </p>
        <Link
          href="/contact"
          className="mt-9 inline-flex items-center gap-3 rounded-full bg-white px-7 py-4 text-[15px] font-medium tracking-[-0.02em] text-black transition-transform duration-300 hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
        >
          Book a demo
          <ArrowUpRight size={16} aria-hidden="true" />
        </Link>
      </section>
    </main>
  );
}