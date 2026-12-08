"use client";

import { useEffect, useRef, useState } from "react";
import { Inter } from "next/font/google";
import { Calendar, ChevronDown } from "lucide-react";

const inter = Inter({ subsets: ["latin"], display: "swap" });

type Step = { title: string; text: string };

type Props = {
  title?: string;
  description?: string;
  buttonLabel?: string;
  buttonHref?: string;
  steps?: Step[];
};

const webSteps: Step[] = [
  { title: "Understand Your Business", text: "Review your goals, audience and current website to decide what needs to be built and which problems to solve." },
  { title: "Plan the Structure", text: "List the features, plan the pages and navigation, and agree on the technology before design begins." },
  { title: "Design the Interface", text: "Turn the plan into wireframes, detailed screens and clickable prototypes that show how the site looks and works." },
  { title: "Develop and Test", text: "Build responsive pages and integrations, then test them across browsers and devices." },
  { title: "Launch and Support", text: "Deploy the website, check speed and SEO basics, and keep it updated and secure." },
];

export default function ProcessTimeline({
  title = "How We Build Your Website",
  description = "Our web development process has five phases: understand your business, plan the structure, design the interface, develop and test, then launch and support.",
  buttonLabel = "Book a call",
  buttonHref = "#contact",
  steps = webSteps,
}: Props) {
  const list = useRef<HTMLOListElement>(null);
  const [line, setLine] = useState({ fill: 0, end: 0 });

  useEffect(() => {
    const update = () => {
      const el = list.current;
      const last = el?.lastElementChild as HTMLElement | null;
      if (!el || !last) return;
      const end = last.offsetTop;
      // The fill follows a point 60% down the screen
      const reached = window.innerHeight * 0.6 - el.getBoundingClientRect().top - 10;
      const atBottom = window.scrollY > 0 && window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      setLine({ end, fill: atBottom ? end : Math.min(Math.max(reached, 0), end) });
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [steps]);

  return (
    <section className={`${inter.className} bg-white px-6 py-14 text-neutral-900 antialiased lg:py-24`}>
      <div className="mx-auto grid max-w-[1180px] gap-12 md:grid-cols-2">
        <div className="self-start md:sticky md:top-24">
          <h2 className="max-w-[300px] text-3xl font-medium leading-tight tracking-tight">{title}</h2>
          <p className="mt-4 max-w-[360px] text-sm leading-relaxed text-neutral-500">{description}</p>
          <a href={buttonHref} className="mt-6 inline-flex items-center gap-2 rounded-full bg-black px-5 py-3 text-sm font-medium text-white shadow-lg hover:bg-neutral-800">
            {buttonLabel} <Calendar size={15} />
          </a>
        </div>

        <ol ref={list} className="relative">
          <span aria-hidden className="absolute left-[9px] top-2.5 w-0.5 bg-neutral-200" style={{ height: line.end }} />
          <span aria-hidden className="absolute left-[9px] top-2.5 w-0.5 bg-red-500" style={{ height: line.fill }} />
          {steps.map((step, i) => {
            // A dot turns red once the line reaches it
            const item = list.current?.children[i + 2] as HTMLElement | undefined;
            const done = line.fill > 0 && !!item && line.fill >= item.offsetTop;
            return (
              <li key={step.title} className="relative pb-8 pl-11 last:pb-0">
                <span className={`absolute left-0 top-0 flex h-5 w-5 items-center justify-center rounded-full border-2 transition-colors duration-300 ${done ? "border-red-200 bg-red-600 text-white" : "border-neutral-200 bg-white text-transparent"}`}>
                  <ChevronDown size={11} strokeWidth={3} />
                </span>
                <div className={i < steps.length - 1 ? "border-b border-neutral-200 pb-6" : ""}>
                  <h3 className="text-[15px] font-medium leading-5">{String(i + 1).padStart(2, "0")}. {step.title}</h3>
                  <p className="mt-3 max-w-[340px] text-sm leading-relaxed text-neutral-500">{step.text}</p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}