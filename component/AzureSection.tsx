"use client";

import React, { ReactNode } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Inter_Tight } from "next/font/google";
import {
  Cloud,
  ShieldCheck,
  Database,
  GitBranch,
  Server,
  Cpu,
  ArrowRight,
  Code2,
  ServerCog,
  Megaphone,
} from "lucide-react";

const sans = Inter_Tight({ subsets: ["latin"], display: "swap" });

const INK = "#14101f";
const RULE = `${INK}b3`; // strong rules
const RULE_SOFT = `${INK}80`; // inner rules

/* ---------------------------------------------------------------- *
 *  Content — edit copy here
 * ---------------------------------------------------------------- */

const PILLARS: {
  index: string;
  icon: ReactNode;
  circle: string;
  title: ReactNode;
  desc: string;
  tags: string[];
}[] = [
  {
    index: "01",
    icon: <Code2 size={24} strokeWidth={1.6} />,
    circle: "#a78bfa",
    title: (
      <>
        Web &amp; app
        <br />
        development
      </>
    ),
    desc: "Fast, reliable websites and mobile apps designed around your customers and built to scale with your business.",
    tags: ["Websites", "Mobile apps", "E-commerce"],
  },
  {
    index: "02",
    icon: <ServerCog size={24} strokeWidth={1.6} />,
    circle: "#d8c6ff",
    title: (
      <>
        Managed IT
        <br />
        &amp; DevOps
      </>
    ),
    desc: "Support, monitoring and server management handled for you, with automated pipelines that keep releases and uptime steady.",
    tags: ["Managed IT", "DevOps", "Server management"],
  },
  {
    index: "03",
    icon: <Megaphone size={24} strokeWidth={1.6} />,
    circle: "#8fa2ff",
    title: (
      <>
        Digital
        <br />
        marketing
      </>
    ),
    desc: "Search, ads and content that put you in front of the right people, tracked end to end so growth is never a guess.",
    tags: ["SEO", "Paid ads", "Content"],
  },
];

const AZURE: { icon: ReactNode; title: string; desc: string; tags: string[] }[] = [
  {
    icon: <Cloud size={19} strokeWidth={1.7} />,
    title: "Cloud Migration",
    desc: "Seamlessly move your on-premise servers to Azure. We handle the strategy, replatforming, and data transfer with zero downtime.",
    tags: ["Strategy", "Replatforming", "Zero downtime"],
  },
  {
    icon: <GitBranch size={19} strokeWidth={1.7} />,
    title: "DevOps & CI/CD",
    desc: "Automate your release pipelines with Azure DevOps. We implement GitHub Actions, Docker, and Kubernetes (AKS) for faster deployment.",
    tags: ["Azure DevOps", "GitHub Actions", "AKS"],
  },
  {
    icon: <Server size={19} strokeWidth={1.7} />,
    title: "App Modernization",
    desc: "Refactor legacy applications into scalable, cloud-native microservices using Azure Functions and App Service.",
    tags: ["Azure Functions", "App Service", "Microservices"],
  },
  {
    icon: <ShieldCheck size={19} strokeWidth={1.7} />,
    title: "Security & Governance",
    desc: "Secure your cloud with Azure Sentinel and Defender. We enforce policies, identity management (Entra ID), and compliance.",
    tags: ["Sentinel", "Defender", "Entra ID"],
  },
  {
    icon: <Database size={19} strokeWidth={1.7} />,
    title: "Data & Analytics",
    desc: "Unlock insights with Azure Synapse and SQL. We build data warehouses and ETL pipelines to power your business intelligence.",
    tags: ["Synapse", "Azure SQL", "ETL pipelines"],
  },
  {
    icon: <Cpu size={19} strokeWidth={1.7} />,
    title: "AI Integration",
    desc: "Infuse your apps with intelligence using Azure Cognitive Services and OpenAI. Chatbots, vision, and predictive models.",
    tags: ["Cognitive Services", "OpenAI", "Predictive models"],
  },
];

const AZURE_CIRCLES = ["#a78bfa", "#d8c6ff", "#8fa2ff"];

/* ---------------------------------------------------------------- *
 *  Small shared pieces
 * ---------------------------------------------------------------- */

function Tags({ tags }: { tags: string[] }) {
  return (
    <div className="mt-6 flex flex-wrap gap-2">
      {tags.map((t) => (
        <span
          key={t}
          className="rounded-md border px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.1em]"
          style={{ borderColor: `${INK}66` }}
        >
          {t}
        </span>
      ))}
    </div>
  );
}

/* ---------------------------------------------------------------- *
 *  Section
 * ---------------------------------------------------------------- */

export function Services() {
  return (
    <section
      id="services"
      className={` relative w-full bg-white py-16 md:py-24`}
      style={{ color: INK }}
    >
      <div className="max-w-[1380px] mx-auto px-5 md:px-10">
        {/* Top rule + header row */}
        <div className="border-t border-gray-300">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-x-6 gap-y-8 items-end pt-8 pb-14 md:pb-20">
            

            <h2 className="lg:col-span-6 text-[46px] sm:text-7xl lg:text-[48px] leading-[0.92] tracking-tight">
              Built to move
              <br />
              your business<span className="text-[#7c5cff]">.</span>
            </h2>

            <p className="lg:col-span-3 lg:col-start-10 text-[13px] leading-6 text-[#14101f] max-w-[320px]">
              We build, manage and grow the technology your business runs on — from the first
              line of code to the last server patch, on Azure and beyond.
            </p>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Row 1 — core pillars */}
          <div
            className="grid grid-cols-1 lg:grid-cols-3 border-t divide-y lg:divide-y-0 lg:divide-x border-gray-300"
          >
            {PILLARS.map((p) => (
              <Link
                key={p.index}
                href="/services"
                className="group relative flex flex-col justify-between min-h-[320px] lg:min-h-[260px] border-gray-300 py-6 lg:px-6 lg:first:pl-0 lg:last:pr-0"
                
              >
                <div className="flex items-start justify-between">
                  <span
                    className="w-[52px] h-[52px] rounded-full flex items-center justify-center transition-transform duration-500 group-hover:rotate-[20deg]"
                
                  >
                    {p.icon}
                  </span>
                </div>

                <div>
                  <h3 className="text-[24px] lg:text-[28px] leading-[0.95] tracking-[-0.06em] transition-colors duration-300 group-hover:text-[#7c5cff]">
                    {p.title}
                  </h3>
                  <p className="mt-6 max-w-[340px] text-[13px] leading-6 text-[#14101f]">
                    {p.desc}
                  </p>
                  <Tags tags={p.tags} />
                </div>
              </Link>
            ))}
          </div>

          {/* Row 2 — Azure (same section, same rules) */}
          <div
            id="azure"
            className="grid grid-cols-1 lg:grid-cols-12 border-t border-b border-gray-300"
          >
          

            {/* Six Azure services */}
            <div className="lg:col-span-12 grid grid-cols-1 sm:grid-cols-3">
              {AZURE.map((a, i) => (
                <div
                  key={a.title}
                  className="group py-7 border-b last:border-b-0 sm:[&:nth-last-child(2)]:border-b-1 border-gray-300 sm:px-6 sm:odd:border-r sm:even:pr-0 lg:odd:pl-6"
                
                >
                  <span
                    className="w-10 h-10 rounded-full flex items-center justify-center transition-transform duration-500 group-hover:rotate-[20deg]"
                    
                  >
                    {a.icon}
                  </span>

                  <h4 className="mt-5 text-[24px] leading-[1] tracking-[-0.05em] transition-colors duration-300 group-hover:text-[#7c5cff]">
                    {a.title}
                  </h4>
                  <p className="mt-3 max-w-[340px] text-[13px] leading-6 text-[#14101f]/65">
                    {a.desc}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {a.tags.map((t) => (
                      <span
                        key={t}
                        className="rounded-full border px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.1em]"
                        style={{ borderColor: `${INK}66` }}
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Footer row */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-6">
          <p className="text-xs text-[#14101f]/65">
            Have something else in mind? We shape our team around the problem.
          </p>
          <Link
            href="/contact-us"
            className="group inline-flex items-center gap-8 self-start sm:self-auto border-b-2 pb-1 text-xs font-semibold"
            style={{ borderColor: INK }}
          >
            Start a conversation
            <ArrowRight size={14} className="transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  );
}

export default Services;