"use client";

import Image from "next/image";
import Link from "next/link";
import { Inter_Tight } from "next/font/google";
import {
  ArrowRight,
  CalendarDays,
  Code2,
  MonitorSmartphone,
  Cloud,
  LayoutGrid,
  Star,
  ShieldCheck,
  Megaphone,
  Database,
} from "lucide-react";
import type { IconType } from "react-icons";
import {
  SiReact, SiNextdotjs, SiTypescript, SiTailwindcss, SiNodedotjs,
  SiMongodb, SiPostgresql, SiFigma, SiDocker, SiGit,
} from "react-icons/si";

const font = Inter_Tight({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const icons = [
  Code2,
  MonitorSmartphone,
  Cloud,
  LayoutGrid,
  ShieldCheck,
  Megaphone,
  Database,
];

type TechStackItem = {
  name: string;
  color: string;
  symbol?: string;
  Icon?: IconType;
};

const techStackByService: Record<string, TechStackItem[]> = {
  cloud: [
    { name: "AWS", symbol: "AWS", color: "#FF9900" },
    { name: "Microsoft Azure", symbol: "AZ", color: "#0078D4" },
    { name: "Google Cloud", symbol: "GCP", color: "#4285F4" },
    { name: "Docker", Icon: SiDocker, color: "#2496ED" },
    { name: "Kubernetes", symbol: "K8s", color: "#326CE5" },
    { name: "Terraform", symbol: "TF", color: "#7B42BC" },
    { name: "Jenkins", symbol: "J", color: "#D24939" },
    { name: "GitHub Actions", symbol: "GH", color: "#2088FF" },
    { name: "Linux", symbol: "L", color: "#FCC624" },
    { name: "Nginx", symbol: "N", color: "#009639" },
  ],

  migration: [
    { name: "AWS", symbol: "AWS", color: "#FF9900" },
    { name: "Microsoft Azure", symbol: "AZ", color: "#0078D4" },
    { name: "Google Cloud", symbol: "GCP", color: "#4285F4" },
    { name: "VMware", symbol: "VM", color: "#607078" },
    { name: "Docker", Icon: SiDocker, color: "#2496ED" },
    { name: "Kubernetes", symbol: "K8s", color: "#326CE5" },
    { name: "Terraform", symbol: "TF", color: "#7B42BC" },
    { name: "MongoDB", Icon: SiMongodb, color: "#47A248" },
    { name: "PostgreSQL", Icon: SiPostgresql, color: "#4169E1" },
    { name: "Linux", symbol: "L", color: "#FCC624" },
  ],

  managedIT: [
    { name: "Microsoft 365", symbol: "M365", color: "#D83B01" },
    { name: "Microsoft Azure", symbol: "AZ", color: "#0078D4" },
    { name: "Windows Server", symbol: "WS", color: "#0078D4" },
    { name: "Linux", symbol: "L", color: "#FCC624" },
    { name: "AWS", symbol: "AWS", color: "#FF9900" },
    { name: "Docker", Icon: SiDocker, color: "#2496ED" },
    { name: "Nginx", symbol: "N", color: "#009639" },
    { name: "PostgreSQL", Icon: SiPostgresql, color: "#4169E1" },
    { name: "Git", Icon: SiGit, color: "#F05032" },
  ],

  itSupport: [
    { name: "Windows", symbol: "W", color: "#0078D4" },
    { name: "macOS", symbol: "Mac", color: "#555555" },
    { name: "Linux", symbol: "L", color: "#FCC624" },
    { name: "Microsoft 365", symbol: "M365", color: "#D83B01" },
    { name: "TeamViewer", symbol: "TV", color: "#0E8EE9" },
    { name: "AnyDesk", symbol: "AD", color: "#EF443B" },
    { name: "Google Workspace", symbol: "GW", color: "#4285F4" },
    { name: "Zoom", symbol: "Z", color: "#2D8CFF" },
  ],

  cyberSecurity: [
    { name: "Kali Linux", symbol: "Kali", color: "#557C94" },
    { name: "Wireshark", symbol: "WS", color: "#1679A7" },
    { name: "Cloudflare", symbol: "CF", color: "#F38020" },
    { name: "Cisco", symbol: "C", color: "#049FD9" },
    { name: "Fortinet", symbol: "F", color: "#DA291C" },
    { name: "CrowdStrike", symbol: "CS", color: "#E01F26" },
    { name: "OWASP", symbol: "OW", color: "#173E67" },
    { name: "Burp Suite", symbol: "BS", color: "#F36C21" },
    { name: "Nessus", symbol: "N", color: "#00AEEF" },
    { name: "Linux", symbol: "L", color: "#FCC624" },
  ],

  webDevelopment: [
    { name: "React", Icon: SiReact, color: "#149ECA" },
    { name: "Next.js", Icon: SiNextdotjs, color: "#000000" },
    { name: "TypeScript", Icon: SiTypescript, color: "#3178C6" },
    { name: "Tailwind CSS", Icon: SiTailwindcss, color: "#06B6D4" },
    { name: "Node.js", Icon: SiNodedotjs, color: "#5FA04E" },
    { name: "MongoDB", Icon: SiMongodb, color: "#47A248" },
    { name: "PostgreSQL", Icon: SiPostgresql, color: "#4169E1" },
    { name: "Figma", Icon: SiFigma, color: "#F24E1E" },
    { name: "Docker", Icon: SiDocker, color: "#2496ED" },
    { name: "Git", Icon: SiGit, color: "#F05032" },
  ],

  mobileDevelopment: [
    { name: "React Native", Icon: SiReact, color: "#149ECA" },
    { name: "Flutter", symbol: "FL", color: "#02569B" },
    { name: "Android", symbol: "A", color: "#3DDC84" },
    { name: "iOS", symbol: "iOS", color: "#555555" },
    { name: "Expo", symbol: "EX", color: "#000020" },
    { name: "Firebase", symbol: "FB", color: "#FFCA28" },
    { name: "Node.js", Icon: SiNodedotjs, color: "#5FA04E" },
    { name: "PostgreSQL", Icon: SiPostgresql, color: "#4169E1" },
    { name: "MongoDB", Icon: SiMongodb, color: "#47A248" },
    { name: "Git", Icon: SiGit, color: "#F05032" },
  ],

  uiux: [
    { name: "Figma", Icon: SiFigma, color: "#F24E1E" },
    { name: "Adobe XD", symbol: "XD", color: "#FF61F6" },
    { name: "Sketch", symbol: "SK", color: "#F7B500" },
    { name: "Framer", symbol: "FR", color: "#0055FF" },
    { name: "Photoshop", symbol: "PS", color: "#31A8FF" },
    { name: "Illustrator", symbol: "AI", color: "#FF9A00" },
    { name: "Miro", symbol: "M", color: "#FFD02F" },
    { name: "FigJam", symbol: "FJ", color: "#9747FF" },
  ],

  seo: [
    { name: "Google Search Console", symbol: "GSC", color: "#4285F4" },
    { name: "Google Analytics", symbol: "GA", color: "#E37400" },
    { name: "Semrush", symbol: "S", color: "#FF642D" },
    { name: "Ahrefs", symbol: "A", color: "#FF8C00" },
    { name: "Screaming Frog", symbol: "SF", color: "#70AD47" },
    { name: "Google Trends", symbol: "GT", color: "#4285F4" },
    { name: "WordPress", symbol: "WP", color: "#21759B" },
    { name: "Schema.org", symbol: "SC", color: "#555555" },
  ],

  socialMedia: [
    { name: "Meta Business Suite", symbol: "M", color: "#0866FF" },
    { name: "Instagram", symbol: "IG", color: "#E4405F" },
    { name: "Facebook", symbol: "FB", color: "#1877F2" },
    { name: "LinkedIn", symbol: "IN", color: "#0A66C2" },
    { name: "YouTube", symbol: "YT", color: "#FF0000" },
    { name: "Buffer", symbol: "B", color: "#168EEA" },
    { name: "Hootsuite", symbol: "HS", color: "#143059" },
    { name: "Canva", symbol: "C", color: "#00C4CC" },
  ],

  paidAdvertising: [
    { name: "Google Ads", symbol: "GA", color: "#4285F4" },
    { name: "Meta Ads", symbol: "MA", color: "#0866FF" },
    { name: "LinkedIn Ads", symbol: "LA", color: "#0A66C2" },
    { name: "Google Analytics", symbol: "GA", color: "#E37400" },
    { name: "Google Tag Manager", symbol: "GTM", color: "#246FDB" },
    { name: "Google Merchant Center", symbol: "GMC", color: "#4285F4" },
    { name: "TikTok Ads", symbol: "TT", color: "#000000" },
  ],

  contentMarketing: [
    { name: "WordPress", symbol: "WP", color: "#21759B" },
    { name: "Canva", symbol: "C", color: "#00C4CC" },
    { name: "Grammarly", symbol: "G", color: "#15C39A" },
    { name: "HubSpot", symbol: "HS", color: "#FF7A59" },
    { name: "Mailchimp", symbol: "MC", color: "#FFE01B" },
    { name: "Google Docs", symbol: "GD", color: "#4285F4" },
    { name: "ChatGPT", symbol: "AI", color: "#10A37F" },
  ],
  
  aiIntegration: [
    { name: "OpenAI", symbol: "AI", color: "#10A37F" },
    { name: "Google Gemini", symbol: "G", color: "#4285F4" },
    { name: "Anthropic Claude", symbol: "C", color: "#D97757" },
    { name: "LangChain", symbol: "LC", color: "#1C3C3C" },
    { name: "LlamaIndex", symbol: "LI", color: "#6C63FF" },
    { name: "Pinecone", symbol: "P", color: "#000000" },
    { name: "MongoDB Vector Search", Icon: SiMongodb, color: "#47A248" },
    { name: "PostgreSQL", Icon: SiPostgresql, color: "#4169E1" },
    { name: " n8n", symbol: "n8n", color: "#EA4B71" },
    { name: "Vercel AI SDK", symbol: "AI", color: "#000000" },
    { name: "Hugging Face", symbol: "HF", color: "#FFD21E" },
    { name: "Redis", symbol: "R", color: "#DC382D" },
  ],

  dataAnalytics: [
    { name: "Python", symbol: "Py", color: "#3776AB" },
    { name: "SQL", symbol: "SQL", color: "#4479A1" },
    { name: "Power BI", symbol: "BI", color: "#F2C811" },
    { name: "Tableau", symbol: "T", color: "#E97627" },
    { name: "Microsoft Excel", symbol: "XL", color: "#217346" },
    { name: "Google Analytics", symbol: "GA", color: "#E37400" },
    { name: "Google Looker Studio", symbol: "LS", color: "#4285F4" },
    { name: "Apache Spark", symbol: "SP", color: "#E25A1C" },
    { name: "Pandas", symbol: "PD", color: "#150458" },
    { name: "NumPy", symbol: "NP", color: "#013243" },
    { name: "PostgreSQL", Icon: SiPostgresql, color: "#4169E1" },
    { name: "MongoDB", Icon: SiMongodb, color: "#47A248" },
  ],
};

const getTechStack = (title = "") => {
  const value = title.toLowerCase();

  if (value.includes("cloud migration")) {
    return techStackByService.migration;
  }

  if (value.includes("cloud")) {
    return techStackByService.cloud;
  }

  if (value.includes("managed it")) {
    return techStackByService.managedIT;
  }

  if (value.includes("it support")) {
    return techStackByService.itSupport;
  }

  if (value.includes("cyber") || value.includes("security")) {
    return techStackByService.cyberSecurity;
  }

  if (value.includes("mobile app") || value.includes("mobile development")) {
    return techStackByService.mobileDevelopment;
  }

  if (value.includes("ui/ux") || value.includes("design")) {
    return techStackByService.uiux;
  }

  if (value.includes("seo")) {
    return techStackByService.seo;
  }

  if (value.includes("social media")) {
    return techStackByService.socialMedia;
  }

  if (value.includes("paid advertising") || value.includes("paid ads")) {
    return techStackByService.paidAdvertising;
  }

  if (value.includes("content marketing")) {
    return techStackByService.contentMarketing;
  }

  if (
    value.includes("ai integration") ||
    value.includes("artificial intelligence") ||
    value.includes("ai automation") ||
    value.includes("ai development") ||
    value.includes("chatbot") ||
    value.includes("ai agent") ||
    value.includes("generative ai")
  ) {
    return techStackByService.aiIntegration;
  }

  if (
    value.includes("data analytics") ||
    value.includes("data analysis") ||
    value.includes("business intelligence") ||
    value.includes("data visualization") ||
    value.includes("data visualisation") ||
    value.includes("dashboard development") ||
    value.includes("predictive analytics")
  ) {
    return techStackByService.dataAnalytics;
  }

  if (
    value.includes("web") ||
    value.includes("website") ||
    value.includes("application development")
  ) {
    return techStackByService.webDevelopment;
  }

  return techStackByService.webDevelopment;
};

export type ServiceHeroProps = {
  title?: string;
  description?: string;
  image?: string;
  imageAlt?: string;
  tags?: string[];
  primaryCta?: {
    label: string;
    href: string;
  };
  secondaryCta?: {
    label: string;
    href: string;
  };
  reviewText?: string;
  clients?: {
    name: string;
    logo?: string;
  }[];
};

export default function ServiceHero({
  title = "Website and Web Application Development Services",
  description = "Your website should do more than look good. We design and develop high-performing digital experiences that help businesses attract customers, generate enquiries and grow.",
  image = "/ms.png",
  imageAlt = "Hand holding a smartphone displaying a mobile application",
  tags = [
    "Website Development",
    "UI/UX Design",
    "Mobile App Development",
    "E-Commerce Development",
    "Custom Software",
  ],
  primaryCta = {
    label: "Book a Call",
    href: "/contact-us",
  },
  secondaryCta = {
    label: "View Our Work",
    href: "/case-studies",
  },
  reviewText,
  clients = [],
}: ServiceHeroProps) {

  const techStack = getTechStack(title);
  return (
    <section
      className={`${font.className} relative isolate overflow-hidden bg-[#f3f4f6] text-[#111]`}
    >
      <style jsx>{`
        @keyframes service-marquee {
          from {
            transform: translateX(0);
          }
          to {
            transform: translateX(-50%);
          }
        }

        .service-marquee {
          animation: service-marquee 32s linear infinite;
        }

        .service-marquee:hover {
          animation-play-state: paused;
        }

        @keyframes tech-flip {
          from {
            opacity: 0;
            transform: perspective(600px) rotateY(-55deg);
          }
          to {
            opacity: 1;
            transform: perspective(600px) rotateY(0);
          }
        }

        .tech-card {
          animation: tech-flip 0.7s ease-out backwards;
        }

        @media (prefers-reduced-motion: reduce) {
          .tech-card,
          .service-marquee {
            animation: none;
          }
        }
      `}</style>

      <div className="relative mx-auto max-w-7xl flex flex-col px-5 pt-24 sm:px-6 md:px-12 lg:block lg:px-16 lg:pt-36">

        {/* Hero content */}
        <div className="contents lg:relative lg:grid lg:min-h-[640px] lg:grid-cols-[58%_42%] lg:content-start">

          {/* Left content */}
          <div className="relative z-20 w-full min-w-0 max-w-[690px]">

            <h1 className="max-w-[650px] text-[36px] font-medium leading-[1.12] tracking-[-0.055em] sm:text-5xl lg:text-[52px]">
              {title}
            </h1>

            <p className="mt-6 max-w-[600px] text-[15px] font-light leading-[1.8] tracking-[-0.015em] text-neutral-600 md:text-[17px]">
              {description}
            </p>

            {/* CTA buttons */}
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">

              <Link
                href={primaryCta.href}
                className="group inline-flex items-center justify-center gap-3 rounded-full bg-black px-6 py-3.5 text-sm font-medium text-white shadow-lg shadow-black/15 transition-all duration-300 hover:-translate-y-1 hover:bg-neutral-800"
              >
                {primaryCta.label}
                <CalendarDays size={16} />
              </Link>

              <Link
                href={secondaryCta.href}
                className="group inline-flex items-center justify-center gap-3 rounded-full bg-white px-6 py-3.5 text-sm font-medium text-black shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
              >
                {secondaryCta.label}
                <ArrowRight
                  size={16}
                  className="transition-transform group-hover:translate-x-1"
                />
              </Link>

            </div>

            {/* Reviews */}
            {reviewText && (
              <div className="mt-9 flex flex-wrap items-center gap-2 text-sm">

                <div className="flex gap-1 text-red-500">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star
                      key={star}
                      size={16}
                      fill="currentColor"
                      strokeWidth={1}
                    />
                  ))}
                </div>

                <span className="text-neutral-700">
                  {reviewText}
                </span>

              </div>
            )}

            {/* Scrolling service tags */}
            <div className="mt-10 max-w-[700px] lg:mt-16 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_90%,transparent)]">

              <div className="service-marquee flex w-max">

                {[0, 1].map((copy) => (
                  <ul
                    key={copy}
                    aria-hidden={copy === 1}
                    className="flex gap-3 pr-3"
                  >
                    {tags.map((tag, index) => {
                      const Icon = icons[index % icons.length];

                      return (
                        <li
                          key={`${copy}-${tag}`}
                          className="flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full border border-black/[0.03] bg-white px-4 py-2.5 text-[13px] text-neutral-800 shadow-sm"
                        >
                          <Icon size={15} />
                          {tag}
                        </li>
                      );
                    })}
                  </ul>
                ))}

              </div>
            </div>

          </div>

          {/* Right hand + mobile image */}
          <div className="relative order-2 ml-8 mt-6 h-[420px] sm:h-[540px] lg:order-none lg:absolute lg:bottom-0 lg:right-0 lg:top-[-65px] lg:mt-0 lg:h-auto lg:w-[48%]">

            <Image
              src={image}
              alt={imageAlt}
              fill
              priority
              sizes="(min-width: 1024px) 48vw, 100vw"
              className="object-contain object-bottom [mask-image:linear-gradient(to_bottom,black_65%,transparent_98%)]"
            />

            {/* Bottom blur */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-[30%] backdrop-blur-md [mask-image:linear-gradient(to_bottom,transparent,black_70%)]"
            />

          </div>

        </div>

        {/* Tools and technologies */}
<div className="relative z-20 order-1 mt-10 lg:mt-12 lg:pb-10">
  <ul className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-5">
    {techStack.map(({ name, Icon, color, symbol }, index) => (
      <li
        key={name}
        style={{ animationDelay: `${index * 80}ms` }}
        className="tech-card flex h-[72px] items-center justify-center gap-2 rounded-lg bg-white px-2 transition-all duration-300 hover:-translate-y-1 hover:shadow-md sm:h-[96px] sm:gap-3 lg:h-[120px]"
      >
        {Icon ? (
          <Icon
            aria-hidden="true"
            color={color}
            className="shrink-0 text-2xl lg:text-3xl"
          />
        ) : (
          <span
            className="flex h-8 min-w-8 shrink-0 items-center justify-center rounded-md px-1 text-xs font-bold"
            style={{
              color,
              backgroundColor: `${color}15`,
            }}
          >
            {symbol}
          </span>
        )}

        <span className="text-center text-[12px] font-semibold text-neutral-800 sm:text-sm">
          {name}
        </span>
      </li>
    ))}
  </ul>

  <p className="mt-6 text-center text-sm text-neutral-800 sm:text-lg">
    Tools and technologies we build with
  </p>
</div>

        {/* Client logos */}
        {clients.length > 0 && (
          <div className="relative z-20 order-1 mt-8 pb-10 lg:mt-0">

            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-5">

              {clients.map((client) => (
                <div
                  key={client.name}
                  className="relative flex h-[88px] items-center justify-center overflow-hidden rounded-lg bg-white px-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
                >
                  {client.logo ? (
                    <Image
                      src={client.logo}
                      alt={client.name}
                      fill
                      sizes="180px"
                      className="object-contain p-5"
                    />
                  ) : (
                    <span className="text-center text-sm font-semibold tracking-tight text-neutral-700">
                      {client.name}
                    </span>
                  )}
                </div>
              ))}

            </div>

          </div>
        )}

      </div>
    </section>
  );
}