"use client";

import React from "react";
import { ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";
import { BRAND } from "@/data/zoooty";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-[100svh] w-full flex-col justify-end overflow-hidden bg-[#1a110e]"
    >
      {/* Full-bleed Showroom Backdrop */}
      <div className="absolute inset-0">
        <img
          src="/images/hero-showroom.jpg"
          alt="Zoooty bespoke men's tailoring showroom in Salem with walnut fabric shelves and tailored suits"
          className="h-full w-full object-cover object-center scale-[1.01]"
        />
        {/* Subtle dark editorial scrim on left & bottom for crisp typography */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(100deg, rgba(20,12,10,0.82) 0%, rgba(20,12,10,0.48) 44%, rgba(20,12,10,0.12) 78%, rgba(20,12,10,0.22) 100%)",
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(20,12,10,0.45) 0%, rgba(20,12,10,0) 28%, rgba(20,12,10,0) 58%, rgba(20,12,10,0.8) 100%)",
          }}
        />
      </div>

      {/* Hero Foreground Content */}
      <div className="relative z-10 mx-auto w-full max-w-[1360px] px-5 pb-14 pt-32 sm:px-10 md:px-14 md:pb-16 lg:pb-20">
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-2xl"
        >
          <h1 className="text-[clamp(2.9rem,6.6vw,5.4rem)] font-bold leading-[0.98] tracking-[-0.03em] text-white drop-shadow-[0_6px_28px_rgba(0,0,0,0.35)]">
            {BRAND.heroTitle}
          </h1>

          <p className="mt-5 max-w-[500px] text-[15px] leading-relaxed text-white/90 sm:text-[16.5px]">
            {BRAND.heroDescription}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href="#try-the-look"
              className="group inline-flex items-center gap-3 rounded-full border border-[#c89d4c]/55 bg-[#6b1422] pl-6 pr-2 py-2 text-[14px] font-semibold text-white shadow-[0_10px_28px_rgba(107,20,34,0.42)] transition hover:bg-[#821b2c]"
            >
              <span>Try the Look</span>
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#5e1320] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                <ArrowUpRight className="h-4 w-4" strokeWidth={2.4} />
              </span>
            </a>

            <a
              href="#the-rack"
              className="group inline-flex items-center gap-3 rounded-full bg-white pl-6 pr-2 py-2 text-[14px] font-semibold text-[#161412] shadow-lg transition hover:bg-[#f7f2e8]"
            >
              <span>Browse the Rack</span>
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#faf6ee] text-[#5e1320] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                <ArrowUpRight className="h-4 w-4" strokeWidth={2.4} />
              </span>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
