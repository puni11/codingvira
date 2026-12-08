import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Inter_Tight } from "next/font/google";
import { ArrowLeft, Check } from "lucide-react";
import { posts, getPost, formatDate } from "@/lib/posts";
import BlogCover from "@/component/BlogCover";

const sans = Inter_Tight({ subsets: ["latin"], weight: ["300", "400", "500"] });

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  return {
    title: `${post.title} | CodeVira Labs`,
    description: post.description,
    openGraph: { title: post.title, description: post.description, type: "article", publishedTime: post.date },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const i = posts.findIndex((p) => p.slug === slug);
  const prev = posts[(i - 1 + posts.length) % posts.length];
  const next = posts[(i + 1) % posts.length];
  const related = posts.filter((p) => p.slug !== slug);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    author: { "@type": "Organization", name: "CodeVira Labs" },
  };

  return (
    <main className={`${sans.className} w-full bg-[#f3f4f6] text-black`}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <article className="mx-auto max-w-[760px] px-6 pb-20 pt-32 md:pt-40">
        <Link
          href="/blog"
          className="inline-flex items-center gap-2 text-sm text-neutral-600 hover:text-black focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black"
        >
          <ArrowLeft size={16} aria-hidden /> All articles
        </Link>

        <div className="mt-8 inline-flex divide-x divide-neutral-200 rounded-full bg-white text-xs text-neutral-700 shadow-md shadow-black/5">
          <Link href={`/blog?category=${post.category}`} className="px-3.5 py-2 hover:underline">
            {post.category}
          </Link>
          <span className="px-3.5 py-2">{post.readTime} read</span>
        </div>

        <h1 className="mt-6 text-[32px] font-medium leading-[1.1] tracking-tight md:text-[48px]">
          {post.title}
        </h1>
        <p className="mt-5 text-lg font-light leading-relaxed text-neutral-700">{post.description}</p>
        <p className="mt-5 text-sm text-neutral-500">
          By CodeVira Labs team · {formatDate(post.date)}
        </p>

        <BlogCover post={post} large className="mt-10 aspect-[16/9]" />

        {/* Key takeaways */}
        <aside className="mt-10 rounded-2xl bg-white p-6 shadow-md shadow-black/5 ring-1 ring-black/5 md:p-8">
          <h2 className="text-lg font-medium">Key takeaways</h2>
          <ul className="mt-4 space-y-3">
            {post.takeaways.map((t) => (
              <li key={t} className="flex gap-3 text-[15px] font-light leading-relaxed text-neutral-800">
                <Check size={18} className="mt-0.5 shrink-0 text-[#3b5bff]" aria-hidden />
                {t}
              </li>
            ))}
          </ul>
        </aside>

        {/* Body */}
        <div className="mt-12 space-y-6">
          {post.body.map((b, idx) => {
            switch (b.t) {
              case "h2":
                return (
                  <h2 key={idx} className="!mt-12 text-2xl font-medium tracking-tight md:text-[30px]">
                    {b.text}
                  </h2>
                );
              case "p":
                return (
                  <p key={idx} className="text-[17px] font-light leading-[1.75] text-neutral-800">
                    {b.text}
                  </p>
                );
              case "ul":
                return (
                  <ul key={idx} className="list-disc space-y-3 pl-6 text-[17px] font-light leading-[1.7] text-neutral-800 marker:text-neutral-400">
                    {b.items.map((it) => (
                      <li key={it}>{it}</li>
                    ))}
                  </ul>
                );
              case "note":
                return (
                  <p key={idx} className="rounded-2xl border-l-4 border-[#3b5bff] bg-white p-5 text-[17px] font-medium leading-relaxed shadow-md shadow-black/5">
                    {b.text}
                  </p>
                );
            }
          })}
        </div>

        {/* Prev / next */}
        <nav aria-label="More articles" className="mt-16 grid gap-3 border-t border-black/10 pt-8 sm:grid-cols-2">
          <Link href={`/blog/${prev.slug}`} className="group rounded-2xl bg-white p-5 ring-1 ring-black/5 transition-transform hover:-translate-y-0.5">
            <span className="text-xs text-neutral-500">Previous</span>
            <span className="mt-1 block text-[15px] font-medium group-hover:underline">{prev.title}</span>
          </Link>
          <Link href={`/blog/${next.slug}`} className="group rounded-2xl bg-white p-5 ring-1 ring-black/5 transition-transform hover:-translate-y-0.5 sm:text-right">
            <span className="text-xs text-neutral-500">Next</span>
            <span className="mt-1 block text-[15px] font-medium group-hover:underline">{next.title}</span>
          </Link>
        </nav>
      </article>

      {/* Related */}
      <section className="mx-auto max-w-[1168px] px-6 pb-24">
        <h2 className="mb-10 text-2xl font-medium tracking-tight md:text-[32px]">Keep reading</h2>
        <div className="grid gap-x-6 gap-y-12 md:grid-cols-2">
          {related.map((p) => (
            <Link key={p.slug} href={`/blog/${p.slug}`} className="group block">
              <BlogCover post={p} className="aspect-[4/3]" />
              <h3 className="mt-4 text-lg font-medium group-hover:underline">{p.title}</h3>
              <p className="mt-2 line-clamp-2 text-sm font-light leading-relaxed text-neutral-700">{p.description}</p>
            </Link>
          ))}
        </div>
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