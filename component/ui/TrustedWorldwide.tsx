import { Inter } from "next/font/google";
import { MapPin } from "lucide-react";

const inter = Inter({ subsets: ["latin"], display: "swap" });

type Props = {
  title?: string;
  description?: string;
  mapSrc?: string; // optional transparent world map image, e.g. "/images/world-dots.png"
  cities?: { name: string; x: number; y: number; color: string }[]; // x and y are percentages
  stats?: { value: string; text: string }[];
};

const defaultCities = [
  { name: "New York", x: 24, y: 42, color: "#ea580c" },
  { name: "Dhaka", x: 41, y: 55, color: "#16a34a" },
  { name: "Dubai", x: 56, y: 28, color: "#c026d3" },
  { name: "KSA", x: 70, y: 68, color: "#0284c7" },
];

// Replace "00+" with your real numbers
const defaultStats = [
  { value: "00+", text: "Years of hands-on experience in web, app and software development." },
  { value: "00+", text: "Projects delivered for startups, growing businesses and established teams." },
  { value: "00+", text: "Companies that have trusted our team with their digital products." },
];

export default function TrustedWorldwide({
  title = "Trusted by Businesses Worldwide",
  description = "From new ideas to established platforms, we build websites, apps and business software that simplify work and scale with you.",
  mapSrc,
  cities = defaultCities,
  stats = defaultStats,
}: Props) {
  return (
    <section className={`${inter.className} overflow-hidden bg-white px-6 py-16 text-center text-neutral-900 antialiased lg:py-24`}>
      <h2 className="mx-auto max-w-[340px] text-balance text-3xl font-medium leading-tight tracking-tight">{title}</h2>
      <p className="mx-auto mt-5 max-w-[440px] text-sm leading-relaxed text-neutral-500">{description}</p>

      <div className="relative mx-auto mt-10 h-64 max-w-[900px]">
        {mapSrc ? (
          <img src={mapSrc} alt="" className="h-full w-full object-contain opacity-40" />
        ) : (
          // Dotted globe, faded towards the bottom
          <div aria-hidden className="absolute left-1/2 top-0 aspect-square w-[120%] -translate-x-1/2 rounded-full bg-[radial-gradient(#a3a3a3_1.2px,transparent_1.5px)] [background-size:8px_8px] [mask-image:linear-gradient(to_bottom,black,transparent_30%)]" />
        )}
        {cities.map((city) => (
          <span key={city.name} className="absolute flex -translate-x-1/2 items-center gap-1.5 rounded-full border border-neutral-200 bg-white py-1 pl-1 pr-3 text-[11px] font-medium shadow-md" style={{ left: `${city.x}%`, top: `${city.y}%` }}>
            <span className="rounded-full p-1 text-white" style={{ backgroundColor: city.color }}>
              <MapPin size={12} />
            </span>
            <span className="whitespace-nowrap">{city.name}</span>
          </span>
        ))}
      </div>

      <dl className="mx-auto mt-4 grid max-w-[720px] gap-8 md:grid-cols-3">
        {stats.map((stat) => (
          <div key={stat.text} className="flex flex-col border-b border-neutral-200 pb-7">
            <dt className="order-2 mx-auto mt-4 max-w-[200px] text-sm leading-relaxed text-neutral-500">{stat.text}</dt>
            <dd className="order-1 text-4xl font-medium tabular-nums">{stat.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}