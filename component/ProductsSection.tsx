import type { JSX } from "react";
import Image from "next/image";
import { Inter } from "next/font/google";

const inter = Inter({ subsets: ["latin"], display: "swap" });
/* ---------- Types ---------- */

type ProductStatus = "live" | "in-process";

interface ProductImage {
  readonly src: string;
  readonly alt: string;
}

interface Product {
  readonly id: string;
  readonly title: string;
  readonly category: string;
  readonly description: string;
  readonly status: ProductStatus;
  readonly image: ProductImage;
}

/* ---------- Data ----------
   Put your images in /public/images/products/ using these file names,
   or change the src values below. */

const PRODUCTS: readonly Product[] = [
  {
    id: "sales-crm",
    title: "AI Powered Sales CRM",
    category: "Sales",
    description:
      "Track leads, score deals and get next-step suggestions, all in one pipeline.",
    status: "live",
    image: {
      src: "https://i.pinimg.com/1200x/ae/e0/5b/aee05bb3068f0e0ecc281ea1639d5da9.jpg",
      alt: "AI Powered Sales CRM dashboard showing a lead pipeline",
    },
  },
  {
    id: "order-management",
    title: "Order Management Software",
    category: "Operations",
    description:
      "Follow every order from placement to delivery without switching tools.",
    status: "live",
    image: {
      src: "https://i.pinimg.com/1200x/a0/83/82/a08382f1944fa5d062bb3a746b5a7014.jpg",
      alt: "Order Management Software screen listing orders and their status",
    },
  },
  {
    id: "hrm",
    title: "Human Resource Management",
    category: "People",
    description:
      "Hiring, attendance, leave and payroll for your team in a single place.",
    status: "live",
    image: {
      src: "https://i.pinimg.com/736x/fa/25/68/fa25688c022bc19d9aab83314a4d145a.jpg",
      alt: "Human Resource Management dashboard with employee and leave overview",
    },
  },
  {
    id: "ai-chatbot",
    title: "AI Powered Chatbot",
    category: "Support",
    description:
      "Answers customer questions instantly and hands over to your team when needed.",
    status: "live",
    image: {
      src: "https://i.pinimg.com/1200x/fb/4e/52/fb4e5248d47c8bc949b7bee204de0703.jpg",
      alt: "AI Powered Chatbot conversation with a customer",
    },
  },
  {
    id: "ai-agent",
    title: "AI Agent",
    category: "Automation",
    description:
      "Give it a task and it works through the steps across your tools for you.",
    status: "live",
    image: {
      src: "https://i.pinimg.com/736x/79/62/82/7962828a6bcb28e29a5a512916851852.jpg",
      alt: "AI Agent interface showing a task being completed step by step",
    },
  },
  {
    id: "health-assistant",
    title: "AI Powered Health Assistance",
    category: "Healthcare",
    description:
      "Helps people understand symptoms, track routines and prepare for doctor visits.",
    status: "in-process",
    image: {
      src: "https://i.pinimg.com/736x/2b/d7/01/2bd701c9d3ab962c4a06deaa58dc0561.jpg",
      alt: "AI Powered Health Assistance app preview",
    },
  },
];

/* ---------- Card ---------- */

interface ProductCardProps {
  readonly product: Product;
}

function ProductCard({ product }: ProductCardProps): JSX.Element {
  const { id, title, category, description, status, image } = product;
  const headingId = `product-${id}`;

  return (
    <article
      aria-labelledby={headingId}
      className="rounded-[18px] border border-neutral-200 bg-neutral-100 p-3.5 dark:border-neutral-800 dark:bg-neutral-900"
    >
      <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-neutral-50 dark:bg-neutral-800">
        <Image
          src={image.src}
          alt={image.alt}
          fill
          sizes="(min-width: 1024px) 340px, (min-width: 640px) 45vw, 100vw"
          className="object-cover"
        />
      </div>

      <div className="px-2 pb-2 pt-[18px]">
        <div className="mb-3 flex flex-wrap gap-2">
          <span className="rounded-md border border-neutral-200 bg-white px-2.5 py-1 text-xs text-neutral-500 dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-400">
            {category}
          </span>
          {status === "in-process" ? (
            <span className="rounded-md border border-amber-200 bg-amber-50 px-2.5 py-1 text-xs text-amber-800 dark:border-amber-900 dark:bg-amber-950 dark:text-amber-300">
              In process
            </span>
          ) : null}
        </div>

        <h3
          id={headingId}
          className="mb-1.5 text-xl font-semibold tracking-tight text-neutral-950 dark:text-neutral-50"
        >
          {title}
        </h3>
        <p className="text-sm leading-relaxed text-neutral-500 dark:text-neutral-400">
          {description}
        </p>
      </div>
    </article>
  );
}

/* ---------- Section ---------- */

export default function ProductsSection(): JSX.Element {
  return (
    <div className="bg-neutral-50 dark:bg-neutral-50">
    <section
      aria-labelledby="products-heading"
      className={`${inter.className} mx-auto max-w-[1180px] px-6 pb-24 pt-16 `}
    >
      <header className="mb-12 text-center">
        <span className="inline-block  border-b border-neutral-200 bg-neutral-50 px-4 py-1.5 text-[13px] text-neutral-500 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-400">
          Our Products
        </span>
        <h2
          id="products-heading"
          className="mx-auto mb-3 mt-5 max-w-[14ch] text-[clamp(30px,5vw,44px)] font-semibold leading-[1.1] tracking-tight text-neutral-950 dark:text-neutral-50"
        >
          Products We Design And Build
        </h2>
        <p className="mx-auto max-w-[44ch] text-[15px] leading-normal text-neutral-500 dark:text-neutral-400">
          Software and AI tools we have built for startups and growing companies.
        </p>
      </header>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {PRODUCTS.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
    </div>
  );
}