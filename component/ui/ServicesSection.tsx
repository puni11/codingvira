"use client";

import { useEffect, useRef, useState } from "react";
import { Inter } from "next/font/google";
import { ArrowRight } from "lucide-react";

const inter = Inter({ subsets: ["latin"], display: "swap" });

export type Service = { label: string; text?: string; points?: string[]; href?: string };

type Props = {
  title?: string;
  description?: string;
  services?: Service[];
};

const webServices: Service[] = [
  { label: "Website Design", text: "Clean, responsive layouts that match your brand.", points: ["UI design", "Mobile-first layouts", "Clickable prototypes"] },
  { label: "Web Development", text: "Fast, secure websites built on modern tools.", points: ["React and Next.js", "Speed optimisation", "SEO-ready structure"] },
  { label: "E-commerce Development", text: "Online stores that make buying easy.", points: ["Product catalogue", "Payment gateway", "Order tracking"] },
  { label: "Web App Development", text: "Custom tools such as CRMs, portals and dashboards.", points: ["User roles and login", "Dashboards", "Reports"] },
  { label: "CMS Development", text: "Update your content without touching code.", points: ["WordPress or headless CMS", "Easy editor", "Blog setup"] },
  { label: "API Integration", text: "Connect your website with the services you already use.", points: ["Payments", "CRM sync", "SMS and email"] },
  { label: "Website Redesign", text: "A fresh look and better experience for your current site.", points: ["Site audit", "New design", "Safe content migration"] },
  { label: "Maintenance & Support", text: "Keep your website updated and running.", points: ["Backups", "Security updates", "Bug fixes"] },
];

export default function ServicesSection({
  title = "Web Development Services We Offer",
  description = "Explore our web development services, including website design, e-commerce, web apps, CMS setup, API integration, redesign and ongoing support.",
  services = webServices,
}: Props) {
  const heading = useRef<HTMLHeadingElement>(null);
  const [visible, setVisible] = useState(false);
  const [open, setOpen] = useState<string | null>(null);

  // Start the letter reveal when the heading scrolls into view
  useEffect(() => {
    const el = heading.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setVisible(true);
        observer.disconnect();
      }
    }, { threshold: 0.5 });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const words = title.split(" ");

  return (
    <section className={`${inter.className} bg-[#f3f4f6] px-4 py-14 antialiased lg:py-20`}>
      <style>{`@keyframes letter-in { 0% { opacity: 0; color: #f0abfc } 50% { opacity: 1; color: #a21caf } 100% { opacity: 1; color: inherit } }`}</style>

      <div className="mx-auto max-w-[700px] text-center">
        <h2 ref={heading} aria-label={title} className="text-3xl font-medium tracking-tight text-neutral-900 md:text-4xl">
          {words.map((word, w) => {
            const start = words.slice(0, w).join("").length;
            return (
              <span key={w} aria-hidden>
                <span className="inline-block">
                  {[...word].map((char, c) => (
                    <span
                      key={c}
                      className={visible ? "motion-safe:[animation:letter-in_.6s_ease_both]" : "motion-safe:opacity-0"}
                      style={{ animationDelay: `${(start + c) * 35}ms` }}
                    >
                      {char}
                    </span>
                  ))}
                </span>{" "}
              </span>
            );
          })}
        </h2>
        <p className="mx-auto mt-5 max-w-[500px] text-sm leading-relaxed text-neutral-600">{description}</p>
      </div>

      <ul className="mx-auto mt-10 grid max-w-[900px] items-start gap-0.5 md:grid-cols-2">
        {services.map(({ label, text, points, href = "#contact" }) => {
          const isOpen = open === label;
          return (
            <li
              key={label}
              className={`overflow-hidden rounded-md border-gray-200 transition-colors ${isOpen ? "bg-gray-200" : "bg-white"}`}
              onPointerEnter={(e) => e.pointerType === "mouse" && setOpen(label)}
              onPointerLeave={(e) => e.pointerType === "mouse" && setOpen(null)}
              onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setOpen(null)}
              onKeyDown={(e) => e.key === "Escape" && setOpen(null)}
            >
              <button
                type="button"
                aria-expanded={isOpen}
                // Mouse users keep it open on click; touch users can tap to close
                onClick={() => setOpen(isOpen && !window.matchMedia("(hover: hover)").matches ? null : label)}
                className="flex w-full items-center gap-3 px-4 py-4 text-left text-neutral-900 focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-fuchsia-600"
              >
                <span className="h-1 w-1 shrink-0 rounded-full bg-current" />
                <span className="text-[15px]">{label}</span>
                <ArrowRight size={15} className={`ml-auto shrink-0 transition-transform ${isOpen ? "rotate-90" : ""}`} />
              </button>

              <div className={`grid text-sm transition-all duration-300 motion-reduce:transition-none ${isOpen ? "visible grid-rows-[1fr] opacity-100" : "invisible grid-rows-[0fr] opacity-0"}`}>
                <div className="overflow-hidden">
                <div className="px-4 pb-4">
                {text && <p className="text-neutral-600">{text}</p>}
                <ul className="mt-3 flex flex-wrap gap-2">
                  {points?.map((point) => (
                    <li key={point} className="rounded-full bg-white px-3 py-1 text-xs text-neutral-800">{point}</li>
                  ))}
                </ul>
                </div>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}