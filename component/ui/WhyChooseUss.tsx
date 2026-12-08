import { Inter } from "next/font/google";
import { Code2, LifeBuoy, ShieldCheck, Workflow, type LucideIcon } from "lucide-react";

const inter = Inter({ subsets: ["latin"], display: "swap" });

type Feature = { icon: LucideIcon; title: string; text: string };

type Props = {
  title?: string;
  description?: string;
  features?: Feature[];
};

const itFeatures: Feature[] = [
  { icon: Workflow, title: "Complex Work Made Simple", text: "We turn scattered spreadsheets and manual steps into clear systems, including sales CRMs, dashboards and automated workflows." },
  { icon: Code2, title: "Built for Your Business", text: "Websites, web apps and mobile apps planned around how your team and customers work, with room to grow." },
  { icon: ShieldCheck, title: "Secure and Reliable", text: "We plan for access control, backups, testing and updates from the start, so your systems hold up in daily use." },
  { icon: LifeBuoy, title: "Support After Launch", text: "Our work continues after go-live with bug fixes, improvements and help for your team when they need it." },
];

export default function WhyChooseUs2({
  title = "Work With a Tech Team That Knows What Your Business Needs",
  description = "From websites and apps to CRMs and ongoing support, we turn complex requirements into clear, usable solutions.",
  features = itFeatures,
}: Props) {
  return (
    <section className={`${inter.className} bg-neutral-950 px-6 py-16 text-center text-white antialiased lg:py-24`}>
      <h2 className="mx-auto max-w-[520px] text-balance text-3xl font-medium leading-tight tracking-tight">{title}</h2>
      <p className="mx-auto mt-5 max-w-[420px] text-sm leading-relaxed text-neutral-400">{description}</p>

      <div className="mx-auto mt-12 grid max-w-[1180px] md:grid-cols-2 md:gap-x-7">
        {features.map(({ icon: Icon, title, text }, i) => (
          <article
            key={title}
            className={`relative px-4 py-8 ${i > 0 ? "border-t border-white/10" : ""} ${i === 1 ? "md:border-t-0" : ""}`}
          >
            {/* Vertical divider between the two columns */}
            {i % 2 === 1 && <span aria-hidden className="absolute -left-3.5 bottom-4 top-4 hidden w-px bg-white/10 md:block" />}
            <Icon size={28} strokeWidth={1.5} className="mx-auto" />
            <h3 className="mt-7 font-medium">{title}</h3>
            <p className="mx-auto mt-3 max-w-[270px] text-sm leading-relaxed text-neutral-400">{text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}