import Link from "next/link";
import { Inter_Tight } from "next/font/google";
import { Download } from "lucide-react";

const font = Inter_Tight({ subsets: ["latin"], weight: ["300", "400", "500"] });

/* ---------- EDIT YOUR DETAILS HERE ---------- */
const email = "info@codevira.com"; // placeholder
const phones = ["91 97823 21210"]; // placeholder
const locations = [{ city: "Head Office", address: "66/188, Heera path, Sanganer, Mansarovar, Jaipur – 302020, Rajasthan" }];
const deckUrl = "/company-deck.pdf"; // put the PDF in /public

const services = [
  ["Cloud Consulting", "/services/cloud-consulting"],
  ["Managed IT Services", "/services/managed-it-services"],
  ["Web Development", "/services/web-development"],
  ["UI/UX Design", "/services/ui-ux"],
  ["SEO", "/services/seo"],
  ["Social Media Marketing", "/services/social-media-marketing"],
  ["Paid Advertising", "/services/paid-advertising"],
  ["Content Marketing", "/services/content-marketing"],
  ["Data Analytics", "/services/data-analytics"],
  ["AI Integration", "/services/ai-integration"],
];

const quickLinks = [
  ["About", "/about"],
  ["Services", "/services"],
  ["Case Studies", "/case-studies"],
  ["Blog", "/blog"],
  ["Contact Us", "/contact-us"],
];

const socials = [
  ["Facebook", "#"],
  ["LinkedIn", "#"],
  ["Instagram", "#"],
  ["(X) Twitter", "#"],
  ["YouTube", "#"],
];

const legal = [
  ["Terms of Service", "/terms"],
  ["Privacy Policy", "/privacy-policy"]
];

const prompt = encodeURIComponent("Tell me about CodeVira Labs and its services");
const aiLinks = [
  ["ChatGPT", `https://chatgpt.com/?q=${prompt}`],
  ["Perplexity", `https://www.perplexity.ai/search?q=${prompt}`],
  ["Claude", `https://claude.ai/new?q=${prompt}`],
  ["Grok", `https://grok.com/?q=${prompt}`],
];

const linkClass = "text-[15px] text-neutral-600 transition-colors hover:text-black";
const labelClass = "mb-6 text-xs font-light text-neutral-500";

function LinkList({ items }: { items: string[][] }) {
  return (
    <ul className="space-y-3.5">
      {items.map(([label, href]) => (
        <li key={label}>
          <Link href={href} className={linkClass}>
            {label}
          </Link>
        </li>
      ))}
    </ul>
  );
}

export default function Footer() {
  return (
    <footer className={`${font.className} w-full bg-white text-black`}>
      <div className="mx-auto max-w-[1360px] px-6">
        {/* Top: brand + Ask AI */}
        <div className="flex flex-col justify-between gap-8 border-b border-neutral-200 py-10 md:flex-row">
          <div>
            <Link href="/" className="text-3xl font-medium tracking-tight">
              CodeVira Labs
            </Link>
            <p className="mt-4 max-w-md font-light leading-relaxed text-neutral-700">
              We build, run and grow digital businesses with cloud, managed IT,
              web and app development, and digital marketing.
            </p>
          </div>
          <div className="md:text-right">
            <p className="mb-4 text-sm text-neutral-700">Ask AI about CodeVira Labs</p>
            <div className="flex flex-wrap gap-2 md:justify-end">
              {aiLinks.map(([label, href]) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full bg-neutral-100 px-4 py-2 text-sm hover:bg-neutral-200"
                >
                  {label}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="grid gap-14 py-12 lg:grid-cols-[2fr_3fr] lg:gap-20">
          {/* Left: headline, contact, deck */}
          <div>
            <h2 className="text-3xl font-medium leading-snug tracking-tight">
              Your tech, handled.
              <br />
              Your business, growing.
            </h2>

            <div className="mt-8 flex flex-wrap gap-12">
              <div>
                <p className="mb-2 text-xs font-light text-neutral-500">Drop us a line</p>
                <a href={`mailto:${email}`}>{email}</a>
              </div>
              <div>
                <p className="mb-2 text-xs font-light text-neutral-500">Call us</p>
                {phones.map((p) => (
                  <a key={p} href={`tel:${p.replace(/\s/g, "")}`} className="block">
                    {p}
                  </a>
                ))}
              </div>
            </div>

            <a
              href={deckUrl}
              download
              className="mt-20 inline-flex items-center gap-4 rounded-full bg-black py-2 pl-2 pr-6 text-white shadow-[-24px_28px_30px_-12px_rgba(0,0,0,0.3)] transition-transform hover:-translate-y-0.5"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-black">
                <Download className="h-5 w-5" />
              </span>
              Company Deck
            </a>
          </div>

          {/* Right: links + locations */}
          <div>
            <div className="grid grid-cols-2 gap-8 border-b border-neutral-200 pb-12 md:grid-cols-[2.4fr_1fr_1fr]">
             <div className="col-span-2 md:col-span-1">
  <h3 className={labelClass}>Services</h3>

  <ul className="grid grid-flow-col grid-cols-2 grid-rows-5 gap-x-6 gap-y-3.5">
    {services.map(([label, href]) => (
      <li key={label}>
        <Link href={href} className={linkClass}>
          {label}
        </Link>
      </li>
    ))}
  </ul>
</div>
              <div>
                <h3 className={labelClass}>Quick Links</h3>
                <LinkList items={quickLinks} />
              </div>
              <div>
                <h3 className={labelClass}>Follow Us</h3>
                <LinkList items={socials} />
              </div>
            </div>

            <div className="pt-10">
              <h3 className={labelClass}>Our location</h3>
              <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-4">
                {locations.map((l) => (
                  <address key={l.city} className="not-italic">
                    <p className="mb-2 text-sm font-medium">{l.city}</p>
                    <p className="text-sm font-light text-neutral-700">{l.address}</p>
                  </address>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="bg-[#0a0a0a] text-sm text-neutral-300">
        <div className="mx-auto flex max-w-[1360px] flex-col items-center justify-between gap-4 px-6 py-6 text-center md:flex-row">
          <p>
            © {new Date().getFullYear()} CodeVira Labs Private Limited | All Rights Reserved.
          </p>
          <nav className="flex flex-wrap justify-center gap-6">
            {legal.map(([label, href]) => (
              <Link key={label} href={href} className="hover:text-white">
                {label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}