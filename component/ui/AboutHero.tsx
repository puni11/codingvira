"use client";

import { useEffect, useRef, useState } from "react";
import { getImageProps } from "next/image";
import { Inter_Tight } from "next/font/google";

const font = Inter_Tight({ subsets: ["latin"], weight: ["400", "500"] });

const links = [
  { label: "Cloud", href: "#cloud" },
  { label: "Managed IT", href: "#managed-it" },
  { label: "Digital marketing", href: "#marketing" },
  { label: "Web development", href: "#web" },
];

const clamp = (n: number) => Math.min(1, Math.max(0, n));

type Props = { imageSrc?: string; mobileImageSrc?: string };

export default function CodeViraHero({
  imageSrc = "https://i.pinimg.com/736x/65/cd/41/65cd41f288a67816ef07af437aa4faed.jpg",
  mobileImageSrc = "https://i.pinimg.com/1200x/51/7f/72/517f7270f3a65ea476c8a8bf8a29cd6b.jpg",
}: Props) {
  const common = { alt: "The Code Vira team at work", sizes: "100vw" };
  const {
    props: { srcSet: desktopSrcSet },
  } = getImageProps({ ...common, src: imageSrc, width: 1920, height: 1080 });
  const {
    props: { srcSet: mobileSrcSet, ...imgProps },
  } = getImageProps({ ...common, src: mobileImageSrc, width: 750, height: 1334 });

  const trackRef = useRef<HTMLDivElement>(null);
  const [percent, setPercent] = useState(0);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;

    const update = () => {
      frame = 0;
      const track = trackRef.current;
      if (!track) return;

      // 0 at the top of the page, 1 when the photo reaches the top of the screen
      const start = track.getBoundingClientRect().top + window.scrollY;
      const progress = reduce.matches ? 1 : clamp(window.scrollY / start);
      track.style.setProperty("--p", progress.toFixed(4));

      const max = document.documentElement.scrollHeight - window.innerHeight;
      setPercent(max > 0 ? Math.round(clamp(window.scrollY / max) * 100) : 0);
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <section className={`${font.className} bg-gray-100 text-black`}>
      <div className="flex min-h-[78svh] flex-col items-center justify-center px-5 py-16 text-center">
        <h1 className="m-0 max-w-[13em] text-balance text-3xl sm:text-5xl font-medium leading-[1.1] tracking-[-0.025em]">Your Cloud, IT &amp; Digital Growth Partner</h1>
        <p className="mb-[52px] mt-9 max-w-[36em] leading-normal">
          Code Vira manages your cloud and IT, builds your website, and brings you
          customers through digital marketing.
        </p>
        <a href="/contact" className="group inline-flex items-center gap-5 rounded-full bg-black py-2.5 pl-[30px] pr-2.5 text-[1.3rem] text-white shadow-[-34px_44px_38px_-14px_rgba(0,0,0,0.2)] focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-[3px] focus-visible:outline-blue-500">
          Book a Demo
          <span className="grid h-[50px] w-[50px] place-items-center rounded-full bg-white text-black transition-transform group-hover:-rotate-45 motion-reduce:transition-none" aria-hidden="true">→</span>
        </a>
      </div>

      <div ref={trackRef} className="h-[170svh] [--p:0]">
        <div className="sticky top-0 h-[100svh]">
          <div className="relative h-full w-full overflow-hidden bg-[#021b02] [clip-path:inset(0_calc((1_-_var(--p))*6%)_round_calc((1_-_var(--p))*24px))]">
            <picture>
              <source media="(min-width: 640px)" srcSet={desktopSrcSet} />
              <img
                {...imgProps}
                srcSet={mobileSrcSet}
                className="absolute inset-0 h-full w-full object-cover [transform:scale(calc(1.2_-_var(--p)*0.2))]"
              />
            </picture>
          </div>
        </div>
      </div>

     
    </section>
  );
}