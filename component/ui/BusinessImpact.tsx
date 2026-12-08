import { Inter } from "next/font/google";
import Image from "next/image";
import { ArrowRight, Gauge, MousePointerClick, Smartphone, UserRound } from "lucide-react";

const inter = Inter({ subsets: ["latin"], display: "swap" });

const defaults = {
  title: "The Business Impact of Web Development",
  description: "A well-built website helps people find you, understand what you offer and take action, while cutting the time your team spends on manual work.",
  photo: { src: "https://i.pinimg.com/736x/48/84/43/4884436f7bd89dda0778d86c146c2612.jpg", title: "Your Best Salesperson", text: "A clear, fast website explains your offer and collects enquiries for you." },
  stat: { value: "24/7", text: "Your website takes enquiries and orders, even after office hours." },
  feature: { value: "1", caption: "Team, design to launch", tag: "Development / Rework", title: "Reduce Development Rework", text: "Clear plans and prototypes mean fewer changes during the build.", linkLabel: "View our work", href: "#work" },
  journey: {
    title: "Reduce Visitor Drop-Off",
    text: "Fix slow pages and confusing steps so visitors keep moving instead of leaving.",
    points: [
      { title: "Page Speed", text: "Find what makes pages slow." },
      { title: "User Behaviour", text: "See where visitors get stuck." },
    ],
  },
  support: { value: "100%", text: "Responsive layouts, built to work on phones, tablets and desktops." },
};

// Pass any key to replace its default, e.g. <BusinessImpact title="..." />
export default function BusinessImpact(props: Partial<typeof defaults>) {
  const { title, description, photo, stat, feature, journey, support } = { ...defaults, ...props };
  const card = "overflow-hidden rounded-xl";
  const icons = [Gauge, UserRound];

  return (
    <section className={`${inter.className} bg-[#f9fafa] px-4 py-14 text-neutral-900 antialiased lg:py-20`}>
      <div className="mx-auto max-w-[420px] text-center">
        <h2 className="text-balance text-3xl font-medium leading-tight tracking-tight">{title}</h2>
      </div>
      <p className="mx-auto mt-5 max-w-[500px] text-center text-sm leading-relaxed text-neutral-500">{description}</p>

      <div className="mx-auto mt-12 grid max-w-[1180px] gap-2 md:grid-cols-2 lg:grid-cols-4">
        <article className={`${card} flex flex-col bg-white lg:row-span-2`}>
          <div className="relative min-h-[260px] flex-1 bg-stone-300">
            <Image src={photo.src} alt="" fill sizes="(min-width: 1024px) 250px, 100vw" className="object-cover" />
            <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-white to-transparent" />
          </div>
          <div className="p-4">
            <h3 className="font-medium">{photo.title}</h3>
            <p className="mt-2 text-xs leading-relaxed text-neutral-500">{photo.text}</p>
          </div>
        </article>

        <article className={`${card} flex min-h-[220px] flex-col items-center justify-center bg-gradient-to-b from-[#a8c8d8] to-[#d5e3ec] p-5 text-center`}>
          <p className="text-5xl font-medium text-white">{stat.value}</p>
          <p className="mt-4 text-xs leading-relaxed">{stat.text}</p>
        </article>

        <article className={`${card} grid gap-3 bg-gradient-to-r from-[#d3d0ec] to-[#e6dbea] p-3 sm:grid-cols-[40%_1fr] md:col-span-2`}>
          <div className="flex flex-col items-center justify-center rounded-xl bg-white/90 p-4 text-center">
            <MousePointerClick size={44} strokeWidth={1.25} className="text-neutral-400" />
            <p className="mt-4 text-4xl font-medium">{feature.value}</p>
            <p className="text-xs text-neutral-600">{feature.caption}</p>
          </div>
          <div className="self-center p-1">
            <span className="rounded-full bg-white px-3 py-1 text-[10px]">{feature.tag}</span>
            <h3 className="mt-3 text-lg font-medium leading-tight">{feature.title}</h3>
            <p className="mt-2 text-xs leading-relaxed text-neutral-600">{feature.text}</p>
            <a href={feature.href} className="mt-3 inline-flex items-center gap-2 border-b border-neutral-900 pb-1 text-xs">
              {feature.linkLabel} <ArrowRight size={13} />
            </a>
          </div>
        </article>

        <article className={`${card} flex min-h-[260px] flex-col bg-gradient-to-b from-white from-30% via-[#f8c4b8] to-[#ee6a5b] p-3 md:col-span-2`}>
          <h3 className="font-medium">{journey.title}</h3>
          <p className="mt-1 max-w-[240px] text-xs leading-relaxed text-neutral-600">{journey.text}</p>
          <div className="mt-auto flex flex-col-reverse gap-2 pt-6">
            {journey.points.map((point, i) => {
              const Icon = icons[i % icons.length];
              return (
                <div key={point.title} className={`flex w-fit items-center gap-3 rounded-xl border border-white/40 bg-white/30 p-2 pr-4 backdrop-blur ${i % 2 === 0 ? "" : "self-end"}`}>
                  <span className="rounded-lg bg-white p-2"><Icon size={18} /></span>
                  <p className="text-xs font-medium">
                    {point.title}
                    <span className="block font-normal text-neutral-700">{point.text}</span>
                  </p>
                </div>
              );
            })}
          </div>
        </article>

        <article className={`${card} flex min-h-[260px] flex-col items-center justify-between bg-gradient-to-b from-[#fffbe8] to-[#fdf0ac] p-5 text-center md:col-span-2 lg:col-span-1`}>
          <span className="mt-3 rounded-full bg-white/70 p-4 shadow-md"><Smartphone size={28} strokeWidth={1.5} className="text-neutral-500" /></span>
          <div>
            <p className="text-5xl font-medium">{support.value}</p>
            <p className="mt-3 text-xs leading-relaxed text-neutral-600">{support.text}</p>
          </div>
        </article>
      </div>
    </section>
  );
}