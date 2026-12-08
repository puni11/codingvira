import Link from "next/link";
import Image from "next/image";
import { Inter_Tight, Instrument_Serif } from "next/font/google";

const sans = Inter_Tight({ subsets: ["latin"], weight: ["300", "400", "500"] });
const serif = Instrument_Serif({ subsets: ["latin"], weight: "400", style: "italic" });

type Post = {
  slug: string;
  category: string;
  readTime: string;
  title: string;
  description: string;
  cover: [string, string, string]; // line 1, big word, line 3
  accent: string;
  bg: string;
  image?: string; // optional: path in /public replaces the generated cover
};

const posts: Post[] = [
  {
    slug: "agentic-ai-managed-it-2026",
    category: "AI",
    readTime: "8 min",
    title: "Agentic AI in Managed IT: What to Automate in 2026",
    description:
      "Where AI agents can help with ticket triage, patching and incident response, and where a human should still approve each action.",
    cover: ["How to use", "Agentic AI", "in IT operations"],
    accent: "#e9ff3d",
    bg: "radial-gradient(circle at 70% 90%, #2456b8, #07163a 70%)",
  },
  {
    slug: "finops-ai-cloud-costs-2026",
    category: "Cloud",
    readTime: "7 min",
    title: "FinOps for AI: Keeping Cloud Bills Under Control in 2026",
    description:
      "Practical ways to track GPU and model API spend, set budgets, and choose the right size of model for each workload.",
    cover: ["Cloud costs", "FinOps", "for AI workloads"],
    accent: "#4dffa6",
    bg: "radial-gradient(circle at 50% 0%, #0d6b43, #020a06 65%)",
  },
  {
    slug: "generative-engine-optimization-2026",
    category: "Marketing",
    readTime: "6 min",
    title: "SEO to GEO: Getting Found in AI Search in 2026",
    description:
      "How to structure your content so AI answer engines can understand and cite it, without giving up classic SEO basics.",
    cover: ["Getting found in", "AI Search", "SEO meets GEO"],
    accent: "#ffd83d",
    bg: "radial-gradient(circle at 20% 70%, #5a4a00, #070601 65%)",
  },
];

export default function BlogSection() {
  return (
    <section id="blog" className={`${sans.className} w-full bg-[#f3f4f6] px-6 py-24`}>
      <div className="mx-auto max-w-[1168px]">
        <h2 className="mx-auto mb-16 max-w-2xl text-center text-3xl font-medium leading-tight tracking-tight text-black md:text-[42px]">
          Get deeper insights, tips, and real talk from the blog.
        </h2>

        <div className="grid gap-x-6 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <Link key={post.slug} href={`/blog/${post.slug}`} className="group block">
              <div
                className="relative aspect-[4/3] overflow-hidden rounded-xl"
                style={{ background: post.bg }}
              >
                {post.image ? (
                  <Image
                    src={post.image}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                ) : (
                  <div
                    aria-hidden
                    className="flex h-full flex-col items-center justify-center p-6 text-center text-white transition-transform duration-500 group-hover:scale-105"
                  >
                    <span className="text-xl">{post.cover[0]}</span>
                    <span className={`${serif.className} text-6xl leading-none`} style={{ color: post.accent }}>
                      {post.cover[1]}
                    </span>
                    <span className="mt-1 text-xl">{post.cover[2]}</span>
                    <span className="absolute bottom-4 right-4 text-xs">CodeVira Labs</span>
                  </div>
                )}
              </div>

              <div className="mt-4 inline-flex divide-x divide-neutral-200 rounded-full bg-white text-xs text-neutral-700 shadow-md shadow-black/5">
                <span className="px-3.5 py-2">{post.category}</span>
                <span className="px-3.5 py-2">{post.readTime}</span>
              </div>
              <h3 className="mt-4 truncate text-lg font-medium text-black group-hover:underline">
                {post.title}
              </h3>
              <p className="mt-2 line-clamp-2 text-sm font-light leading-relaxed text-neutral-700">
                {post.description}
              </p>
            </Link>
          ))}
        </div>

        <div className="mt-16 text-center">
          <Link
            href="/blog"
            className="inline-block rounded-full bg-black px-5 py-3.5 text-sm text-white shadow-[-24px_30px_30px_-12px_rgba(0,0,0,0.25)] transition-transform hover:-translate-y-0.5"
          >
            View All Blogs
          </Link>
        </div>
      </div>
    </section>
  );
}