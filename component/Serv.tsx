"use client";

import React, { useRef } from "react";
import Link from "next/link";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";
import {
  AppWindow,
  ArrowUpRight,
  Boxes,
  Bot,
  Braces,
  Brain,
  Cloud,
  Compass,
  Container,
  Database,
  Fingerprint,
  GitBranch,
  Globe,
  Headphones,
  Layers,
  Megaphone,
  PenLine,
  Radar,
  Search,
  Server,
  ShieldCheck,
  ShoppingCart,
  Smartphone,
  Sparkles,
  Table,
  Workflow,
  Zap,
} from "lucide-react";
import { Inter_Tight } from "next/font/google";

const sans = Inter_Tight({ subsets: ["latin"], display: "swap" });

/* ------------------------------------------------------------------ */
/*  CONTENT — add, remove or reorder services here                     */
/* ------------------------------------------------------------------ */

type Tag = { label: string; icon: React.ReactNode };

type Service = {
  title: [string, string];
  tagline: string; // short line on the left of the inner panel
  description: string; // paragraph on the right
  pill: string; // label on the white pill button
  href: string;
  color: string; // panel background
  tags: Tag[];
  /** Optional: screenshots for the bottom cards (same order as tags) */
  images?: string[];
};

const i = 20;
const SERVICES = [
  {
    title: ["Web & app", "development"],
    tagline: "Websites and apps built for your customers.",
    description:
      "Fast, reliable websites and mobile apps designed around your customers and built to scale with your business.",
    pill: "Web & App Services",
    href: "/services/web-development",
    color: "#fa5200",
    images: [
      "https://i.pinimg.com/736x/fc/11/7a/fc117ab608c2af8434e341d27ac65993.jpg",
      "https://i.pinimg.com/1200x/b0/92/8b/b0928bec05f6b37de8896e5e56417610.jpg",
      "https://i.pinimg.com/1200x/7c/63/d4/7c63d4e03ba7e7eb3376b19f6737365b.jpg",
    ],
    tags: [
      { label: "Websites", icon: <Globe size={i} /> },
      { label: "Mobile apps", icon: <Smartphone size={i} /> },
      { label: "E-commerce", icon: <ShoppingCart size={i} /> },
    ],
  },
  {
    title: ["Managed IT", "& DevOps"],
    tagline: "Support and servers handled for you.",
    description:
      "Support, monitoring and server management handled for you, with automated pipelines that keep releases and uptime steady.",
    pill: "Managed IT Services",
    href: "/services/managed-it-services",
    color: "#34506f",
    images: [
      "https://i.pinimg.com/1200x/78/d0/2b/78d02b5913f59b184d893bf4f77162e7.jpg",
      "https://i.pinimg.com/1200x/54/b3/20/54b32018e2844ed14f1abc7c69057aa3.jpg",
      "https://images.unsplash.com/photo-1518770660439-4636190af475?w=900",
    ],
    tags: [
      { label: "Managed IT", icon: <Headphones size={i} /> },
      { label: "DevOps", icon: <GitBranch size={i} /> },
      { label: "Server management", icon: <Server size={i} /> },
    ],
  },
  {
    title: ["Digital", "marketing"],
    tagline: "Growth that is tracked, never guessed.",
    description:
      "Search, ads and content that put you in front of the right people, tracked end to end so growth is never a guess.",
    pill: "Marketing Services",
    href: "/services/seo",
    color: "#9b2fb5",
    images: [
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=900",
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=900",
      "https://images.unsplash.com/photo-1432888622747-4eb9a8efeb07?w=900",
    ],
    tags: [
      { label: "SEO", icon: <Search size={i} /> },
      { label: "Paid ads", icon: <Megaphone size={i} /> },
      { label: "Content", icon: <PenLine size={i} /> },
    ],
  },
  {
    title: ["Cloud", "Migration"],
    tagline: "Move to Azure with zero downtime.",
    description:
      "Seamlessly move your on-premise servers to Azure. We handle the strategy, replatforming, and data transfer with zero downtime.",
    pill: "Cloud Migration",
    href: "/services/cloud-consulting",
    color: "#036a9b",
    images: [
      "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=900",
      "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=900",
      "https://images.unsplash.com/photo-1518770660439-4636190af475?w=900",
    ],
    tags: [
      { label: "Strategy", icon: <Compass size={i} /> },
      { label: "Replatforming", icon: <Layers size={i} /> },
      { label: "Zero downtime", icon: <Zap size={i} /> },
    ],
  },
  {
    title: ["DevOps &", "CI/CD"],
    tagline: "Faster, safer releases on every merge.",
    description:
      "Automate your release pipelines with Azure DevOps. We implement GitHub Actions, Docker, and Kubernetes (AKS) for faster deployment.",
    pill: "DevOps Services",
    href: "/services/cloud-consulting",
    color: "#12142a",
    images: [
      "https://images.unsplash.com/photo-1556075798-4825dfaaf498?w=900",
      "https://images.unsplash.com/photo-1605745341112-85968b19335b?w=900",
      "https://images.unsplash.com/photo-1518770660439-4636190af475?w=900",
    ],
    tags: [
      { label: "Azure DevOps", icon: <Cloud size={i} /> },
      { label: "GitHub Actions", icon: <Workflow size={i} /> },
      { label: "AKS", icon: <Container size={i} /> },
    ],
  },
  {
    title: ["App", "Modernization"],
    tagline: "Legacy apps, rebuilt cloud-native.",
    description:
      "Refactor legacy applications into scalable, cloud-native microservices using Azure Functions and App Service.",
    pill: "App Modernization",
    href: "/services/web-development",
    color: "#4a1fb0",
    images: [
      "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=900",
      "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=900",
      "https://images.unsplash.com/photo-1551650975-87deedd944c3?w=900",
    ],
    tags: [
      { label: "Azure Functions", icon: <Braces size={i} /> },
      { label: "App Service", icon: <AppWindow size={i} /> },
      { label: "Microservices", icon: <Boxes size={i} /> },
    ],
  },
  {
    title: ["Security &", "Governance"],
    tagline: "Policies, identity and compliance in place.",
    description:
      "Secure your cloud with Azure Sentinel and Defender. We enforce policies, identity management (Entra ID), and compliance.",
    pill: "Security Services",
    href: "/services/managed-it-services",
    color: "#0f5d52",
    images: [
      "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=900",
      "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=900",
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=900",
    ],
    tags: [
      { label: "Sentinel", icon: <Radar size={i} /> },
      { label: "Defender", icon: <ShieldCheck size={i} /> },
      { label: "Entra ID", icon: <Fingerprint size={i} /> },
    ],
  },
  {
    title: ["Data &", "Analytics"],
    tagline: "Turn your data into decisions.",
    description:
      "Unlock insights with Azure Synapse and SQL. We build data warehouses and ETL pipelines to power your business intelligence.",
    pill: "Data Analytics",
    href: "/services/data-analytics",
    color: "#b4233c",
    images: [
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=900",
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=900",
      "https://images.unsplash.com/photo-1543286386-713bdd548da4?w=900",
    ],
    tags: [
      { label: "Synapse", icon: <Database size={i} /> },
      { label: "Azure SQL", icon: <Table size={i} /> },
      { label: "ETL pipelines", icon: <Workflow size={i} /> },
    ],
  },
  {
    title: ["AI", "Integration"],
    tagline: "Smarter workflows with AI built in.",
    description:
      "We add AI to your products and operations where it creates real value, from assistants and automation to smarter search and reporting.",
    pill: "AI Integration",
    href: "/services/ai-integration",
    color: "#2d2a6e",
    images: [
      "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=900",
      "https://images.unsplash.com/photo-1676299081847-824916de030a?w=900",
      "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=900",
    ],
    tags: [
      { label: "Assistants", icon: <Bot size={i} /> },
      { label: "Automation", icon: <Sparkles size={i} /> },
      { label: "Insights", icon: <Brain size={i} /> },
    ],
  },
];
/* ------------------------------------------------------------------ */
/*  PANEL                                                              */
/* ------------------------------------------------------------------ */

function ServicePanel({
  service,
  index,
  total,
  progress,
}: {
  service: Service;
  index: number;
  total: number;
  progress: MotionValue<number>;
}) {
  const reduce = useReducedMotion();
  const isLast = index === total - 1;

  // Earlier panels shrink slightly as later ones slide over them.
  const target = 1 - (total - 1 - index) * 0.012;
  const start = total > 1 ? index / (total - 1) : 0;
  const scale = useTransform(
    progress,
    isLast ? [0, 1] : [start, 1],
    reduce || isLast ? [1, 1] : [1, target]
  );

  const number = String(index + 1).padStart(2, "0");

  return (
    <div className="sticky top-0 h-screen w-full">
      <motion.article
        style={{ scale, background: service.color, transformOrigin: "top center" }}
        className="flex h-full w-full flex-col overflow-hidden rounded-t-[28px] text-white md:rounded-t-[44px]"
      >
        {/* Title + number */}
        <div className="mx-auto flex w-full max-w-[1400px] items-start justify-between gap-6 px-6 pt-[8vh] md:px-[8%] md:pt-[9vh]">
          <h2 className="text-[38px] font-medium leading-[1.05] tracking-[-0.055em] sm:text-5xl md:text-[64px] lg:text-[72px]">
            {service.title[0]}
            <br />
            {service.title[1]}
          </h2>
          <span
            aria-hidden="true"
            className="text-[34px] font-medium leading-none tracking-[-0.06em] md:mt-3 md:text-[64px]"
          >
            /{number}
          </span>
        </div>

        {/* Inner translucent panel */}
        <div className="relative mt-[4vh] flex flex-1 flex-col overflow-hidden rounded-t-[44px] bg-white/20 md:mt-[6vh] md:rounded-t-[90px]">
          <div className="mx-auto flex h-full w-full max-w-[1400px] flex-col px-6 md:px-[8%]">
            {/* Divider */}
            <span
              aria-hidden="true"
              className="absolute left-1/2 top-0 hidden h-[12vh] w-px bg-white/30 md:block"
            />

            {/* Text row */}
            <div className="grid gap-5 pt-7 md:grid-cols-[1fr_auto_1fr] md:items-start md:gap-10 md:pt-[9vh]">
              <p className="flex max-w-[300px] items-start gap-3 text-[15px] leading-snug tracking-[-0.02em] md:text-[18px]">
                <span className="mt-[9px] h-2 w-2 shrink-0 rounded-full bg-white" />
                {service.tagline}
              </p>

              <Link
                href={service.href}
                className="group inline-flex w-fit items-center gap-4 rounded-full bg-white px-6 py-3.5 text-[15px] font-medium tracking-[-0.02em] text-black shadow-[10px_16px_30px_-12px_rgba(0,0,0,0.45)] transition-transform duration-300 hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white md:mt-0 md:justify-self-center md:py-4"
              >
                {service.pill}
                <ArrowUpRight
                  size={16}
                  aria-hidden="true"
                  className="transition-transform duration-300 group-hover:rotate-45"
                />
              </Link>

              <p className="max-w-[460px] text-[15px] leading-relaxed tracking-[-0.02em] text-white/90 md:text-[18px] md:leading-[1.5]">
                {service.description}
              </p>
            </div>

            {/* Mobile: tags as chips */}
            <div className="mt-6 flex flex-wrap gap-2 md:hidden">
              {service.tags.map((t) => (
                <span
                  key={t.label}
                  className="flex items-center gap-2 rounded-full bg-white/20 px-4 py-2 text-[13px]"
                >
                  {t.icon}
                  {t.label}
                </span>
              ))}
            </div>

            {/* Desktop: cards that run off the bottom edge */}
            <div className="mt-auto hidden grid-cols-3 gap-3 pt-8 md:grid">
              {service.tags.map((t, k) => {
                const img = service.images?.[k];
                return (
                  <div
                    key={t.label}
                    className="relative flex h-[34vh] min-h-[220px] flex-col items-center justify-center gap-4 overflow-hidden rounded-t-[36px] bg-white/15"
                  >
                    {img ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={img}
                        alt={t.label}
                        className="absolute inset-0 h-full w-full object-cover"
                      />
                    ) : (
                      <>
                        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-white/20">
                          {t.icon}
                        </span>
                        <span className="text-[17px] tracking-[-0.02em]">
                          {t.label}
                        </span>
                      </>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </motion.article>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  SECTION                                                            */
/* ------------------------------------------------------------------ */

export default function ServicesSection() {
  const ref = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  return (
    <section
      id="services"
      className={`${sans.className} relative w-full bg-[#fafafa]`}
    >
      <div ref={ref} className="relative">
        {SERVICES.map((service, idx) => (
          <ServicePanel
            key={service.title.join(" ")}
            service={service}
            index={idx}
            total={SERVICES.length}
            progress={scrollYProgress}
          />
        ))}
      </div>
    </section>
  );
}