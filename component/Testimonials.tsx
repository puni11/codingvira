"use client";

import React, { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight, Star } from "lucide-react";
import { Inter_Tight } from "next/font/google";

const sans = Inter_Tight({ subsets: ["latin"], display: "swap" });

/* ------------------------------------------------------------------ */
/*  CONTENT                                                            */
/* ------------------------------------------------------------------ */

type Testimonial = {
  id: number;
  name: string;
  role: string;
  text: string;
  rating: string;
  /** Optional photo. Without it, an initial circle is shown */
  img?: string;
  /** Two proof points shown at the bottom of the card */
  stats: [{ value: string; label: string }, { value: string; label: string }];
};

const HEADING = ["Real Infrastructure.", "Real Results."];

// Stats are drawn from each quote. Replace them with your exact figures.
const TESTIMONIALS: Testimonial[] = [
  {
    id: 1,
    name: "James Carter",
    role: "CTO, FinTech Global",
    text: "We were struggling with AWS costs and downtime. NextMSP optimized our entire cloud infrastructure, reducing our monthly bill by 40% while hitting 99.99% uptime.",
    rating: "5/5",
    stats: [
      { value: "40%", label: "Lower monthly cloud bill" },
      { value: "99.99%", label: "Uptime achieved" },
    ],
  },
  {
    id: 2,
    name: "Sarah Jenkins",
    role: "Director of Operations",
    text: "The 24/7 SOC team is our safety net. They detected and neutralized a ransomware attempt at 3 AM on a Sunday before it even touched our endpoints.",
    rating: "5/5",
    stats: [
      { value: "24/7", label: "SOC coverage" },
      { value: "0", label: "Endpoints affected" },
    ],
  },
  {
    id: 3,
    name: "Michael Chen",
    role: "Founder, ScaleUp Inc.",
    text: "Scaling from 20 to 200 employees was seamless. Your team handled all the device procurement, onboarding, and identity management perfectly.",
    rating: "5/5",
    stats: [
      { value: "20 → 200", label: "Employees onboarded" },
      { value: "10x", label: "Team growth supported" },
    ],
  },
  {
    id: 4,
    name: "Emily Davis",
    role: "Compliance Officer",
    text: "Achieving SOC2 compliance seemed impossible until we brought you on. The automated reporting and security controls made the audit a breeze.",
    rating: "5/5",
    stats: [
      { value: "SOC 2", label: "Compliance achieved" },
      { value: "Automated", label: "Audit reporting" },
    ],
  },
  {
    id: 5,
    name: "David Wilson",
    role: "VP of Engineering",
    text: "It feels like having an in-house enterprise IT team for a fraction of the cost. The response time on tickets is consistently under 15 minutes.",
    rating: "5/5",
    stats: [
      { value: "< 15 min", label: "Ticket response time" },
      { value: "Fraction", label: "Of the in-house cost" },
    ],
  },
];

const AUTOPLAY_MS = 7000;
const AVATAR_COLORS = ["#4a9bd1", "#6d4bd8", "#3b4fe0", "#1a8fc9", "#2f7f6f"];

/* ------------------------------------------------------------------ */

export default function Testimonials() {
  const reduce = useReducedMotion();
  const [[index, dir], setState] = useState<[number, number]>([0, 1]);
  const [paused, setPaused] = useState(false);

  const total = TESTIMONIALS.length;
  const item = TESTIMONIALS[index];

  const go = useCallback(
    (step: number) =>
      setState(([i]) => [(i + step + total) % total, step > 0 ? 1 : -1]),
    [total]
  );

  // Auto-advance. Pauses on hover/focus and when reduced motion is on.
  useEffect(() => {
    if (paused || reduce) return;
    const t = setTimeout(() => go(1), AUTOPLAY_MS);
    return () => clearTimeout(t);
  }, [index, paused, reduce, go]);

  const arrow =
    "flex h-14 w-14 items-center justify-center rounded-full bg-white text-black shadow-[0_10px_30px_-10px_rgba(0,0,0,0.25)] ring-1 ring-black/5 transition-transform duration-300 hover:scale-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black md:h-[82px] md:w-[82px]";

  return (
    <section
      className={`${sans.className} w-full overflow-hidden bg-[#fafafa] px-5 py-20 text-[#0b0b0b] md:px-10 md:py-28`}
    >
      <h2 className="mx-auto text-center text-[34px] font-medium leading-[1.1] tracking-[-0.05em] sm:text-5xl md:text-[56px]">
        {HEADING[0]}
        <br />
        {HEADING[1]}
      </h2>

      <div
        className="relative mx-auto mt-12 max-w-[1220px] md:mt-20"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocus={() => setPaused(true)}
        onBlur={() => setPaused(false)}
        role="region"
        aria-roledescription="carousel"
        aria-label="Client testimonials"
      >
        {/* Card */}
        <div className="relative min-h-[560px] overflow-hidden rounded-[32px] bg-white md:min-h-[570px] md:rounded-[48px]">
          <AnimatePresence mode="wait" initial={false} custom={dir}>
            <motion.div
              key={item.id}
              custom={dir}
              initial={reduce ? false : { opacity: 0, x: dir * 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={reduce ? undefined : { opacity: 0, x: dir * -40 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="flex h-full min-h-[560px] flex-col justify-between px-6 py-8 md:min-h-[570px] md:px-[74px] md:py-[64px]"
              aria-live="polite"
            >
              {/* Top: person + rating */}
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  {item.img ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={item.img}
                      alt={item.name}
                      className="h-14 w-14 rounded-full object-cover md:h-16 md:w-16"
                    />
                  ) : (
                    <span
                      aria-hidden="true"
                      className="flex h-14 w-14 items-center justify-center rounded-full text-[26px] font-medium text-white md:h-16 md:w-16 md:text-[30px]"
                      style={{ background: AVATAR_COLORS[index % AVATAR_COLORS.length] }}
                    >
                      {item.name.charAt(0)}
                    </span>
                  )}
                  <div>
                    <p className="text-[17px] font-medium leading-tight tracking-[-0.03em]">
                      {item.name}
                    </p>
                    <p className="mt-1 text-[15px] tracking-[-0.02em] text-black/55">
                      {item.role}
                    </p>
                  </div>
                </div>

                <div
                  className="flex items-center gap-3"
                  aria-label={`Rated ${item.rating}`}
                >
                  <span className="text-[16px] tracking-[-0.02em]">
                    {item.rating}
                  </span>
                  <div className="flex gap-1 text-[#f4722b]">
                    {[0, 1, 2, 3, 4].map((i) => (
                      <Star key={i} size={19} fill="currentColor" strokeWidth={0} />
                    ))}
                  </div>
                </div>
              </div>

              {/* Quote */}
              <blockquote className="my-8 text-[22px] font-normal leading-[1.5] tracking-[-0.035em] md:my-10 md:max-w-[1000px] md:text-[34px]">
                “{item.text}”
              </blockquote>

              {/* Stats */}
              <div className="grid grid-cols-2">
                {item.stats.map((s, i) => (
                  <div
                    key={s.label}
                    className={i === 1 ? "border-l border-black/10 pl-5 md:pl-10" : "pr-4"}
                  >
                    <p className="text-[28px] font-medium leading-none tracking-[-0.05em] sm:text-[40px] md:text-[56px]">
                      {s.value}
                    </p>
                    <p className="mt-2.5 text-[13px] tracking-[-0.02em] text-black/60 md:mt-4 md:text-[16px]">
                      {s.label}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Arrows: overlap the card edges on desktop */}
        <button
          type="button"
          onClick={() => go(-1)}
          aria-label="Previous testimonial"
          className={`${arrow} absolute left-0 top-1/2 hidden -translate-x-1/2 -translate-y-1/2 md:flex`}
        >
          <ArrowLeft size={22} strokeWidth={1.5} />
        </button>
        <button
          type="button"
          onClick={() => go(1)}
          aria-label="Next testimonial"
          className={`${arrow} absolute right-0 top-1/2 hidden -translate-y-1/2 translate-x-1/2 md:flex`}
        >
          <ArrowRight size={22} strokeWidth={1.5} />
        </button>

        {/* Mobile controls */}
        <div className="mt-6 flex items-center justify-center gap-4 md:hidden">
          <button
            type="button"
            onClick={() => go(-1)}
            aria-label="Previous testimonial"
            className={arrow}
          >
            <ArrowLeft size={20} strokeWidth={1.5} />
          </button>
          <button
            type="button"
            onClick={() => go(1)}
            aria-label="Next testimonial"
            className={arrow}
          >
            <ArrowRight size={20} strokeWidth={1.5} />
          </button>
        </div>
      </div>

      {/* Progress dots */}
      <div className="mt-8 flex justify-center gap-2">
        {TESTIMONIALS.map((t, i) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setState([i, i > index ? 1 : -1])}
            aria-label={`Show testimonial ${i + 1}`}
            aria-current={i === index}
            className={`h-1.5 rounded-full transition-all duration-300 ${
              i === index ? "w-8 bg-black" : "w-2 bg-black/20 hover:bg-black/40"
            }`}
          />
        ))}
      </div>
    </section>
  );
}