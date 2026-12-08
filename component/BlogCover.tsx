import Image from "next/image";
import { Instrument_Serif } from "next/font/google";
import type { Post } from "@/lib/posts";

const serif = Instrument_Serif({ subsets: ["latin"], weight: "400", style: "italic" });

export default function BlogCover({
  post,
  large = false,
  className = "",
}: {
  post: Post;
  large?: boolean;
  className?: string;
}) {
  return (
    <div
      className={`relative overflow-hidden rounded-xl ${className}`}
      style={{ background: post.bg }}
    >
      {post.image ? (
        <Image
          src={post.image}
          alt=""
          fill
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
      ) : (
        <div
          aria-hidden
          className="flex h-full flex-col items-center justify-center p-6 text-center text-white transition-transform duration-500 group-hover:scale-105"
        >
          <span className={large ? "text-2xl" : "text-xl"}>{post.cover[0]}</span>
          <span
            className={`${serif.className} leading-none ${large ? "text-7xl md:text-8xl" : "text-6xl"}`}
            style={{ color: post.accent }}
          >
            {post.cover[1]}
          </span>
          <span className={`mt-1 ${large ? "text-2xl" : "text-xl"}`}>{post.cover[2]}</span>
          <span className="absolute bottom-4 right-4 text-xs">CodeVira Labs</span>
        </div>
      )}
    </div>
  );
}