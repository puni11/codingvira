import type { Metadata } from "next";
import Link from "next/link";
import { Inter_Tight } from "next/font/google";
import { posts, categories, formatDate } from "@/lib/posts";
import BlogCover from "@/component/BlogCover";

const sans = Inter_Tight({ subsets: ["latin"], weight: ["300", "400", "500"] });

export const metadata: Metadata = {
  title: "Blog | CodeVira Labs",
  description:
    "Insights, tips and real talk on cloud, AI, IT operations and digital marketing from the CodeVira Labs team.",
};

function Meta({ category, readTime }: { category: string; readTime: string }) {
  return (
    <div className="inline-flex divide-x divide-neutral-200 rounded-full bg-white text-xs text-neutral-700 shadow-md shadow-black/5">
      <span className="px-3.5 py-2">{category}</span>
      <span className="px-3.5 py-2">{readTime}</span>
    </div>
  );
}

export default async function BlogPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const { category } = await searchParams;
  const active = categories.includes(category ?? "") ? (category as string) : "All";
  const list = active === "All" ? posts : posts.filter((p) => p.category === active);
  const [featured, ...rest] = list;

  return (
    <main className={`${sans.className} w-full bg-[#f3f4f6] text-black`}>
      {/* Hero */}
      <section className="mx-auto flex max-w-[860px] flex-col items-center px-5 pb-12 pt-36 text-center md:pb-16 md:pt-44">
        <h1 className="text-[36px] font-medium leading-[1.1] tracking-tight sm:text-5xl md:text-[56px]">
          Insights, tips and real talk
        </h1>
        <p className="mt-6 max-w-[580px] text-[16px] font-light leading-relaxed text-neutral-700 md:text-[18px]">
          Practical writing on cloud, AI, IT operations and digital marketing from the people who do the work.
        </p>

        <nav aria-label="Filter by category" className="mt-9 flex flex-wrap justify-center gap-2">
          {categories.map((c) => (
            <Link
              key={c}
              href={c === "All" ? "/blog" : `/blog?category=${c}`}
              aria-current={c === active ? "page" : undefined}
              className={`rounded-full px-5 py-2.5 text-sm font-medium shadow-md shadow-black/5 ring-1 ring-black/5 transition-transform hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black ${
                c === active ? "bg-black text-white" : "bg-white text-neutral-800"
              }`}
            >
              {c}
            </Link>
          ))}
        </nav>
      </section>

      <section className="mx-auto max-w-[1168px] px-6 pb-24">
        {/* Featured */}
        {featured && (
          <Link
            href={`/blog/${featured.slug}`}
            className="group grid items-center gap-8 rounded-[28px] bg-white p-3 shadow-[0_30px_80px_-30px_rgba(0,0,0,0.2)] ring-1 ring-black/5 md:grid-cols-[1.2fr_1fr] md:rounded-[36px]"
          >
            <BlogCover post={featured} large className="aspect-[4/3] !rounded-[20px] md:!rounded-[28px]" />
            <div className="p-3 md:p-6">
              <Meta category={featured.category} readTime={featured.readTime} />
              <h2 className="mt-5 text-2xl font-medium leading-tight tracking-tight group-hover:underline md:text-[34px]">
                {featured.title}
              </h2>
              <p className="mt-4 text-base font-light leading-relaxed text-neutral-700">
                {featured.description}
              </p>
              <p className="mt-6 text-sm text-neutral-500">{formatDate(featured.date)}</p>
              <span className="mt-6 inline-block rounded-full bg-black px-5 py-3 text-sm text-white">
                Read article
              </span>
            </div>
          </Link>
        )}

        {/* Grid */}
        {rest.length > 0 && (
          <div className="mt-16 grid gap-x-6 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
            {rest.map((post) => (
              <Link key={post.slug} href={`/blog/${post.slug}`} className="group block">
                <BlogCover post={post} className="aspect-[4/3]" />
                <div className="mt-4">
                  <Meta category={post.category} readTime={post.readTime} />
                </div>
                <h3 className="mt-4 text-lg font-medium group-hover:underline">{post.title}</h3>
                <p className="mt-2 line-clamp-2 text-sm font-light leading-relaxed text-neutral-700">
                  {post.description}
                </p>
                <p className="mt-3 text-xs text-neutral-500">{formatDate(post.date)}</p>
              </Link>
            ))}
          </div>
        )}

        {list.length === 0 && (
          <p className="text-center text-neutral-600">
            No articles in this category yet. <Link href="/blog" className="underline">See all articles</Link>.
          </p>
        )}
      </section>

      {/* CTA */}
      <section className="bg-black px-5 py-20 text-center text-white md:py-24">
        <h2 className="mx-auto max-w-[620px] text-3xl font-medium leading-tight tracking-tight md:text-[42px]">
          Want help putting this into practice?
        </h2>
        <Link
          href="/contact"
          className="mt-8 inline-block rounded-full bg-white px-6 py-3.5 text-sm font-medium text-black transition-transform hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
        >
          Book a demo
        </Link>
      </section>
    </main>
  );
}