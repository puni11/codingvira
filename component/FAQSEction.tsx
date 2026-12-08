"use client";

import { useState } from "react";
import Image from "next/image";
import { Inter_Tight } from "next/font/google";

const font = Inter_Tight({ subsets: ["latin"], weight: ["300", "400", "500"] });

const faqs = [
  {
    q: "Is Codevira Labs the right fit for my business?",
    a: "If you need help running, building or growing your technology, yes. Tell us your goals on an intro call and we will say plainly whether we can help.",
  },
  {
    q: "What services do you offer?",
    a: "Cloud services, managed IT services, web and mobile app development, and digital marketing. You can pick one or combine them.",
  },
  {
    q: "Can you help us move to the cloud?",
    a: "Yes. We review your current setup, plan the migration in stages to limit disruption, then move and monitor your workloads.",
  },
  {
    q: "What is covered under managed IT services?",
    a: "Typically monitoring, updates, backups, security and user support. The exact scope and response times are agreed in your service plan.",
  },
  {
    q: "Do you handle both design and development?",
    a: "Yes. We take web and app projects from wireframes and UI design through development, testing and launch.",
  },
  {
    q: "How does your digital marketing work?",
    a: "We start with your audience and goals, then plan SEO, paid ads, social media and content, and report on the results regularly.",
  },
  {
    q: "Can you work with our existing team?",
    a: "Yes. We can own a whole project or work alongside your in-house developers, IT staff or marketers.",
  },
  {
    q: "How do projects usually start?",
    a: "With an intro call. We then share a proposal covering scope, timeline and cost before any work begins.",
  },
  {
    q: "Do you work with startups?",
    a: "Yes. We can help you scope a first version, launch it and scale the infrastructure as you grow.",
  },
  {
    q: "Can you support us after launch?",
    a: "Yes. We offer ongoing maintenance, hosting, monitoring and improvements.",
  },
];

type FaqSectionProps = {
  /** Path inside /public, e.g. "/founder.jpg" */
  founderImage?: string;
  founderRole?: string;
  bookingUrl?: string;
};

export default function FaqSection({
  founderImage,
  founderRole = "Founder & CEO",
  bookingUrl = "/contact",
}: FaqSectionProps) {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section className={`${font.className} bg-[#f3f4f6] text-[#0d0d0f]`}>
      <div className="mx-auto grid max-w-[1312px] gap-12 px-5 py-16 sm:px-8 lg:grid-cols-[500px_1fr] lg:gap-20 xl:gap-40 lg:py-24">
        {/* Left column */}
        <div className="lg:sticky lg:top-24 lg:self-start">
          <h2 className="text-4xl font-medium leading-[1.18] tracking-tight sm:text-5xl">
            Got Questions?
            <br />
            We’ve Got Answers
          </h2>
          <p className="mt-6 max-w-[500px] text-lg font-light leading-relaxed text-neutral-700">
            If you’re unsure where to start or want to see how we can help,
            reach out, and we’ll walk you through it.
          </p>

          <a
            href={bookingUrl}
            className="group mt-12 flex items-stretch gap-4 rounded-2xl bg-white p-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-black lg:mt-28"
          >
            <div className="relative flex h-[120px] w-[108px] shrink-0 items-center justify-center overflow-hidden rounded-xl bg-neutral-500 text-2xl text-white">
              {founderImage ? (
                <Image src={founderImage} alt={founderRole} fill sizes="108px" className="object-cover" />
              ) : (
                <span aria-hidden>CL</span>
              )}
            </div>
            <div className="flex min-w-0 flex-1 flex-col justify-between py-2">
              <span className="text-sm text-neutral-700">Let’s Talk</span>
              <span>
                <span className="block text-lg tracking-tight sm:text-[22px]">Book An Intro Call</span>
                <span className="block text-xs font-light">
                  {founderRole} <em>@CodeviraLabs</em>
                </span>
              </span>
            </div>
            <span
              aria-hidden
              className="flex w-12 shrink-0 items-center justify-center rounded-xl bg-neutral-50 transition-colors group-hover:bg-black group-hover:text-white"
            >
              <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor">
                <path d="M5 1h4v4H5zM1 5h4v4H1zM9 5h4v4H9zM5 9h4v4H5z" />
              </svg>
            </span>
          </a>
        </div>

        {/* Accordion */}
        <ul>
          {faqs.map((item, i) => {
            const isOpen = open === i;
            return (
              <li key={item.q} className="border-b border-black/[0.07]">
                <h3>
                  <button
                    type="button"
                    id={`faq-button-${i}`}
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${i}`}
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="flex w-full items-center justify-between gap-6 py-6 text-left text-lg tracking-tight focus-visible:outline focus-visible:outline-2 focus-visible:outline-black sm:text-[21px]"
                  >
                    {item.q}
                    <span aria-hidden className="relative h-5 w-5 shrink-0">
                      <span className="absolute left-0 top-1/2 h-0.5 w-5 -translate-y-1/2 bg-current" />
                      <span
                        className={`absolute left-1/2 top-0 h-5 w-0.5 -translate-x-1/2 bg-current transition-transform duration-300 motion-reduce:transition-none ${isOpen ? "rotate-90" : ""}`}
                      />
                    </span>
                  </button>
                </h3>
                <div
                  id={`faq-panel-${i}`}
                  role="region"
                  aria-labelledby={`faq-button-${i}`}
                  className={`grid transition-all duration-300 motion-reduce:transition-none ${isOpen ? "visible grid-rows-[1fr] opacity-100" : "invisible grid-rows-[0fr] opacity-0"}`}
                >
                  <div className="overflow-hidden">
                    <p className="max-w-[560px] pb-6 font-light leading-relaxed text-neutral-700">
                      {item.a}
                    </p>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}