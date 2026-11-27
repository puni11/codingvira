"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, MoveRight, Sparkles } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Inter_Tight, Instrument_Serif } from "next/font/google";

const sans = Inter_Tight({ subsets: ["latin"], display: "swap" });
const serif = Instrument_Serif({ subsets: ["latin"], weight: "400", style: ["normal", "italic"], display: "swap" });

const services = [
  "Managed IT Services",
  "Web Development",
  "App Development",
  "Digital Marketing",
  "DevOps & Server Management",
];

// One slide per business line. Swap the image URLs for your own anytime.
const SLIDES = [
  {
    badge: "Your Technology & Growth Partner",
    line1: "We build. We manage.",
    line2: "You grow.",
    text: "From powerful websites and mobile apps to managed IT, DevOps and digital marketing — we bring technology, creativity and strategy together to move your business forward.",
    cta: "Let's Build Something",
    image:
      "https://images.unsplash.com/photo-1603201667141-5a2d4c673378",
  },
  {
    badge: "Web & App Development",
    line1: "Websites that convert.",
    line2: "Apps people keep.",
    text: "Custom websites and mobile apps designed around your customers and engineered to scale — from your first user to your millionth.",
    cta: "Start Your Project",
    image:
      "https://images.pexels.com/photos/7988079/pexels-photo-7988079.jpeg",
  },
  {
    badge: "Managed IT & DevOps",
    line1: "Servers that stay up.",
    line2: "Teams that sleep.",
    text: "24/7 monitoring, cloud hosting, CI/CD and server management — patched, backed up and watched, so downtime never reaches your customers.",
    cta: "Talk to an Engineer",
    image:
      "https://images.unsplash.com/photo-1702301357371-10007a80060a",
  },
  {
    badge: "Digital Marketing",
    line1: "Traffic is easy.",
    line2: "Customers are the goal.",
    text: "SEO, performance ads and content that reach the right people — and a funnel that turns attention into enquiries, sales and repeat business.",
    cta: "Grow My Business",
    image:
      "https://images.unsplash.com/photo-1542744173-8e7e53415bb0",
  },
];

const AUTOPLAY_MS = 7000;

export default function Hero() {
  const [index, setIndex] = useState(0);
  const reduce = useReducedMotion();
  const slide = SLIDES[index];

  // Auto-advance; the timer restarts whenever the slide changes (including manual clicks)
  useEffect(() => {
    if (reduce) return;
    const t = setTimeout(() => setIndex((i) => (i + 1) % SLIDES.length), AUTOPLAY_MS);
    return () => clearTimeout(t);
  }, [index, reduce]);

  return (
    <section className={`relative min-h-[100svh] w-full overflow-hidden bg-black text-white`}>
      {/* Background images (crossfade) */}
      <AnimatePresence initial={false}>
        <motion.div
          key={index}
          initial={{ opacity: 0, scale: 1.06 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.4, ease: "easeOut" }}
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url('${slide.image}')` }}
        />
      </AnimatePresence>

      <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/25 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/25 to-black/40" />

      {/* Content */}
      <div className="relative z-10 max-w-[1380px] mx-auto min-h-[100svh] px-5 md:px-10 flex flex-col justify-end">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-10 pt-36 pb-10 md:pb-14">
          {/* Left: badge, headline, copy */}
          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="max-w-[900px]"
            >
              <div className="inline-flex items-center gap-2 mb-6 text-[15px] font-semibold border-b">
                {slide.badge}
              </div>

              <h1 className="text-[36px] sm:text-4xl lg:text-[52px] xl:text-[64px] leading-[1.02] tracking-[-0.055em]">
                {slide.line1}
                <br />
                <span
                  className={`${serif.className} italic font-normal tracking-[-0.035em] text-[1.1em] leading-[0.95]`}
                >
                  {slide.line2}
                </span>
              </h1>

              <p className="text-white/80 text-base md:text-lg leading-6 max-w-[560px] mt-6">
                {slide.text}
              </p>
            </motion.div>
          </AnimatePresence>

          {/* Right: CTAs */}
          <div className="flex flex-wrap items-center gap-x-7 gap-y-4 shrink-0">
           

            <Link
              href="/contact-us"
              className="group flex items-center gap-5 bg-white text-[#17131f] pl-7 pr-2 py-2 rounded-full text-[15px] font-medium hover:bg-[#e4d8ff] transition-colors duration-300"
            >
              {slide.cta}
              <span className="w-11 h-11 rounded-full bg-[#17131f] text-white flex items-center justify-center group-hover:rotate-45 transition-transform duration-300">
                <ArrowUpRight size={19} />
              </span>
            </Link>
          </div>
        </div>

        {/* Bottom service strip */}
        <div className="border-t border-white/20 py-6">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <p className="text-white/55 text-sm shrink-0">Everything your business needs</p>
            <div className="flex flex-wrap gap-x-7 gap-y-2.5">
              {services.map((service) => (
                <div key={service} className="flex items-center gap-2 text-white/85 text-xs md:text-sm">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#a78bfa]" />
                  {service}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Slide indicators (right edge) */}
      <div className="hidden xl:flex absolute right-8 top-1/2 -translate-y-1/2 z-20 flex-col items-end gap-6">
        {SLIDES.map((s, i) => {
          const active = i === index;
          return (
            <button
              key={s.badge}
              onClick={() => setIndex(i)}
              aria-label={`Go to slide ${i + 1}: ${s.badge}`}
              aria-current={active}
              className={`flex items-center gap-3 text-xs font-semibold tracking-wider transition-colors ${
                active ? "text-white" : "text-white/45 hover:text-white/80"
              }`}
            >
              {String(i + 1).padStart(2, "0")}
              <span className={`h-px bg-current transition-all duration-500 ${active ? "w-9" : "w-4"}`} />
            </button>
          );
        })}
      </div>
    </section>
  );
}