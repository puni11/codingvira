
"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Menu,
  X,
  ArrowUpRight,
  ChevronDown,
  Cloud,
  Server,
  Code2,
  Palette,
  Search,
  Share2,
  Megaphone,
  PenTool,
  BarChart3,
  BrainCircuit,
  Sparkles,
} from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { Inter_Tight } from "next/font/google";

const sans = Inter_Tight({ subsets: ["latin"], display: "swap" });

const SERVICES = [
  {
    label: "Cloud Consulting",
    description: "Cloud infrastructure, migration and optimisation.",
    href: "/services/cloud-consulting",
    Icon: Cloud,
  },
  {
    label: "Managed IT Services",
    description: "Reliable IT support and infrastructure management.",
    href: "/services/managed-it-services",
    Icon: Server,
  },
  {
    label: "Web Development",
    description: "Modern websites and scalable web applications.",
    href: "/services/web-development",
    Icon: Code2,
  },
  {
    label: "UI/UX Design",
    description: "Intuitive digital experiences and product design.",
    href: "/services/ui-ux",
    Icon: Palette,
  },
  {
    label: "SEO",
    description: "Improve search visibility and organic growth.",
    href: "/services/seo",
    Icon: Search,
  },
  {
    label: "Social Media Marketing",
    description: "Build your brand and engage your audience.",
    href: "/services/social-media-marketing",
    Icon: Share2,
  },
  {
    label: "Paid Advertising",
    description: "Performance campaigns built around business goals.",
    href: "/services/paid-advertising",
    Icon: Megaphone,
  },
  {
    label: "Content Marketing",
    description: "Strategic content that attracts and converts.",
    href: "/services/content-marketing",
    Icon: PenTool,
  },
  {
    label: "Data Analytics",
    description: "Turn business data into actionable insights.",
    href: "/services/data-analytics",
    Icon: BarChart3,
  },
  {
    label: "AI Integration",
    description: "Intelligent automation and AI-powered workflows.",
    href: "/services/ai-integration",
    Icon: BrainCircuit,
  },
];

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Contact Us", href: "/contact-us" },
];

function Logo() {
  return (
    <svg
      width="30"
      height="30"
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      <path d="M0 50L75 0V50L0 50Z" fill="#A78BFA" />
      <path d="M0 50L75 100V50L0 50Z" fill="#A78BFA" />
      <path d="M75 0V100L25 50L75 0Z" fill="#1e1b4b" opacity="0.4" />
      <path d="M0 50L75 0L50 50Z" fill="#A78BFA" />
      <path d="M0 50L75 100L50 50Z" fill="#A78BFA" />
      <path d="M75 0L75 100L50 50Z" fill="#4C1D95" />
    </svg>
  );
}

export default function Navbar() {
  const pathname = usePathname();

  const [open, setOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  const isServiceActive = pathname.startsWith("/services");

  useEffect(() => {
    setOpen(false);
    setServicesOpen(false);
  }, [pathname]);

 useEffect(() => {
  const handleEscape = (event: KeyboardEvent) => {
    if (event.key === "Escape") {
      setOpen(false);
      setServicesOpen(false);
    }
  };

  window.addEventListener("keydown", handleEscape);

  return () => {
    window.removeEventListener("keydown", handleEscape);
  };
}, []);

  return (
    <header
      className={`${sans.className} fixed inset-x-0 top-0 z-50 flex justify-center px-4 md:px-8 pointer-events-none`}
    >
      <motion.div
        initial={{ y: -70, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="relative w-full max-w-[1200px] rounded-b-[28px] bg-black text-white pointer-events-auto"
      >
        {/* Decorative corners */}
        <span
          className="absolute -left-5 top-0 h-5 w-5"
          style={{
            background:
              "radial-gradient(circle at 0 100%, transparent 19.5px, #000 20px)",
          }}
        />

        <span
          className="absolute -right-5 top-0 h-5 w-5"
          style={{
            background:
              "radial-gradient(circle at 100% 100%, transparent 19.5px, #000 20px)",
          }}
        />

        {/* Main navbar */}
        <div className="relative flex h-[66px] items-center justify-between px-4 md:px-6">

          <Link
            href="/"
            className="flex shrink-0 items-center gap-1"
            onClick={() => setOpen(false)}
          >
            <Logo />
            <span className="text-[17px] font-semibold tracking-tight">
              CodeVira{" "}
              <span className="font-normal text-white/60">Labs</span>
            </span>
          </Link>

          {/* Desktop navigation */}
          <nav className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-8 lg:flex">
            {NAV_LINKS.slice(0, 1).map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`text-[13px] font-semibold transition-colors ${
                  pathname === item.href
                    ? "text-white"
                    : "text-white/55 hover:text-white"
                }`}
              >
                {item.label}
              </Link>
            ))}

            <Link
              href="/about"
              className={`text-[13px] font-semibold transition-colors ${
                pathname === "/about"
                  ? "text-white"
                  : "text-white/55 hover:text-white"
              }`}
            >
              About
            </Link>

            {/* Mega menu trigger and panel share hover area */}
            <div
              className="static"
              onMouseEnter={() => setServicesOpen(true)}
              onMouseLeave={() => setServicesOpen(false)}
            >
              <button
                type="button"
                onClick={() => setServicesOpen((value) => !value)}
                aria-expanded={servicesOpen}
                className={`flex items-center gap-1.5 py-6 text-[13px] font-semibold transition-colors ${
                  isServiceActive
                    ? "text-white"
                    : "text-white/55 hover:text-white"
                }`}
              >
                Services
                <ChevronDown
                  size={14}
                  className={`transition-transform duration-200 ${
                    servicesOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              <AnimatePresence>
                {servicesOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 12, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.99 }}
                    transition={{ duration: 0.2, ease: "easeOut" }}
                    className="absolute left-1/2 top-full z-50 w-[min(920px,calc(100vw-48px))] -translate-x-1/2 pt-3"
                  >
                    <div className="grid grid-cols-[270px_1fr] overflow-hidden rounded-[22px] border border-white/10 bg-[#111111] shadow-[0_25px_80px_rgba(0,0,0,0.5)]">

                      {/* Left featured panel */}
                      <div className="relative flex flex-col justify-between overflow-hidden bg-[#19152b] p-7">
                        <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-violet-500/20 blur-3xl" />
                        <div className="absolute -bottom-20 -left-10 h-48 w-48 rounded-full bg-blue-500/10 blur-3xl" />

                        <div className="relative">

                          <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-violet-300">
                            What we do
                          </p>

                          <h3 className="text-[27px] font-medium leading-[1.15] tracking-tight text-white">
                            Technology that moves your business forward.
                          </h3>

                          <p className="mt-4 text-[13px] leading-6 text-white/50">
                            From building digital products to growing your
                            business, we bring technology and strategy together.
                          </p>
                        </div>

                        <div className="relative mt-10">
                          <Link
                            href="/services"
                            onClick={() => setServicesOpen(false)}
                            className="group flex items-center justify-between border-b border-white/20 pb-3 text-[13px] font-semibold text-white transition-colors hover:text-violet-300"
                          >
                            Explore all services
                            <ArrowUpRight
                              size={17}
                              className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                            />
                          </Link>

                          <p className="mt-5 text-[10px] tracking-wide text-white/30">
                            CODEVIRA LABS · DIGITAL SOLUTIONS
                          </p>
                        </div>
                      </div>

                      {/* Right services grid */}
                      <div className="p-6">
                        <div className="mb-5 flex items-center justify-between">
                          <div>
                            <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-white/35">
                              Explore our expertise
                            </p>
                            <h3 className="mt-1 text-lg font-medium text-white">
                              Our Services
                            </h3>
                          </div>

                          <span className="rounded-full border border-white/10 px-3 py-1 text-[10px] text-white/40">
                            10 Solutions
                          </span>
                        </div>

                        <div className="grid grid-cols-2 gap-2">
                          {SERVICES.map((service) => {
                            const Icon = service.Icon;
                            const active = pathname === service.href;

                            return (
                              <Link
                                key={service.href}
                                href={service.href}
                                onClick={() => setServicesOpen(false)}
                                className={`group flex gap-3 rounded-xl border p-3 transition-all duration-200 ${
                                  active
                                    ? "border-violet-400/30 bg-violet-400/10"
                                    : "border-transparent hover:border-white/10 hover:bg-white/[0.06]"
                                }`}
                              >
                                <span
                                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg transition-colors ${
                                    active
                                      ? "bg-violet-400/20 text-violet-300"
                                      : "bg-white/[0.07] text-white/60 group-hover:bg-violet-400/15 group-hover:text-violet-300"
                                  }`}
                                >
                                  <Icon size={17} strokeWidth={1.7} />
                                </span>

                                <span className="min-w-0 flex-1">
                                  <span
                                    className={`block text-[12px] font-semibold ${
                                      active
                                        ? "text-violet-200"
                                        : "text-white/85 group-hover:text-white"
                                    }`}
                                  >
                                    {service.label}
                                  </span>

                                  <span className="mt-1 block text-[10px] leading-[1.5] text-white/35">
                                    {service.description}
                                  </span>
                                </span>

                                <ArrowUpRight
                                  size={13}
                                  className="mt-0.5 shrink-0 text-white/20 opacity-0 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-violet-300 group-hover:opacity-100"
                                />
                              </Link>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <Link
              href="/contact-us"
              className={`text-[13px] font-semibold transition-colors ${
                pathname === "/contact-us"
                  ? "text-white"
                  : "text-white/55 hover:text-white"
              }`}
            >
              Contact Us
            </Link>
          </nav>

          {/* Desktop CTA */}
          <Link
            href="/contact-us"
            className="group hidden h-9 shrink-0 items-center gap-1.5 rounded-[10px] bg-white px-4 text-[13px] font-semibold text-black transition-colors hover:bg-[#e4d8ff] lg:flex"
          >
            Let's Talk
            <ArrowUpRight
              size={15}
              className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </Link>

          {/* Mobile toggle */}
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-label={open ? "Close navigation" : "Open navigation"}
            aria-expanded={open}
            className="flex h-10 w-10 items-center justify-center text-white/70 hover:text-white lg:hidden"
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {/* Mobile navigation */}
        <AnimatePresence initial={false}>
          {open && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="overflow-hidden lg:hidden"
            >
              <div className="px-5 pb-5 pt-2">
                <Link
                  href="/"
                  onClick={() => setOpen(false)}
                  className="block py-3 text-[22px] font-medium text-white/70"
                >
                  Home
                </Link>

                <Link
                  href="/about"
                  onClick={() => setOpen(false)}
                  className="block py-3 text-[22px] font-medium text-white/70"
                >
                  About
                </Link>

                {/* Mobile services accordion */}
                <div className="border-y border-white/10">
                  <button
                    type="button"
                    onClick={() => setServicesOpen((value) => !value)}
                    aria-expanded={servicesOpen}
                    className="flex w-full items-center justify-between py-4 text-[22px] font-medium text-white"
                  >
                    Services
                    <ChevronDown
                      size={20}
                      className={`transition-transform ${
                        servicesOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {servicesOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden"
                      >
                        <div className="grid grid-cols-1 gap-1 pb-4">
                          {SERVICES.map((service) => {
                            const Icon = service.Icon;
                            const active = pathname === service.href;

                            return (
                              <Link
                                key={service.href}
                                href={service.href}
                                onClick={() => setOpen(false)}
                                className={`flex items-center gap-3 rounded-xl p-3 ${
                                  active
                                    ? "bg-violet-400/10 text-violet-200"
                                    : "text-white/65 hover:bg-white/5"
                                }`}
                              >
                                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/[0.07]">
                                  <Icon size={17} />
                                </span>

                                <span className="flex-1">
                                  <span className="block text-sm font-medium">
                                    {service.label}
                                  </span>
                                  <span className="mt-0.5 block text-[11px] text-white/35">
                                    {service.description}
                                  </span>
                                </span>

                                <ArrowUpRight size={15} />
                              </Link>
                            );
                          })}
                        </div>

                        <Link
                          href="/services"
                          onClick={() => setOpen(false)}
                          className="mb-4 flex items-center justify-between border-t border-white/10 py-4 text-sm font-semibold text-white"
                        >
                          View All Services
                          <ArrowUpRight size={16} />
                        </Link>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                <Link
                  href="/contact-us"
                  onClick={() => setOpen(false)}
                  className="block py-4 text-[22px] font-medium text-white/70"
                >
                  Contact Us
                </Link>
              </div>

              <div className="px-3 pb-3">
                <Link
                  href="/contact-us"
                  onClick={() => setOpen(false)}
                  className="flex h-11 items-center justify-center gap-2 rounded-[10px] bg-white text-sm font-semibold text-black"
                >
                  Let's Talk
                  <ArrowUpRight size={16} />
                </Link>

                <p className="mb-1 mt-3 text-center text-xs text-white/35">
                  CodeVira Labs — Technology that moves business forward.
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </header>
  );
}
