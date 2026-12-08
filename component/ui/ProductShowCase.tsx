"use client";

import { useState, type CSSProperties } from "react";
import Image from "next/image";
import { Inter } from "next/font/google";

const inter = Inter({ subsets: ["latin"], display: "swap" });
const SECONDS = 5;

// Put these files in your project at public/images/
const slides2 = [
  { name: "Sales CRM", text: "Track every lead, follow-up and deal in one place, so your sales team always knows what to do next.", image: "https://i.pinimg.com/1200x/58/b7/e5/58b7e5cfaa64e1ac05efc564d54f345e.jpg" },
  { name: "Website design", text: "Clean, on-brand websites that explain what you do and make it easy for visitors to get in touch.", image: "https://i.pinimg.com/736x/89/4d/32/894d32b3342a0638dc022aa606496d5a.jpg" },
  { name: "Web development", text: "Fast, secure and responsive web applications, built to grow along with your business.", image: "https://i.pinimg.com/736x/b5/80/79/b580798cf2e0ad5de939cd0ab833952b.jpg" },
  { name: "App development", text: "Android and iOS apps that feel simple to use, from the first screen to checkout.", image: "https://i.pinimg.com/1200x/a2/fa/43/a2fa439788caefc3a5daeab7e68e0a2d.jpg" },
];

export default function ProductShowcase({slides = slides2}: {slides: {name: string, text: string, image: string}[]}) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  return (
    <section className={`${inter.className} bg-neutral-100 px-4 py-12 antialiased lg:py-20`}>
      <style>{`@keyframes slide-fill { from { width: 0 } to { width: 100% } }`}</style>
      <div
        className="mx-auto grid max-w-[1180px] overflow-hidden rounded-3xl bg-white lg:min-h-[500px] lg:grid-cols-[45%_55%]"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        <div className="flex min-w-0 flex-col p-6 sm:p-8">
          <h2 className="text-3xl font-medium leading-tight tracking-tight text-neutral-900">Digital products we design and build</h2>
          <p className="mt-4 text-sm leading-relaxed text-neutral-500">From sales tools to websites and mobile apps, we help your business work faster and grow.</p>

          <div className="mt-auto pt-12">
            <p className="text-right text-sm text-neutral-500">Project <span className="tabular-nums text-neutral-900">0{active + 1}</span></p>
            {/* All texts share one grid cell, so the height never jumps */}
            <div className="mt-4 grid">
              {slides.map((s, i) => (
                <div key={s.name} className={`transition-opacity duration-500 [grid-area:1/1] ${i === active ? "opacity-100" : "invisible opacity-0"}`}>
                  <h3 className="font-medium text-neutral-900">{s.name}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-neutral-500">{s.text}</p>
                </div>
              ))}
            </div>

            <div className="mt-5 flex gap-2">
              {slides.map((s, i) => (
                <button key={s.name} type="button" aria-label={`Show ${s.name}`} aria-current={i === active} onClick={() => setActive(i)} className="flex-1 py-3">
                  <span className="block h-0.5 bg-neutral-200">
                    {i === active && (
                      <span
                        className="block h-full w-full bg-black motion-safe:[animation:slide-fill_var(--time)_linear_forwards]"
                        style={{ "--time": `${SECONDS}s`, animationPlayState: paused ? "paused" : "running" } as CSSProperties}
                        onAnimationEnd={() => setActive((i + 1) % slides.length)}
                      />
                    )}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="relative h-[420px] min-w-0 overflow-hidden bg-neutral-200/70 lg:h-auto">
          <div className="absolute inset-0 flex transition-transform duration-700 ease-in-out motion-reduce:transition-none" style={{ transform: `translateX(-${active * 100}%)` }}>
            {slides.map(({ name, image }, i) => (
              <div key={name} aria-hidden={i !== active} className="w-full shrink-0 py-8 pl-6 sm:py-10 sm:pl-12">
                <div className="relative h-full overflow-hidden rounded-l-xl bg-white shadow-2xl shadow-black/10">
                  <Image src={image} alt={`${name} preview`} fill sizes="(min-width: 1024px) 550px, 100vw" className="object-cover object-left-top" priority={i === 0} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}