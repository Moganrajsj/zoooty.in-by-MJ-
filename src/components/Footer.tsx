"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { Facebook, Twitter, Instagram, Linkedin } from "lucide-react";
import { BRAND } from "@/data/zoooty";
import {
  SUIT_LEFT_PATH,
  SUIT_RIGHT_PATH,
  TIE_PATH,
} from "@/data/zoootyLogoPaths";
import { useStore } from "@/context/StoreContext";
import type { GarmentCategory } from "@/types/store";
import { triggerLogoRevealReplay } from "@/components/LogoRevealIntro";

const SOCIAL_LINKS = [
  {
    label: "Facebook",
    href: BRAND.website,
    Icon: Facebook,
  },
  {
    label: "Twitter",
    href: BRAND.website,
    Icon: Twitter,
  },
  {
    label: "Instagram",
    href: BRAND.website,
    Icon: Instagram,
  },
  {
    label: "LinkedIn",
    href: BRAND.mapsUrl,
    Icon: Linkedin,
  },
];

export default function Footer() {
  const containerRef = useRef<HTMLElement | null>(null);
  const prefersReducedMotion = useReducedMotion();
  const { openStoreModal, setActiveRackFilter } = useStore();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const parallaxY = useTransform(scrollYProgress, [0, 1], [-75, 95]);

  const handleCommissionJump = (category: GarmentCategory) => {
    setActiveRackFilter(category);
    const el = document.getElementById("the-rack");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const whatsappHref = `https://wa.me/${BRAND.whatsappNumber}?text=${encodeURIComponent(
    "Hello Zoooty! I would like to book a fitting consultation at your Monty Plaza, Five Roads showroom."
  )}`;

  return (
    <footer
      ref={containerRef}
      style={{
        backgroundImage: "url('/images/footer-atelier-salon-bg.jpg')",
      }}
      className="relative h-screen min-h-[780px] w-full overflow-hidden bg-[#f8f9fa] bg-cover bg-center font-[family-name:var(--font-inter)] sm:min-h-[740px]"
    >
      {/* Subtle top sunlight vignette so the white glass card pops cleanly */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-10 h-44 bg-gradient-to-b from-black/20 via-black/5 to-transparent"
      />

      {/* Top-Aligned Floating White Glass Footer Card */}
      <div className="absolute inset-x-0 top-0 z-30 w-full px-3.5 pt-24 sm:px-6 sm:pt-26 md:pt-28 lg:pt-24">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="mx-auto max-w-7xl overflow-hidden rounded-2xl bg-white/95 shadow-xl ring-1 ring-black/[0.05] backdrop-blur-sm md:rounded-3xl"
        >
          {/* Footer Content — Top Half */}
          <div className="flex flex-col justify-between gap-8 px-6 py-7 sm:px-8 md:flex-row md:items-start md:px-10 md:py-9 lg:px-12">
            {/* Logo Area */}
            <div className="flex flex-col items-start">
              <a
                href="#home"
                onClick={(e) => {
                  e.preventDefault();
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                title="Back to top"
                className="group flex items-center gap-3.5 focus:outline-none"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#a92227] p-2 shadow-inner transition-transform duration-200 group-hover:scale-105 md:h-12 md:w-12">
                  <svg
                    viewBox="0 0 160 200"
                    className="h-full w-full fill-white"
                    aria-hidden="true"
                  >
                    <path d={SUIT_LEFT_PATH} />
                    <path d={SUIT_RIGHT_PATH} />
                    <path d={TIE_PATH} />
                  </svg>
                </div>
                <div>
                  <span className="block text-2xl font-bold tracking-tighter text-gray-900 md:text-3xl">
                    ZOOOTY
                  </span>
                  <span className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-gray-400">
                    Salem Bespoke Atelier
                  </span>
                </div>
              </a>

              <p className="mt-3.5 max-w-xs text-sm leading-relaxed text-gray-500">
                {BRAND.primaryAddress}, {BRAND.landmark}, Salem — custom
                menswear cut exclusively to your posture.
              </p>
            </div>

            {/* Links Area — 3 Flex Columns */}
            <div className="flex flex-wrap gap-10 sm:gap-14 lg:gap-20">
              {/* Column 1: Explore */}
              <div>
                <h3 className="text-sm font-bold uppercase tracking-widest text-gray-900">
                  Explore
                </h3>
                <ul className="mt-3.5 space-y-2.5 text-sm">
                  <li>
                    <a
                      href="#archive"
                      className="font-medium text-gray-500 transition-colors hover:text-[#a92227]"
                    >
                      The Archive
                    </a>
                  </li>
                  <li>
                    <a
                      href="#try-the-look"
                      className="font-medium text-gray-500 transition-colors hover:text-[#a92227]"
                    >
                      Try the Look
                    </a>
                  </li>
                  <li>
                    <a
                      href="#pick-a-cut"
                      className="font-medium text-gray-500 transition-colors hover:text-[#a92227]"
                    >
                      Pick a Cut
                    </a>
                  </li>
                  <li>
                    <a
                      href="#groom"
                      className="font-medium text-gray-500 transition-colors hover:text-[#a92227]"
                    >
                      Groom Edit
                    </a>
                  </li>
                </ul>
              </div>

              {/* Column 2: Commissions */}
              <div>
                <h3 className="text-sm font-bold uppercase tracking-widest text-gray-900">
                  Tailoring
                </h3>
                <ul className="mt-3.5 space-y-2.5 text-sm">
                  <li>
                    <a
                      href="#the-rack"
                      onClick={(e) => {
                        e.preventDefault();
                        handleCommissionJump("wedding-suits");
                      }}
                      className="font-medium text-gray-500 transition-colors hover:text-[#a92227]"
                    >
                      Wedding Suits
                    </a>
                  </li>
                  <li>
                    <a
                      href="#the-rack"
                      onClick={(e) => {
                        e.preventDefault();
                        handleCommissionJump("bandhgalas");
                      }}
                      className="font-medium text-gray-500 transition-colors hover:text-[#a92227]"
                    >
                      Bandhgalas
                    </a>
                  </li>
                  <li>
                    <a
                      href="#the-rack"
                      onClick={(e) => {
                        e.preventDefault();
                        handleCommissionJump("sherwanis");
                      }}
                      className="font-medium text-gray-500 transition-colors hover:text-[#a92227]"
                    >
                      Royal Sherwanis
                    </a>
                  </li>
                  <li>
                    <a
                      href="#the-rack"
                      onClick={(e) => {
                        e.preventDefault();
                        handleCommissionJump("formal-suits");
                      }}
                      className="font-medium text-gray-500 transition-colors hover:text-[#a92227]"
                    >
                      Court Formals
                    </a>
                  </li>
                </ul>
              </div>

              {/* Column 3: Showroom */}
              <div>
                <h3 className="text-sm font-bold uppercase tracking-widest text-gray-900">
                  Showroom
                </h3>
                <ul className="mt-3.5 space-y-2.5 text-sm">
                  <li>
                    <button
                      type="button"
                      onClick={() =>
                        openStoreModal("Footer Card — Private Fitting")
                      }
                      className="text-left font-medium text-gray-500 transition-colors hover:text-[#a92227]"
                    >
                      Book a Fitting
                    </button>
                  </li>
                  <li>
                    <a
                      href={whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-medium text-gray-500 transition-colors hover:text-[#a92227]"
                    >
                      WhatsApp Desk
                    </a>
                  </li>
                  <li>
                    <a
                      href={BRAND.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-medium text-gray-500 transition-colors hover:text-[#a92227]"
                    >
                      Monty Plaza Map
                    </a>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={triggerLogoRevealReplay}
                      className="text-left font-medium text-gray-500 transition-colors hover:text-[#a92227]"
                    >
                      Replay Intro
                    </button>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Footer Content — Solid White Bottom Bar */}
          <div className="flex flex-col items-center justify-between gap-4 border-t border-gray-100 bg-white px-6 py-4 sm:flex-row sm:px-8 md:px-10 lg:px-12">
            <p className="text-sm font-medium text-gray-500">
              © {new Date().getFullYear()} {BRAND.name} Men&apos;s Tailoring,
              Salem. All Rights Reserved
            </p>

            {/* Social Icons */}
            <div className="flex items-center gap-2.5">
              {SOCIAL_LINKS.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-gray-100 text-gray-500 transition-all duration-300 hover:border-[#a92227] hover:bg-[#a92227] hover:text-white"
                >
                  <Icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>
        </motion.div>
      </div>

      {/* Foreground Bespoke Tailor's Showcase Table Parallax Layer */}
      <motion.div
        style={{ y: prefersReducedMotion ? 0 : parallaxY }}
        className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-full"
      >
        <img
          src="/images/footer-tailor-table.png"
          alt="Zoooty Bespoke Master Tailor Showcase Table"
          className="h-full w-full origin-bottom scale-[1.35] object-contain object-bottom sm:scale-110 md:scale-[1.18] lg:scale-105"
        />
      </motion.div>
    </footer>
  );
}
