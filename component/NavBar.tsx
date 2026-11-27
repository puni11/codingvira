"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { Inter_Tight } from "next/font/google";

const sans = Inter_Tight({ subsets: ["latin"], display: "swap" });

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Our Services", href: "/services" },
  { label: "Verify Certificate", href: "/verify-certificate" },
  { label: "Contact Us", href: "/contact-us" },
];

function Logo() {
  return (
    <svg width="30" height="30" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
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
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  // Close on route change + Escape
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <header className={`${sans.className} fixed top-0 inset-x-0 z-50 flex justify-center px-8 pointer-events-none`}>
      <motion.div
        initial={{ y: -70, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-auto relative w-full max-w-[1040px] bg-black text-white rounded-b-[28px]"
      >
        {/* Inverted corner shoulders (the "notch" flare) */}
        <span
          aria-hidden
          className="absolute top-0 -left-5 w-5 h-5"
          style={{ background: "radial-gradient(circle at 0 100%, transparent 19.5px, #000 20px)" }}
        />
        <span
          aria-hidden
          className="absolute top-0 -right-5 w-5 h-5"
          style={{ background: "radial-gradient(circle at 100% 100%, transparent 19.5px, #000 20px)" }}
        />

        {/* Bar */}
        <div className="h-[58px] pl-4 pr-3 flex items-center">
          <Link href="/" className="flex items-center gap-0.5" onClick={() => setOpen(false)}>
            <Logo />
            <span className="text-[17px] font-semibold tracking-tight">
              CodeVira <span className="font-normal text-white/60">Labs</span>
            </span>
          </Link>

          {/* Desktop links */}
          <nav className="hidden lg:flex items-center gap-7 ml-9">
            {NAV_LINKS.map((link) => {
              const active = pathname === link.href;
              return (
                <Link
                  key={link.label}
                  href={link.href}
                  className={`text-[13px] font-semibold transition-colors duration-200 ${
                    active ? "text-white" : "text-white/55 hover:text-white"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex-1" />

          {/* Desktop CTA */}
          <Link
            href="/contact-us"
            className="hidden lg:flex group items-center gap-1.5 bg-white text-black rounded-[10px] px-4 h-9 text-[13px] font-semibold hover:bg-[#e4d8ff] transition-colors duration-200"
          >
            {"Let's Talk"}
            <ArrowUpRight size={15} className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>

          {/* Mobile toggle */}
          <button
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close navigation" : "Open navigation"}
            aria-expanded={open}
            className="lg:hidden w-10 h-10 flex items-center justify-center text-white/60 hover:text-white transition-colors"
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {/* Mobile panel — expands out of the notch */}
        <AnimatePresence initial={false}>
          {open && (
            <motion.div
              key="panel"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="lg:hidden overflow-hidden"
            >
              <div className="px-6 pt-5 pb-4">
                <nav className="flex flex-col">
                  {NAV_LINKS.map((link, i) => {
                    const active = pathname === link.href;
                    return (
                      <motion.div
                        key={link.label}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.08 + i * 0.05 }}
                      >
                        <Link
                          href={link.href}
                          onClick={() => setOpen(false)}
                          className={`block py-3.5 text-[26px] font-medium tracking-tight transition-colors ${
                            active ? "text-white" : "text-white/50 hover:text-white"
                          }`}
                        >
                          {link.label}
                        </Link>
                      </motion.div>
                    );
                  })}
                </nav>
              </div>

              <div className="px-3 pb-3">
                <Link
                  href="/contact-us"
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-center gap-1.5 bg-white text-black rounded-[10px] h-11 text-sm font-semibold"
                >
                  {"Let's Talk"} <ArrowUpRight size={16} />
                </Link>
                <p className="text-center text-white/35 text-xs mt-3 mb-1">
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