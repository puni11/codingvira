
"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";

const industries = [
  {
    title: "Financial Services",
    description:
      "Delivering strategic consulting solutions for banks, insurance firms, and financial institutions to improve performance, manage risk, and drive sustainable growth.",
    image:
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=2400&q=90",
  },
  {
    title: "Healthcare",
    description:
      "Empowering healthcare organizations with innovative strategies, operational excellence, and digital solutions that improve patient experiences and outcomes.",
    image:
      "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=2400&q=90",
  },
  {
    title: "Technology",
    description:
      "Helping technology companies accelerate innovation, optimize operations, and build scalable digital solutions for an increasingly connected world.",
    image:
      "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=2400&q=90",
  },
  {
    title: "Manufacturing",
    description:
      "Transforming manufacturing businesses through operational efficiency, smart technologies, supply chain optimization, and sustainable production strategies.",
    image:
      "https://images.unsplash.com/photo-1567789884554-0b844b597180?auto=format&fit=crop&w=2400&q=90",
  },
  {
    title: "Retail & E-commerce",
    description:
      "Driving retail growth through customer-centric strategies, digital transformation, data-driven insights, and seamless omnichannel experiences.",
    image:
      "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=2400&q=90",
  },
  {
    title: "Energy & Utilities",
    description:
      "Supporting energy organizations in navigating industry transformation, improving efficiency, and building resilient and sustainable energy operations.",
    image:
      "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=2400&q=90",
  },
  {
    title: "Real Estate & Infrastructure",
    description:
      "Delivering strategic advisory and transformation solutions to strengthen real estate portfolios, optimize investments, and develop future-ready infrastructure.",
    image:
      "https://images.unsplash.com/photo-1487958449943-2429e8be8625?auto=format&fit=crop&w=2400&q=90",
  },
  {
    title: "Education",
    description:
      "Helping educational institutions embrace innovation, enhance learning experiences, optimize administration, and build sustainable education ecosystems.",
    image:
      "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=2400&q=90",
  },
];

export default function IndustriesSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  const currentIndustry = industries[activeIndex];

  const nextSlide = () => {
    setActiveIndex((prev) => (prev + 1) % industries.length);
  };

  const prevSlide = () => {
    setActiveIndex(
      (prev) => (prev - 1 + industries.length) % industries.length
    );
  };

  return (
    <section className="relative isolate h-[100svh] min-h-[650px] w-full overflow-hidden bg-[#101820] text-white">

      {/* Background Image */}
      <AnimatePresence mode="sync">
        <motion.div
          key={activeIndex}
          className="absolute inset-0 -z-20 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url("${currentIndustry.image}")`,
          }}
          initial={{ scale: 1.06, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
        />
      </AnimatePresence>

      {/* Dark Overlay */}
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(8,17,23,0.58)_0%,rgba(8,17,23,0.36)_45%,rgba(8,17,23,0.42)_100%)]" />

      {/* Industry Content */}
      <div className="absolute left-[14.4%] top-[9%] w-[min(500px,42%)] max-md:left-[7%] max-md:top-[12%] max-md:w-[96%]">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeIndex}
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.5 }}
          >
            <span className="mb-[25px] block text-[15px] font-semibold text-white/95 max-md:mb-[18px] max-md:text-[13px]">
              Industries We Serve
            </span>

            <h2 className="mb-[17px] text-[clamp(34px,2.5vw,46px)] font-normal leading-[1.15] tracking-[-2px] text-white max-md:text-[34px] max-md:tracking-[-1.5px]">
              {currentIndustry.title}
            </h2>

            <p className="max-w-[490px] text-[16px] font-normal leading-[1.6] text-white/95 max-md:text-[14px] max-md:leading-[1.65]">
              {currentIndustry.description}
            </p>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Bottom Navigation */}
      <div className="absolute bottom-[37px] left-1/2 flex -translate-x-1/2 items-center justify-center gap-7 max-md:bottom-8 max-md:gap-[17px]">

        <button
          onClick={prevSlide}
          aria-label="Previous industry"
          className="flex h-[42px] w-12 items-center justify-center bg-transparent text-white opacity-80 transition hover:scale-110 hover:opacity-100 max-md:w-[38px]"
        >
          <ArrowLeft size={22} strokeWidth={1.3} />
        </button>

        <div className="flex min-w-[55px] items-center justify-center gap-[7px] text-[15px] font-medium tabular-nums">
          <span>
            {String(activeIndex + 1).padStart(2, "0")}
          </span>

          <span className="text-white/65">/</span>

          <span className="text-white/65">
            {String(industries.length).padStart(2, "0")}
          </span>
        </div>

        <button
          onClick={nextSlide}
          aria-label="Next industry"
          className="flex h-[42px] w-12 items-center justify-center bg-transparent text-white opacity-80 transition hover:scale-110 hover:opacity-100 max-md:w-[38px]"
        >
          <ArrowRight size={22} strokeWidth={1.3} />
        </button>
      </div>

      {/* Get in Touch */}
      <a
        href="/contact"
        className="group absolute bottom-[27px] right-[16.7%] flex h-[54px] min-w-[172px] items-center justify-between gap-[15px] rounded-full bg-white py-[6px] pl-6 pr-[6px] text-[14px] font-medium text-[#161616] transition duration-300 hover:-translate-y-[3px] hover:shadow-xl max-md:bottom-[100px] max-md:right-[7%] max-md:h-12 max-md:min-w-[155px] max-md:pl-[19px] max-md:text-[13px]"
      >
        <span>Get in Touch</span>

        <span className="flex h-[42px] w-[42px] items-center justify-center rounded-full bg-black text-white transition duration-300 group-hover:rotate-45 max-md:h-9 max-md:w-9">
          <ArrowUpRight size={22} strokeWidth={2} />
        </span>
      </a>

    </section>
  );
}
