"use client";

import React from "react";
import { motion } from "framer-motion";
import { ARCHIVE_MOODS } from "@/data/zoooty";
import { useStore } from "@/context/StoreContext";
import type { MoodItem } from "@/types/store";

function ArchWindow({ mood, index }: { mood: MoodItem; index: number }) {
  const { setActiveRackFilter } = useStore();

  const handleClick = () => {
    setActiveRackFilter(mood.filterCategory);
    const el = document.querySelector(mood.targetSection);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <motion.button
      type="button"
      onClick={handleClick}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.55, delay: index * 0.06 }}
      className="group flex flex-col items-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[#c89d4c] rounded-xl"
    >
      {/* Peaked tailored heritage arch frame with subtle brass finial */}
      <div className="relative w-full max-w-[205px] pt-5 transition-transform duration-500 ease-out group-hover:-translate-y-2.5">
        {/* Brass Finial */}
        <svg
          width="16"
          height="22"
          viewBox="0 0 16 22"
          fill="none"
          aria-hidden="true"
          className="absolute top-0 left-1/2 -translate-x-1/2 text-[#c89d4c] transition-transform duration-500 group-hover:scale-110"
        >
          <circle cx="8" cy="3.5" r="2" fill="currentColor" />
          <path d="M8 5.5V16" stroke="currentColor" strokeWidth="1.2" />
          <path d="M4.5 14.5C6.5 12 9.5 12 11.5 14.5" stroke="currentColor" strokeWidth="1.2" />
          <circle cx="8" cy="18.5" r="1.8" stroke="currentColor" strokeWidth="1.2" fill="#fff" />
        </svg>

        {/* Outer Gold Stroke Container */}
        <div
          className="relative aspect-[3/4.3] w-full overflow-hidden p-[3px] shadow-[0_12px_30px_rgba(94,19,32,0.08)] transition-shadow duration-500 group-hover:shadow-[0_24px_48px_rgba(200,157,76,0.3)]"
          style={{
            clipPath:
              "polygon(50% 0%, 66% 10%, 84% 19%, 96% 32%, 100% 42%, 100% 100%, 0% 100%, 0% 42%, 4% 32%, 16% 19%, 34% 10%)",
            background: "linear-gradient(180deg, #d7b261 0%, #8f6e30 55%, #d7b261 100%)",
          }}
        >
          <div
            className="relative h-full w-full overflow-hidden bg-[#f5f0e8]"
            style={{
              clipPath:
                "polygon(50% 0.8%, 65.5% 10.6%, 83% 19.4%, 95% 32.2%, 99% 42%, 99% 99.4%, 1% 99.4%, 1% 42%, 5% 32.2%, 17% 19.4%, 34.5% 10.6%)",
            }}
          >
            <img
              src={mood.image}
              alt={mood.label}
              className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
          </div>
        </div>
      </div>

      <span className="mt-4 text-center text-[11.5px] font-bold tracking-[0.16em] text-[#1c1816] uppercase transition-colors group-hover:text-[#5e1320]">
        {mood.label}
      </span>
      <span className="mt-1 text-center text-[11px] text-[#6d655f] opacity-0 transition-opacity duration-300 group-hover:opacity-100">
        {mood.tagline}
      </span>
    </motion.button>
  );
}

export default function SixMoods() {
  return (
    <section
      id="archive"
      className="relative w-full bg-white py-20 sm:py-24 lg:py-28 px-5 sm:px-10 md:px-14"
    >
      <div className="mx-auto max-w-[1360px]">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="mb-3 flex items-center gap-3 text-[11px] font-semibold tracking-[0.22em] text-[#6d655f] uppercase">
              <span className="inline-block h-[1px] w-7 bg-[#c89d4c]" />
              <span>THE ZOOOTY ARCHIVE</span>
            </div>
            <h2 className="text-[clamp(2.1rem,4.5vw,3.5rem)] font-bold leading-[1.06] tracking-[-0.03em] text-[#161412]">
              Six Moods.{" "}
              <span className="text-gradient-brand">Timeless Cuts</span>
            </h2>
          </div>

          <p className="max-w-[300px] text-[14px] leading-relaxed text-[#5c5550] md:text-right">
            Cut by hand, tailored for your posture. Six wardrobe moods, from
            boardroom mornings to wedding evenings.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-x-4 gap-y-10 sm:grid-cols-3 lg:mt-16 lg:grid-cols-6 lg:gap-x-6">
          {ARCHIVE_MOODS.map((mood, idx) => (
            <ArchWindow key={mood.id} mood={mood} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}
