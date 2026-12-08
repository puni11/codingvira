// app/services/page.tsx
// Server component: no "use client", no state, no JS needed for the buttons or FAQs.
import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import { Inter_Tight } from "next/font/google";
import {
  AppWindow,
  ArrowUpRight,
  Check,
  Cloud,
  FileText,
  Gauge,
  Globe,
  Headset,
  LayoutTemplate,
  Lock,
  Plus,
  Server,
  ShieldCheck,
  ShoppingBag,
  Terminal,
  Users,
  Zap,
} from "lucide-react";

const sans = Inter_Tight({ subsets: ["latin"], display: "swap" });
const ACCENT = "#3b5bff";

export const metadata: Metadata = {
  title: "Services | CodeVira Labs",
  description:
    "Cloud, product engineering and case studies from CodeVira Labs' managed services team.",
};

type Service = {
  title: string;
  desc: string; // short tagline
  about: string; // longer explanation
  features: string[]; // what is included
  bestFor: string; // who it suits
  icon: ReactNode;
  href?: string; // optional: link to a page instead of the contact form
  cta?: string;
};
type Group = { id: string; label: string; intro: string; items: Service[] };

const icon = 22;

const groups: Group[] = [
  {
    id: "cloud",
    label: "Cloud Services",
    intro:
      "We design, run and secure your infrastructure on the platform that fits your workload.",
    items: [
      {
        title: "Amazon Web Services",
        desc: "Scalable infrastructure & storage",
        about:
          "We plan and run your workloads on AWS, from a first migration to a production setup that scales with traffic and keeps costs predictable.",
        features: [
          "Architecture design and migration from on-premises or other clouds",
          "EC2, containers and serverless setups with auto-scaling",
          "S3, RDS and backup plans with tested recovery",
          "Monthly cost reviews and right-sizing",
        ],
        bestFor: "Teams that need to grow fast or move off their own servers.",
        icon: <Cloud size={icon} />,
      },
      {
        title: "Microsoft Azure",
        desc: "Enterprise hybrid cloud solutions",
        about:
          "We connect your existing Microsoft environment to Azure, so you can move at your own pace and keep systems that already work.",
        features: [
          "Hybrid networking between offices, data centres and Azure",
          "Single sign-on and access control with Entra ID",
          "App Service, AKS and virtual machine hosting",
          "Governance policies, budgets and audit reports",
        ],
        bestFor: "Companies already using Microsoft 365 or Windows Server.",
        icon: <AppWindow size={icon} />,
      },
      {
        title: "Google Cloud Platform",
        desc: "AI, Data Analytics & Kubernetes",
        about:
          "We build data and container platforms on Google Cloud, so your team can analyse data and ship models without managing the plumbing.",
        features: [
          "Managed Kubernetes (GKE) clusters and deployment pipelines",
          "BigQuery data warehouses and reporting pipelines",
          "Vertex AI setups for training and serving models",
          "Cloud Run for simple, pay-as-you-use services",
        ],
        bestFor: "Data-heavy products and teams running containers at scale.",
        icon: <Globe size={icon} />,
      },
      {
        title: "Private Cloud",
        desc: "Dedicated single-tenant environments",
        about:
          "We set up an environment that only your company uses, with the same automation as public cloud and full control over where data lives.",
        features: [
          "Dedicated hardware or isolated virtual infrastructure",
          "Data residency in the region you choose",
          "Infrastructure as code for repeatable builds",
          "24/7 monitoring and patching by our team",
        ],
        bestFor: "Regulated industries and workloads with strict data rules.",
        icon: <Server size={icon} />,
      },
      {
        title: "Multi-Cloud Security",
        desc: "Unified protection across all platforms",
        about:
          "We bring security for every cloud you use into one view, so gaps are found and fixed before they become incidents.",
        features: [
          "One dashboard for alerts across AWS, Azure and Google Cloud",
          "Misconfiguration scanning and vulnerability management",
          "Identity review and least-privilege access",
          "Incident response plan and regular drills",
        ],
        bestFor: "Companies using more than one cloud, or preparing for an audit.",
        icon: <ShieldCheck size={icon} />,
      },
    ],
  },
  {
    id: "product",
    label: "Product Services",
    intro:
      "From the first screen to the production API, we build the product your customers use.",
    items: [
      {
        title: "Modern Frontend",
        desc: "React, Next.js, Vue",
        about:
          "We build fast, accessible interfaces that work well on every device and are simple for your team to keep extending.",
        features: [
          "React, Next.js and Vue applications with TypeScript",
          "Design systems and reusable component libraries",
          "Performance and accessibility testing before launch",
          "Search-friendly pages with server-side rendering",
        ],
        bestFor: "New web apps, redesigns and slow or hard-to-maintain sites.",
        icon: <LayoutTemplate size={icon} />,
      },
      {
        title: "Backend Systems",
        desc: "Node.js, Python, Go",
        about:
          "We build the APIs, databases and background jobs behind your product, with clear documentation and tests so they stay reliable as you grow.",
        features: [
          "REST and GraphQL APIs in Node.js, Python or Go",
          "Database design for PostgreSQL, MySQL and MongoDB",
          "Queues, scheduled jobs and third-party integrations",
          "Automated testing and deployment pipelines",
        ],
        bestFor: "Products that need a solid core or are outgrowing their first version.",
        icon: <Terminal size={icon} />,
      },
      {
        title: "E-commerce",
        desc: "Shopify & Custom Stores",
        about:
          "We build online stores that load quickly and make buying easy, using Shopify where it fits and custom code where you need more.",
        features: [
          "Shopify theme setup and custom apps",
          "Custom storefronts for complex catalogues",
          "Payment, shipping and tax integrations",
          "Inventory and order sync with your back office",
        ],
        bestFor: "Brands launching a store or moving to a new platform.",
        icon: <ShoppingBag size={icon} />,
      },
      {
        title: "Headless CMS",
        desc: "Sanity, Strapi, Contentful",
        about:
          "We set up a content system your editors enjoy using, and deliver that content to your website, app or any other channel.",
        features: [
          "Setup of Sanity, Strapi or Contentful",
          "Content models built around your pages and workflows",
          "Preview, scheduling and role-based editing",
          "Migration of content from your current CMS",
        ],
        bestFor: "Marketing teams that publish often across several channels.",
        icon: <FileText size={icon} />,
      },
    ],
  },
  {
    id: "insights",
    label: "Insights",
    intro: "See how we have solved problems like yours.",
    items: [
      {
        title: "Case Studies",
        desc: "Real world examples",
        about:
          "Short write-ups of projects we have delivered, covering the problem, what we built and the results. Ask us for examples close to your industry.",
        features: [
          "Cloud migrations and cost reductions",
          "Product launches from idea to production",
          "Security improvements and audit preparation",
          "References available on request",
        ],
        bestFor: "Anyone comparing partners or planning a similar project.",
        icon: <Zap size={icon} />,
        href: "/case-studies",
        cta: "View case studies",
      },
    ],
  },
];

const reasons = [
  {
    title: "One team, start to finish",
    desc: "Cloud, backend and frontend engineers work together, so nothing gets lost between vendors.",
    icon: <Users size={24} />,
  },
  {
    title: "Security built in",
    desc: "Access control, monitoring and patching are part of every engagement, not an add-on.",
    icon: <Lock size={24} />,
  },
  {
    title: "Fast, steady delivery",
    desc: "Small releases ship often, with clear status updates so you always know where things stand.",
    icon: <Gauge size={24} />,
  },
  {
    title: "Support when you need it",
    desc: "A named contact and a response commitment for every plan, including after launch.",
    icon: <Headset size={24} />,
  },
];

const faqs = [
  {
    q: "Which cloud platform should we choose?",
    a: "It depends on your workload, compliance needs and existing tools. Tell us what you run today and we will recommend a platform, or a mix of platforms, and explain why.",
  },
  {
    q: "Can you work with our existing infrastructure?",
    a: "Yes. We start by reviewing what you have, then improve it step by step. You do not need to rebuild from scratch.",
  },
  {
    q: "Do you build and run the product, or only one of them?",
    a: "Either. You can hire us to build, to manage, or both. Many clients start with one and add the other later.",
  },
  {
    q: "How does pricing work?",
    a: "Projects are quoted after a short discovery call. Ongoing managed services are billed monthly based on the scope we agree together.",
  },
  {
    q: "How quickly can we get started?",
    a: "Most projects begin within two weeks of the first call. Contact us with your goals and we will confirm a start date.",
  },
];

const focus =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4";

/**
 * A real <button> that sends the visitor to /contact-us.
 * It is a plain GET form, so it works in a server component without client JS.
 * The service name is passed as ?service=... so the contact page can prefill it.
 */
function ContactButton({
  service,
  variant = "dark",
  children = "Contact us",
}: {
  service?: string;
  variant?: "dark" | "white";
  children?: ReactNode;
}) {
  const styles =
    variant === "dark"
      ? "bg-black text-white shadow-[10px_12px_22px_-10px_rgba(0,0,0,0.4)] focus-visible:outline-black"
      : "bg-white text-black shadow-[12px_16px_28px_-12px_rgba(0,0,0,0.3)] focus-visible:outline-black";
  return (
    <form action="/contact-us" method="get">
      {service && <input type="hidden" name="service" value={service} />}
      <button
        type="submit"
        className={`inline-flex cursor-pointer rounded-full px-7 py-3.5 text-[15px] font-medium tracking-[-0.02em] transition-transform duration-300 hover:-translate-y-0.5 ${focus} ${styles}`}
      >
        {children}
      </button>
    </form>
  );
}

function ServiceCard({ s }: { s: Service }) {
  return (
    <li className="flex flex-col rounded-[28px] bg-white p-2.5 shadow-[0_30px_80px_-30px_rgba(0,0,0,0.2)] ring-1 ring-black/5 md:rounded-[36px]">
      <div className="flex flex-1 flex-col p-5 md:p-7">
        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-black text-white">
          {s.icon}
        </span>
        <h3 className="mt-6 text-[26px] font-medium leading-none tracking-[-0.05em] md:text-[30px]">
          {s.title}
        </h3>
        <p className="mt-2 text-[14px] tracking-[-0.02em] text-black/55 md:text-[15px]">
          {s.desc}
        </p>

        <p className="mt-5 text-[15px] leading-relaxed tracking-[-0.01em] text-black/80">
          {s.about}
        </p>

        <ul className="mt-6 space-y-3">
          {s.features.map((f) => (
            <li key={f} className="flex gap-3 text-[14px] leading-snug tracking-[-0.01em] text-black/75">
              <span
                className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-white"
                style={{ background: ACCENT }}
              >
                <Check size={12} aria-hidden="true" />
              </span>
              <span>{f}</span>
            </li>
          ))}
        </ul>

        <p className="mt-6 flex-1 rounded-2xl bg-[#f2f2f2] p-4 text-[14px] leading-relaxed text-black/65">
          <span className="font-medium text-black">Best for:</span> {s.bestFor}
        </p>

        <div className="mt-6">
          {s.href ? (
            <Link
              href={s.href}
              className={`inline-flex items-center gap-2 rounded-full bg-black px-7 py-3.5 text-[15px] font-medium tracking-[-0.02em] text-white shadow-[10px_12px_22px_-10px_rgba(0,0,0,0.4)] transition-transform duration-300 hover:-translate-y-0.5 focus-visible:outline-black ${focus}`}
            >
              {s.cta ?? "Learn more"}
              <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          ) : (
            <ContactButton service={s.title} />
          )}
        </div>
      </div>
    </li>
  );
}

export default function ServicesPage() {
  return (
    <main className={`${sans.className} w-full bg-[#fafafa] text-[#0b0b0b]`}>
      {/* Hero */}
      <section className="mx-auto flex max-w-[860px] flex-col items-center px-5 pb-12 pt-36 text-center md:pb-16 md:pt-44">
        <h1 className="text-[36px] font-medium leading-[1.1] tracking-[-0.05em] sm:text-5xl md:text-[60px]">
          Cloud and product engineering,
          <br />
          managed by one team
        </h1>
        <p className="mt-6 max-w-[620px] text-[16px] leading-relaxed tracking-[-0.02em] text-black/65 md:text-[18px]">
          We set up your infrastructure, build your product and keep both
          running. You get one partner who answers for the whole stack.
        </p>

        <div className="mt-9 flex flex-wrap justify-center gap-3">
          <ContactButton>Talk to our team</ContactButton>
        </div>

        <nav aria-label="Service groups" className="mt-8 flex flex-wrap justify-center gap-2">
          {groups.map((g) => (
            <a
              key={g.id}
              href={`#${g.id}`}
              className={`rounded-full bg-white px-5 py-2.5 text-[14px] font-medium tracking-[-0.02em] shadow-[6px_8px_18px_-10px_rgba(0,0,0,0.3)] ring-1 ring-black/5 transition-transform duration-300 hover:-translate-y-0.5 focus-visible:outline-black ${focus}`}
            >
              {g.label}
            </a>
          ))}
        </nav>
      </section>

      {/* Services */}
      <div id="services">
        {groups.map((group, i) => (
          <section
            key={group.id}
            id={group.id}
            className={`scroll-mt-20 ${i % 2 === 1 ? "bg-[#f3f4f6]" : ""}`}
          >
            <div className="mx-auto max-w-[1168px] px-4 py-16 md:px-8 md:py-24">
              <div className="mx-auto max-w-[640px] text-center">
                <h2 className="text-[32px] font-medium leading-[1.1] tracking-[-0.05em] md:text-[46px]">
                  {group.label}
                </h2>
                <p className="mt-4 text-[16px] leading-relaxed tracking-[-0.02em] text-black/65 md:text-[17px]">
                  {group.intro}
                </p>
              </div>

              <ul
                className={`mt-12 grid gap-6 md:mt-16 ${
                  group.items.length === 1
                    ? "mx-auto max-w-[560px]"
                    : "md:grid-cols-2 xl:grid-cols-3"
                }`}
              >
                {group.items.map((s) => (
                  <ServiceCard key={s.title} s={s} />
                ))}
              </ul>
            </div>
          </section>
        ))}
      </div>

      {/* Why us */}
      <section className="bg-black text-white">
        <div className="mx-auto max-w-[1040px] px-5 py-20 md:py-28">
          <h2 className="mx-auto max-w-[620px] text-center text-[32px] font-medium leading-[1.1] tracking-[-0.05em] md:text-[46px]">
            Why teams choose CodeVira Labs
          </h2>
          <div className="mt-14 grid gap-px overflow-hidden rounded-[28px] bg-white/10 sm:grid-cols-2">
            {reasons.map((r) => (
              <div key={r.title} className="bg-[#0b0b0b] p-8 md:p-10">
                <span className="text-white/90">{r.icon}</span>
                <h3 className="mt-5 text-[20px] font-medium tracking-[-0.03em]">
                  {r.title}
                </h3>
                <p className="mt-2 max-w-[40ch] text-[15px] leading-relaxed text-white/55">
                  {r.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section>
        <div className="mx-auto grid max-w-[1168px] gap-12 px-5 py-20 md:px-8 md:py-28 lg:grid-cols-[1fr_1.6fr]">
          <div>
            <h2 className="text-[32px] font-medium leading-[1.1] tracking-[-0.05em] md:text-[46px]">
              Got Questions?
              <br />
              We&apos;ve Got Answers
            </h2>
            <p className="mt-4 max-w-[360px] text-[15px] leading-relaxed text-black/60">
              Can&apos;t find your answer? Send us a message and we will reply
              within one business day.
            </p>
            <div className="mt-8">
              <ContactButton variant="white">Ask a question</ContactButton>
            </div>
          </div>

          <div className="border-t border-black/10">
            {faqs.map((f) => (
              <details key={f.q} className="group border-b border-black/10">
                <summary
                  className={`flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-[16px] tracking-[-0.02em] transition-colors hover:text-black/60 focus-visible:outline-black ${focus} [&::-webkit-details-marker]:hidden`}
                >
                  {f.q}
                  <Plus
                    size={18}
                    aria-hidden="true"
                    className="shrink-0 transition-transform duration-300 group-open:rotate-45"
                  />
                </summary>
                <p className="max-w-[640px] pb-6 text-[15px] leading-relaxed text-black/60">
                  {f.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-black px-5 py-20 text-center text-white md:py-28">
        <h2 className="mx-auto max-w-[640px] text-[30px] font-medium leading-[1.1] tracking-[-0.05em] md:text-[46px]">
          Ready to talk about your stack?
        </h2>
        <p className="mx-auto mt-5 max-w-[480px] text-[16px] tracking-[-0.02em] text-white/60">
          Tell us what you run today and what you want to ship next. We will
          reply with a plan.
        </p>
        <div className="mt-9 flex justify-center">
          <ContactButton variant="white">Book a demo</ContactButton>
        </div>
      </section>
    </main>
  );
}