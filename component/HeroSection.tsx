"use client";

import React, { useState } from "react";
import Link from "next/link";
import { MonitorCloud, Sparkles, Star } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { Inter_Tight } from "next/font/google";

const sans = Inter_Tight({ subsets: ["latin"], display: "swap" });

/* ------------------------------------------------------------------ */
/*  CONTENT — edit everything here                                     */
/* ------------------------------------------------------------------ */

const CONTENT = {
  badge: "Your Technology & Growth Partner",
  heading: ["We Build. We Manage.", "You Grow."],
  text: "From powerful websites and mobile apps to managed IT, DevOps and digital marketing, we bring technology, creativity and strategy together to move your business forward.",
  rating: { score: "5.0", label: "49+ Reviews" }, // replace with your real numbers
  primary: { label: "Book a Free 30-Min Call", href: "/contact-us" },
  secondary: {
    label: "Chat on WhatsApp",
    href: "https://wa.me/919782321210", // replace with your number
  },
};

const VIDEO_SRC =
  "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260815_034306_229eccbe-fd8f-40fb-8002-9868ef2bb1a8.mp4";
const POSTER_SRC =
  "https://cdn.prod.website-files.com/67449b182ce17a6b86b1d726/6afc0b80e7f3e3e0b9fc12c1_orbix-hero-poster.avif";

/* ------------------------------------------------------------------ */

export default function Hero() {
  const reduce = useReducedMotion();
  const [videoFailed, setVideoFailed] = useState(false);

  // Staggered entrance, skipped when the visitor prefers reduced motion
  const rise = (i) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 24 },
          animate: { opacity: 1, y: 0 },
          transition: {
            duration: 0.7,
            delay: 0.1 + i * 0.1,
            ease: [0.22, 1, 0.36, 1],
          },
        };

  return (
    <section
      className={`${sans.className} relative isolate flex min-h-[100svh] w-full flex-col items-center overflow-hidden bg-[#dfe8f2] text-[#0b0b0b]`}
    >
      {/* Poster image: shows while the video loads, and stays if it fails */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-20 bg-cover bg-bottom"
        style={{ backgroundImage: `url('${POSTER_SRC}')` }}
      />

      {/* Showreel video */}
      {!videoFailed && !reduce && (
        <video
          className="absolute inset-0 -z-10 h-full w-full object-cover object-bottom"
          src={VIDEO_SRC}
          poster={POSTER_SRC}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          aria-hidden="true"
          onError={() => setVideoFailed(true)}
        />
      )}

      {/* Soft veil keeps the dark text readable over bright frames */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-[5] bg-gradient-to-b from-white/30 via-white/5 to-transparent"
      />

      {/* Content */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1100px] flex-col items-center px-5 pt-[18vh] text-center md:px-10 md:pt-[16vh]">
        {/* Badge */}
        <motion.div
          {...rise(0)}
          className="inline-flex items-center gap-3  px-5 py-3 text-[14px] border-b md:text-[15px]"
        >
          <MonitorCloud size={18} strokeWidth={1.5} />
          {CONTENT.badge}
        </motion.div>

        {/* Heading */}
        <motion.h1
          {...rise(1)}
          className="mt-8 text-[38px] font-medium leading-[1.05] tracking-[-0.055em] sm:text-5xl md:text-6xl lg:text-[72px]"
        >
          {CONTENT.heading[0]}
          <br />
          {CONTENT.heading[1]}
        </motion.h1>

        {/* Description */}
        <motion.p
          {...rise(2)}
          className="mt-8 max-w-[720px] text-[15px] leading-relaxed tracking-[-0.02em] text-[#0b0b0b]/85 md:text-[17px]"
        >
          {CONTENT.text}
        </motion.p>

        {/* Rating */}
        <motion.div
          {...rise(3)}
          className="mt-10 flex items-center gap-3"
          aria-label={`Rated ${CONTENT.rating.score} out of 5, ${CONTENT.rating.label}`}
        >
          <span className="text-[34px] font-medium leading-none tracking-[-0.04em]">
            {CONTENT.rating.score}
          </span>
          <div className="text-left">
            <div className="flex gap-0.5 text-[#edc038]">
              {[0, 1, 2, 3, 4].map((i) => (
                <Star key={i} size={15} fill="currentColor" strokeWidth={0} />
              ))}
            </div>
            <p className="mt-0.5 text-[13px] text-[#0b0b0b]/70">
              {CONTENT.rating.label}
            </p>
          </div>
        </motion.div>

        {/* Buttons */}
        <motion.div
          {...rise(4)}
          className="mt-9 flex flex-wrap items-center justify-center gap-4"
        >
          <Link
            href={CONTENT.primary.href}
            className="rounded-full bg-black px-7 py-4 text-[15px] font-medium tracking-[-0.02em] text-white shadow-[12px_14px_24px_-10px_rgba(0,0,0,0.35)] transition-transform duration-300 hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black"
          >
            {CONTENT.primary.label}
          </Link>

          <a
            href={CONTENT.secondary.href}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-violet-500 px-7 py-4 text-[15px] font-medium tracking-[-0.02em] text-[#fff] shadow-[12px_14px_24px_-10px_rgba(0,0,0,0.25)] transition-transform duration-300 hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black"
          >
            {CONTENT.secondary.label}
          </a>
        </motion.div>
      </div>
    </section>
  );
}