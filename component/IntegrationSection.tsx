
"use client";

import React from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { Inter_Tight } from "next/font/google";

const sans = Inter_Tight({
  subsets: ["latin"],
  display: "swap",
});

/* -------------------------------------------------- */
/* CONTENT                                            */
/* -------------------------------------------------- */

const CONTENT = {
  heading: ["Great Technology, Built To", "Scale With Your Business"],

  text: "From cloud and DevOps to web, apps and AI, we work with proven tools to build, ship and run your product reliably.",

  cta: {
    label: "Explore Our Services",
    href: "/services",
  },
};

/* -------------------------------------------------- */
/* TECHNOLOGY SVG LOGOS                               */
/* -------------------------------------------------- */

const TECH = [
  {
    name: "AWS",
    slug: "amazonaws",
    color: "FF9900",
    bg: "#232F3E",
  },
  {
    name: "Microsoft Azure",
    slug: "microsoftazure",
    color: "0078D4",
    bg: "#E5F3FF",
  },
  {
    name: "Google Cloud",
    slug: "googlecloud",
    color: "4285F4",
    bg: "#F0F5FF",
  },
  {
    name: "Kubernetes",
    slug: "kubernetes",
    color: "FFFFFF",
    bg: "#326CE5",
  },
  {
    name: "Docker",
    slug: "docker",
    color: "FFFFFF",
    bg: "#2496ED",
  },
  {
    name: "Python",
    slug: "python",
    color: "FFD43B",
    bg: "#306998",
  },
  {
    name: "React",
    slug: "react",
    color: "61DAFB",
    bg: "#20232A",
  },
  {
    name: "Node.js",
    slug: "nodedotjs",
    color: "FFFFFF",
    bg: "#3C873A",
  },
  {
    name: "MongoDB",
    slug: "mongodb",
    color: "FFFFFF",
    bg: "#47A248",
  },
  {
    name: "Jenkins",
    slug: "jenkins",
    color: "FFFFFF",
    bg: "#D24939",
  },
  {
    name: "MySQL",
    slug: "mysql",
    color: "FFFFFF",
    bg: "#4479A1",
  },
  {
    name: "TensorFlow",
    slug: "tensorflow",
    color: "FFFFFF",
    bg: "#FF6F00",
  },
];

const DURATION = 35;

/* -------------------------------------------------- */
/* LOGO COMPONENT                                     */
/* -------------------------------------------------- */

function Logo({ tech }: { tech: (typeof TECH)[number] }) {
  return (
    <div className="shrink-0 px-3 md:px-4">
      <div
        title={tech.name}
        aria-label={tech.name}
        role="img"
        className="group flex h-[40px] w-[40px] items-center justify-center rounded-full border border-white/70 transition-all duration-300 hover:-translate-y-1 hover:scale-105  md:h-[48px] md:w-[48px]"
        style={{
          backgroundColor: tech.bg,
        }}
      >
        <img
          src={`https://cdn.simpleicons.org/${tech.slug}/${tech.color}`}
          alt={tech.name}
          width={24}
          height={24}
          loading="lazy"
          draggable={false}
          className="h-6 w-6 object-contain transition-transform duration-300 group-hover:scale-110 md:h-6 md:w-6"
        />
      </div>
    </div>
  );
}

/* -------------------------------------------------- */
/* MAIN SECTION                                       */
/* -------------------------------------------------- */

export default function IntegrationSection() {
  const reduce = useReducedMotion();

  return (
    <section
      className={`${sans.className} relative w-full overflow-hidden bg-[#fafafa] px-5 py-20 text-[#171225] md:py-28`}
    >
      {/* Background Glow */}
   

      {/* Main Content */}
      <div className="relative z-10 mx-auto flex max-w-[860px] flex-col items-center text-center">

        {/* Small Label */}
        <p className="relative mb-5 border-b pb-2 text-center text-[11px] font-medium uppercase tracking-[0.1em] text-black">
          Technologies We Work With
        </p>

        {/* Heading */}
        <h2 className="text-[34px] font-medium leading-[1.1] tracking-[-0.05em] sm:text-5xl md:text-[56px]">
          <span className="block text-[#24143F]">
            {CONTENT.heading[0]}
          </span>

          <span className="block bg-gradient-to-r from-[#6D28D9] via-[#8B5CF6] to-[#A78BFA] bg-clip-text text-transparent">
            {CONTENT.heading[1]}
          </span>
        </h2>

        {/* Description */}
        <p className="mt-7 max-w-[640px] text-[16px] leading-relaxed tracking-[-0.02em] text-[#171225]/65 md:text-[18px]">
          {CONTENT.text}
        </p>

        {/* CTA Button */}
      
      </div>

      {/* Technology Marquee */}
      <div
        className="relative mx-auto mt-8 max-w-[1000px] overflow-hidden md:mt-10"
        style={{
          WebkitMaskImage:
            "linear-gradient(to right, transparent, #000 12%, #000 88%, transparent)",
          maskImage:
            "linear-gradient(to right, transparent, #000 12%, #000 88%, transparent)",
        }}
      >
        <motion.div
          className="flex w-max"
          initial={{ x: "-50%" }}
          animate={
            reduce
              ? { x: "-25%" }
              : { x: ["-50%", "0%"] }
          }
          transition={
            reduce
              ? { duration: 0 }
              : {
                  duration: DURATION,
                  ease: "linear",
                  repeat: Infinity,
                }
          }
        >
          {[0, 1].map((half) => (
            <div
              key={half}
              className="flex shrink-0 items-center py-3"
              aria-hidden={half === 1 ? "true" : undefined}
            >
              {TECH.map((tech) => (
                <Logo
                  key={`${half}-${tech.name}`}
                  tech={tech}
                />
              ))}
            </div>
          ))}
        </motion.div>
      </div>
<div className="relative z-10 mx-auto flex max-w-[860px] flex-col items-center text-center mt-4">
        <Link
          href={CONTENT.cta.href}
          className="mt-6 rounded-full bg-[#000] px-7 py-5 text-[15px] font-medium tracking-[-0.02em] text-white shadow-lg shadow-gray-200/60 transition-all duration-300 hover:-translate-y-1 hover:bg-[#000] hover:shadow-xl hover:shadow-gray-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-violet-600"
        >
          {CONTENT.cta.label}
        </Link>
        </div>
    </section>
  );
}
