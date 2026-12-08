"use client";

import React, { useEffect, useId, useState } from "react";
import Link from "next/link";
import { MapPin, Mail, Phone, Loader2, Check } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Inter_Tight } from "next/font/google";

const sans = Inter_Tight({ subsets: ["latin"], display: "swap" });
const ACCENT = "#3b5bff";

/* Dark mode: uses Tailwind `dark:` variants.
   - Tailwind v4 / v3 default: follows the visitor's system theme.
   - To switch by a class instead (e.g. a theme toggle), add to your CSS:
       v4:  @custom-variant dark (&:where(.dark, .dark *));
       v3:  darkMode: "class" in tailwind.config                        */

const focusRing =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black dark:focus-visible:outline-white";

const fieldClass =
  "w-full rounded-2xl border border-black/10 bg-white px-4 py-3.5 text-[15px] tracking-[-0.01em] text-black placeholder:text-black/35 transition-colors focus:border-black focus:outline-none focus:ring-1 focus:ring-black dark:border-white/10 dark:bg-[#1a1a1a] dark:text-white dark:placeholder:text-white/35 dark:focus:border-white dark:focus:ring-white";

type FormData = {
  name: string;
  phone: string;
  email: string;
  subject: string;
  message: string;
};

const EMPTY: FormData = { name: "", phone: "", email: "", subject: "", message: "" };

const INFO = [
  {
    icon: <MapPin size={20} aria-hidden="true" />,
    title: "Our address",
    detail: "66/188, Heera path, Sanganer, Mansarovar, Jaipur – 302020, Rajasthan",
  },
  {
    icon: <Mail size={20} aria-hidden="true" />,
    title: "Email us",
    detail: "info@codevira.com",
    href: "mailto:info@codevira.com",
  },
  {
    icon: <Phone size={20} aria-hidden="true" />,
    title: "Call us",
    detail: "+91 97823 21210",
    href: "tel:+919782321210",
  },
];

function Field({
  label,
  value,
  onChange,
  type = "text",
  placeholder,
  required,
  autoComplete,
  rows,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
  placeholder: string;
  required?: boolean;
  autoComplete?: string;
  rows?: number;
}) {
  const id = useId();
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="text-[14px] font-medium tracking-[-0.01em]">
        {label}
      </label>
      {rows ? (
        <textarea
          id={id}
          rows={rows}
          required={required}
          value={value}
          placeholder={placeholder}
          onChange={(e) => onChange(e.target.value)}
          className={`${fieldClass} resize-none`}
        />
      ) : (
        <input
          id={id}
          type={type}
          required={required}
          value={value}
          placeholder={placeholder}
          autoComplete={autoComplete}
          onChange={(e) => onChange(e.target.value)}
          className={fieldClass}
        />
      )}
    </div>
  );
}

const ContactSection = () => {
  const [formStatus, setFormStatus] = useState<"idle" | "loading" | "success">("idle");
  const [error, setError] = useState("");
  const [formData, setFormData] = useState<FormData>(EMPTY);

  const set = (key: keyof FormData) => (v: string) =>
    setFormData((d) => ({ ...d, [key]: v }));

  // The services page links here with ?service=... so prefill the subject.
  useEffect(() => {
    const service = new URLSearchParams(window.location.search).get("service");
    if (service) {
      setFormData((d) => (d.subject ? d : { ...d, subject: `Enquiry about ${service}` }));
    }
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (formStatus !== "idle") return;

    // Frontend validation
    if (formData.name.trim().length < 2) return setError("Name must be at least 2 characters");
    if (!/\S+@\S+\.\S+/.test(formData.email)) return setError("Enter a valid email address");
    if (formData.message.trim().length < 10)
      return setError("Message must be at least 10 characters");

    setError("");
    setFormStatus("loading");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        setError(data.error ?? "Something went wrong. Please try again.");
        setFormStatus("idle");
        return;
      }

      setFormStatus("success");
      setFormData(EMPTY);
      setTimeout(() => setFormStatus("idle"), 3000);
    } catch {
      setError("Network error. Check your connection and try again.");
      setFormStatus("idle");
    }
  };

  const motionProps = {
    initial: { opacity: 0, y: 15 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -15 },
    transition: { duration: 0.2 },
  };

  return (
    <section
      className={`${sans.className} w-full bg-[#fafafa] px-4 pb-24 pt-36 text-[#0b0b0b] md:px-8 md:pt-44 dark:bg-[#0b0b0b] dark:text-white`}
    >
      <div className="mx-auto max-w-[1168px]">
        {/* Header */}
        <div className="mx-auto mb-14 max-w-[680px] text-center md:mb-20">
          <h1 className="text-[36px] font-medium leading-[1.1] tracking-[-0.05em] sm:text-5xl md:text-[56px]">
            Reach out to our support
            <br />
            team for help.
          </h1>
          <p className="mt-6 text-[16px] leading-relaxed tracking-[-0.02em] text-black/65 md:text-[18px] dark:text-white/65">
            Whether you have a question, need technical assistance, or just want
            some guidance, our support team is here to help. We&apos;re
            available around the clock.
          </p>
        </div>

        <div className="grid items-start gap-6 lg:grid-cols-12">
          {/* Info cards */}
          <ul className="flex flex-col gap-4 lg:col-span-4">
            {INFO.map((c) => (
              <li
                key={c.title}
                className="flex gap-4 rounded-[28px] bg-white p-6 shadow-[0_30px_80px_-30px_rgba(0,0,0,0.2)] ring-1 ring-black/5 dark:bg-[#141414] dark:shadow-none dark:ring-white/10"
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-black text-white dark:bg-white dark:text-black">
                  {c.icon}
                </span>
                <div className="min-w-0">
                  <h2 className="text-[18px] font-medium tracking-[-0.03em]">{c.title}</h2>
                  {c.href ? (
                    <a
                      href={c.href}
                      className={`mt-1 block break-words text-[15px] leading-relaxed text-black/65 underline-offset-4 hover:underline dark:text-white/65 ${focusRing}`}
                    >
                      {c.detail}
                    </a>
                  ) : (
                    <p className="mt-1 text-[15px] leading-relaxed text-black/65 dark:text-white/65">
                      {c.detail}
                    </p>
                  )}
                </div>
              </li>
            ))}
            <li className="px-2 pt-2 text-[14px] leading-relaxed text-black/55 dark:text-white/55">
              We reply to every message within one business day.
            </li>
          </ul>

          {/* Form */}
          <div className="rounded-[28px] bg-white p-6 shadow-[0_30px_80px_-30px_rgba(0,0,0,0.2)] ring-1 ring-black/5 md:rounded-[36px] md:p-10 lg:col-span-8 dark:bg-[#141414] dark:shadow-none dark:ring-white/10">
            <form className="space-y-6" onSubmit={handleSubmit} noValidate>
              <div className="grid gap-6 md:grid-cols-2">
                <Field
                  label="Your name"
                  placeholder="Enter your name"
                  autoComplete="name"
                  required
                  value={formData.name}
                  onChange={set("name")}
                />
                <Field
                  label="Your number"
                  placeholder="Enter your number"
                  type="tel"
                  autoComplete="tel"
                  required
                  value={formData.phone}
                  onChange={set("phone")}
                />
              </div>

              <Field
                label="Email address"
                placeholder="Enter your email"
                type="email"
                autoComplete="email"
                required
                value={formData.email}
                onChange={set("email")}
              />
              <Field
                label="Subject"
                placeholder="What is this about?"
                value={formData.subject}
                onChange={set("subject")}
              />
              <Field
                label="Write message"
                placeholder="Enter your message"
                rows={6}
                required
                value={formData.message}
                onChange={set("message")}
              />

              <div className="flex items-center gap-3">
                <input
                  type="checkbox"
                  id="terms"
                  required
                  className="h-5 w-5 rounded border-black/20 accent-black dark:border-white/20 dark:accent-white"
                />
                <label htmlFor="terms" className="text-[14px] text-black/65 dark:text-white/65">
                  I agree with the{" "}
                  <Link href="/terms-of-service" className="underline underline-offset-4">
                    terms and conditions
                  </Link>
                </label>
              </div>

              {/* Messages */}
              <div aria-live="polite" role="status">
                {error && (
                  <p className="rounded-2xl bg-red-50 px-4 py-3 text-[14px] font-medium text-red-700 dark:bg-red-500/10 dark:text-red-300">
                    {error}
                  </p>
                )}
                {formStatus === "success" && (
                  <span className="sr-only">Your message was sent.</span>
                )}
              </div>

              <button
                type="submit"
                disabled={formStatus !== "idle"}
                style={formStatus === "success" ? { background: ACCENT } : undefined}
                className={`flex h-14 w-full items-center justify-center gap-2 rounded-full text-[15px] font-medium tracking-[-0.02em] shadow-[10px_12px_22px_-10px_rgba(0,0,0,0.4)] transition-transform duration-300 enabled:hover:-translate-y-0.5 disabled:cursor-default dark:shadow-none ${focusRing} ${
                  formStatus === "success"
                    ? "text-white"
                    : "bg-black text-white dark:bg-white dark:text-black"
                } ${formStatus === "loading" ? "cursor-wait opacity-90" : ""}`}
              >
                <AnimatePresence mode="popLayout" initial={false}>
                  {formStatus === "idle" && (
                    <motion.span key="idle" {...motionProps}>
                      Send message
                    </motion.span>
                  )}
                  {formStatus === "loading" && (
                    <motion.span key="loading" {...motionProps} aria-label="Sending">
                      <Loader2 className="h-5 w-5 animate-spin" />
                    </motion.span>
                  )}
                  {formStatus === "success" && (
                    <motion.span key="success" {...motionProps} className="flex items-center gap-2">
                      <Check className="h-5 w-5" aria-hidden="true" /> Message sent
                    </motion.span>
                  )}
                </AnimatePresence>
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;