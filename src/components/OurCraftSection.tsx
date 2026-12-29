"use client";

import React, { useState, useCallback, useEffect } from "react";
import {
  motion,
  AnimatePresence,
  LayoutGroup,
  useReducedMotion,
} from "framer-motion";
import {
  MapPin,
  Phone,
  Clock,
  Star,
  ArrowUpRight,
  MessageCircle,
  ShieldCheck,
} from "lucide-react";
import { BRAND } from "@/data/zoooty";
import { useStore } from "@/context/StoreContext";
import type { GarmentCategory } from "@/types/store";

const EDITORIAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];
const DRUM_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];
const VIEWPORT_ONCE = {
  once: true,
  amount: 0.15,
  margin: "0px 0px -60px 0px",
} as const;

const SERVICE_INDEX_LABELS = ["01", "02", "03", "04", "05"] as const;

interface RollingIndexProps {
  activeIdx: number;
  labels: readonly string[];
  reduced: boolean;
}

function RollingIndex({ activeIdx, labels, reduced }: RollingIndexProps) {
  const stepPct = 100 / labels.length;
  return (
    <span className="relative inline-flex h-[1.15em] w-[2ch] overflow-hidden align-bottom tabular-nums">
      <motion.span
        aria-hidden="true"
        className="flex w-full flex-col leading-[1.15]"
        animate={{ y: `${-activeIdx * stepPct}%` }}
        transition={
          reduced ? { duration: 0 } : { duration: 0.45, ease: DRUM_EASE }
        }
      >
        {labels.map((lbl) => (
          <span
            key={lbl}
            className="flex h-[1.15em] items-center justify-center"
          >
            {lbl}
          </span>
        ))}
      </motion.span>
      <span className="sr-only">{labels[activeIdx]}</span>
    </span>
  );
}

interface ProcessStageMeta {
  cadence: string;
  deliverable: string;
}

const PROCESS_META: ProcessStageMeta[] = [
  {
    cadence: "Stage I · Monty Plaza",
    deliverable: "200+ Suiting & Shirting Bolts",
  },
  {
    cadence: "Stage II · Archived Profile",
    deliverable: "24-Point Posture Paper Pattern",
  },
  {
    cadence: "Stage III · Salem Workshop",
    deliverable: "In-House Cut · Zero Dead Stock",
  },
  {
    cadence: "Stage IV · Fit Assurance",
    deliverable: "Free First-Garment Fit Assurance",
  },
];

interface ServiceShowcaseMeta {
  indexLabel: string;
  turnaroundBadge: string;
  trialsLabel: string;
  turnaroundDetail: string;
  occasionTag: string;
  image: string;
  imageAlt: string;
  plateCaption: string;
  swatch: string;
  cutterNote: string;
  construction: string;
  clothArchive: string;
  benchmark: string;
  rackCategory: GarmentCategory;
}

const SERVICES_SHOWCASE: ServiceShowcaseMeta[] = [
  {
    indexLabel: "01",
    turnaroundBadge: "10–14 Days",
    trialsLabel: "1–2 Basted Trials",
    turnaroundDetail: "10–14 Days · 1–2 Basted Trials",
    occasionTag: "Muhurtham & Black-Tie Reception",
    image: "/images/craft-st-srv-wedding.jpg",
    imageAlt:
      "Full-length studio portrait of an Indian groom in a midnight-wine double-breasted peak-lapel dinner suit with white shirt, dark tie and pocket square, standing on a warm stone seamless backdrop",
    plateCaption: "Midnight-Wine Double-Breasted Dinner Suit · Peak Lapel",
    swatch: "#4f2228",
    cutterNote:
      "Double-breasted midnight-wine dinner suits and three-piece reception ensembles drafted to your shoulder pitch, finished with black grosgrain peak lapels and interior monogramming.",
    construction: "Half-canvas chest & hand-basted shoulder roll",
    clothArchive: "Super 130s worsted wool, grosgrain silk & cotton-velvet",
    benchmark: "From ₹19,900 · Cloth-selected quote",
    rackCategory: "wedding-suits",
  },
  {
    indexLabel: "02",
    turnaroundBadge: "7–10 Days",
    trialsLabel: "1 Trial Fitting",
    turnaroundDetail: "7–10 Days · 1 Trial Fitting",
    occasionTag: "Executive Boardroom & High Court",
    image: "/images/craft-st-srv-formal.jpg",
    imageAlt:
      "Full-length studio portrait of an Indian gentleman in a bespoke charcoal chalk-stripe two-piece suit with pale blue shirt and burgundy silk tie on a warm stone seamless backdrop",
    plateCaption: "Charcoal Chalk-Stripe 2-Piece · Burgundy Tie",
    swatch: "#3a3c40",
    cutterNote:
      "Executive coat suits and court attire engineered for Tamil Nadu climate comfort—clean chest drape, breathable half-lining, and sharp trouser recovery.",
    construction: "Structured shoulder & breathable half-lined back",
    clothArchive: "Tropical worsted wool, charcoal Donegal & fine blends",
    benchmark: "From ₹13,800 · Cloth-selected quote",
    rackCategory: "formal-suits",
  },
  {
    indexLabel: "03",
    turnaroundBadge: "10–14 Days",
    trialsLabel: "1 Trial Fitting",
    turnaroundDetail: "10–14 Days · 1 Trial Fitting",
    occasionTag: "Nikah, Sangeet & Evening Gala",
    image: "/images/craft-st-srv-bandhgala.jpg",
    imageAlt:
      "Full-length studio portrait of an Indian gentleman in a structured midnight-navy Jodhpuri bandhgala with mandarin collar and antique brass buttons on a warm stone seamless backdrop",
    plateCaption: "Midnight-Navy Jodhpuri Bandhgala · Antique Brass Buttons",
    swatch: "#1b2436",
    cutterNote:
      "Structured Jodhpuri neck-model jackets and asymmetrical Indo-Western coats cut so the collar stand hugs flush around the neck without gaping.",
    construction: "Reinforced flush mandarin collar & sculpted waist",
    clothArchive: "Midnight-navy suiting wool, pure raw silk & festive brocade",
    benchmark: "From ₹18,400 · Cloth-selected quote",
    rackCategory: "bandhgalas",
  },
  {
    indexLabel: "04",
    turnaroundBadge: "14–18 Days",
    trialsLabel: "2 Trial Fittings",
    turnaroundDetail: "14–18 Days · 2 Trial Fittings",
    occasionTag: "Ceremonial Groom & Family Ensembles",
    image: "/images/craft-st-srv-sherwani.jpg",
    imageAlt:
      "Full-length studio portrait of an Indian groom in an ivory raw-silk sherwani with gold zari collar and cuffs, fitted churidar and juttis on a warm stone seamless backdrop",
    plateCaption: "Ivory Raw-Silk Sherwani · Gold Zari Collar & Cuffs",
    swatch: "#e6dcc6",
    cutterNote:
      "Heirloom groom sherwanis with hand-finished zardozi collar and floral threadwork, paired with custom inner silk kurtas, churidars, and father-son festive sets.",
    construction: "Longline ceremonial coat & custom inner kurta set",
    clothArchive: "Handloom ivory raw silk, zardozi weaves & royal velvet",
    benchmark: "Sherwanis ₹24,500+ · Kurtas ₹4,200+",
    rackCategory: "sherwanis",
  },
  {
    indexLabel: "05",
    turnaroundBadge: "4–7 Days",
    trialsLabel: "Express Atelier Fit",
    turnaroundDetail: "4–7 Days · Express Shirt & Blazer Cut",
    occasionTag: "Daily Shirting, Blazers & Tailored Trousers",
    image: "/images/craft-st-srv-shirting.jpg",
    imageAlt:
      "Full-length studio portrait of an Indian gentleman in a crisp white bespoke shirt and grey pleated trousers with a navy linen blazer slung over his shoulder on a warm stone seamless backdrop",
    plateCaption: "White Bespoke Shirt · Grey Pleats · Navy Linen Blazer",
    swatch: "#f2f0ea",
    cutterNote:
      "Precision-darted dress shirts with single-needle seams, unstructured navy and Italian linen blazers, side-adjuster pleated trousers, and tailored safari sets.",
    construction: "Single-needle shirt seams & unlined blazer drape",
    clothArchive: "40+ Egyptian cotton bolts, pure Italian linen & twills",
    benchmark: "Shirts from ₹2,800 · Blazers ₹11,800+",
    rackCategory: "shirts-kurtas",
  },
];

export default function OurCraftSection() {
  const { openStoreModal, setActiveRackFilter } = useStore();
  const reduced = Boolean(useReducedMotion());

  const [activeProcessIdx, setActiveProcessIdx] = useState<number>(0);
  const [activeServiceIdx, setActiveServiceIdx] = useState<number>(0);

  useEffect(() => {
    SERVICES_SHOWCASE.forEach((item) => {
      const img = new window.Image();
      img.src = item.image;
    });
  }, []);

  const activeServiceBase =
    BRAND.services[activeServiceIdx] ?? BRAND.services[0];
  const activeService =
    SERVICES_SHOWCASE[activeServiceIdx] ?? SERVICES_SHOWCASE[0];

  const handleBrowseRack = useCallback(
    (category: GarmentCategory) => {
      setActiveRackFilter(category);
      const prefersReduced =
        reduced ||
        (typeof window !== "undefined" &&
          window.matchMedia("(prefers-reduced-motion: reduce)").matches);
      document.getElementById("the-rack")?.scrollIntoView({
        behavior: prefersReduced ? "auto" : "smooth",
      });
    },
    [reduced, setActiveRackFilter]
  );

  const handleServiceKeyDown = (
    e: React.KeyboardEvent<HTMLButtonElement>,
    idx: number
  ) => {
    const count = BRAND.services.length;
    if (e.key === "ArrowDown" || e.key === "ArrowRight") {
      e.preventDefault();
      const next = (idx + 1) % count;
      setActiveServiceIdx(next);
      document.getElementById(`zoooty-service-btn-${next}`)?.focus();
    } else if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
      e.preventDefault();
      const prev = (idx - 1 + count) % count;
      setActiveServiceIdx(prev);
      document.getElementById(`zoooty-service-btn-${prev}`)?.focus();
    }
  };

  const whatsappHref = `https://wa.me/${BRAND.whatsappNumber}?text=${encodeURIComponent(
    "Hello Zoooty! I would like to enquire about custom menswear tailoring at your Monty Plaza, Five Roads showroom in Salem."
  )}`;

  const chalkSpringTransition = reduced
    ? { duration: 0 }
    : ({ type: "spring", stiffness: 420, damping: 36 } as const);

  const microTagTransition = reduced
    ? { duration: 0 }
    : { duration: 0.22, ease: EDITORIAL_EASE };

  return (
    <section
      id="our-craft"
      aria-labelledby="our-craft-heading"
      className="zc-section relative w-full border-t border-[#181514]/15 bg-[#faf9f7] py-16 text-[#181514] sm:py-20 lg:py-24"
    >
      <style>{`
        .zc-section {
          font-family: var(--font-archivo), var(--font-jakarta), system-ui, sans-serif;
        }

        .zc-title-upright {
          font-family: var(--font-archivo), var(--font-jakarta), system-ui, sans-serif;
          letter-spacing: -0.035em;
        }

        .zc-title-italic {
          font-family: var(--font-bodoni-italic), var(--font-cormorant), Georgia, serif;
          font-style: italic;
          font-weight: 600;
          letter-spacing: -0.025em;
        }

        .zc-garment-heading {
          font-family: var(--font-cormorant), Georgia, serif;
          letter-spacing: -0.015em;
        }

        .zc-serif-num {
          font-family: var(--font-cormorant), Georgia, serif;
          letter-spacing: -0.02em;
        }
      `}</style>

      <div className="mx-auto max-w-[1380px] px-4 sm:px-8 lg:px-8 xl:px-10">
        {/* Architectural Header Ledger */}
        <motion.div
          initial={reduced ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_ONCE}
          transition={
            reduced ? { duration: 0 } : { duration: 0.65, ease: EDITORIAL_EASE }
          }
          className="flex flex-col gap-5 border-b border-[#181514]/15 pb-6 md:flex-row md:items-end md:justify-between"
        >
          <div>
            <div className="mb-2.5 flex items-center gap-3">
              <span
                aria-hidden="true"
                className="inline-block h-[1.5px] w-7 bg-[#a92227]"
              />
              <span className="text-[12px] font-bold tracking-[0.06em] text-[#181514] uppercase">
                Our Craft &amp; Salem Atelier
              </span>
            </div>

            <h2
              id="our-craft-heading"
              className="flex flex-wrap items-baseline gap-x-3 gap-y-1 text-[clamp(2.1rem,4.4vw,3.65rem)] leading-[1.02] text-[#181514]"
            >
              <span className="zc-title-upright font-extrabold">
                Measured once.
              </span>
              <span className="zc-title-italic text-[1.05em]">
                Tailored to you<span className="text-[#a92227]">.</span>
              </span>
            </h2>

            <p className="mt-2.5 max-w-[62ch] text-[14px] leading-[1.6] text-[#5c5654]">
              Every suit, Jodhpuri bandhgala, sherwani, and dress shirt is
              drafted on an individual paper pattern at Monty Plaza—cut strictly
              to order from over 200 in-house cloth bolts.
            </p>
          </div>

          {/* Verified Google Rating Ledger Link */}
          <a
            href={BRAND.googleReviewsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2.5 self-start border border-[#181514]/18 bg-[#f4f2ef] px-4 py-2.5 transition-[background-color,border-color,transform] hover:border-[#181514] hover:bg-[#eceae7] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a92227] active:scale-[0.985] motion-reduce:transition-none motion-reduce:active:scale-100 md:self-auto"
          >
            <svg
              viewBox="0 0 24 24"
              aria-hidden="true"
              className="h-4 w-4 shrink-0"
            >
              <path
                fill="#4285F4"
                d="M23.49 12.275c0-.85-.075-1.675-.215-2.475H12v4.69h6.45c-.28 1.495-1.125 2.76-2.395 3.61v2.995h3.875c2.265-2.085 3.56-5.16 3.56-8.82Z"
              />
              <path
                fill="#34A853"
                d="M12 24c3.24 0 5.955-1.075 7.94-2.905l-3.875-2.995c-1.075.72-2.45 1.15-4.065 1.15-3.125 0-5.77-2.11-6.715-4.945H1.28v3.09C3.255 21.315 7.31 24 12 24Z"
              />
              <path
                fill="#FBBC05"
                d="M5.285 14.305A7.21 7.21 0 0 1 4.91 12c0-.8.135-1.58.375-2.305v-3.09H1.28A11.99 11.99 0 0 0 0 12c0 1.935.465 3.765 1.28 5.395l4.005-3.09Z"
              />
              <path
                fill="#EA4335"
                d="M12 4.75c1.76 0 3.345.605 4.59 1.795l3.44-3.44C17.95 1.19 15.235 0 12 0 7.31 0 3.255 2.685 1.28 6.605l4.005 3.09C6.23 6.86 8.875 4.75 12 4.75Z"
              />
            </svg>
            <div className="flex items-center gap-0.5" aria-hidden="true">
              {[0, 1, 2, 3].map((i) => (
                <Star
                  key={i}
                  className="h-3.5 w-3.5 text-[#FBBC04]"
                  fill="#FBBC04"
                />
              ))}
              <span className="relative inline-flex h-3.5 w-3.5">
                <Star className="h-3.5 w-3.5 text-[#cfc9c2]" fill="#cfc9c2" />
                <span className="absolute inset-y-0 left-0 w-[40%] overflow-hidden">
                  <Star
                    className="h-3.5 w-3.5 text-[#FBBC04]"
                    fill="#FBBC04"
                  />
                </span>
              </span>
            </div>
            <span className="text-[13px] font-bold text-[#181514] tabular-nums">
              {BRAND.rating} / 5
            </span>
            <span className="text-[12px] text-[#5c5654] tabular-nums">
              · {BRAND.reviewCount} Google reviews
            </span>
            <ArrowUpRight className="h-3.5 w-3.5 text-[#5c5654] transition-transform duration-[250ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#a92227]" />
          </a>
        </motion.div>

        {/* ZONE A: Single Cutting-Table Plate (40%) + Connected 4-Stage Bespoke Process Strip (60%) */}
        <div className="mt-8 grid grid-cols-1 gap-px border border-[#181514]/15 bg-[#181514]/15 lg:mt-10 lg:grid-cols-[2fr_3fr]">
          {/* Plate: Master tailor chalking navy worsted at the Monty Plaza cutting table */}
          <motion.figure
            initial={reduced ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={
              reduced ? { duration: 0 } : { duration: 0.7, ease: EDITORIAL_EASE }
            }
            className="group flex flex-col bg-[#f4f2ef]"
          >
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#ddd8d0]">
              <img
                src="/images/craft-st-chalking.jpg"
                alt="Master tailor's hands chalking a paper-pattern outline onto navy worsted suiting on a walnut cutting table beside brass tailor's shears and a measuring tape"
                loading="lazy"
                className="h-full w-full object-cover object-center transition-transform duration-[700ms] ease-[cubic-bezier(0.22,1,0.36,1)] [@media(hover:hover)]:group-hover:scale-[1.03] motion-reduce:transform-none motion-reduce:transition-none"
              />
            </div>
            <figcaption className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 border-t border-[#181514]/14 px-4 py-2.5 text-[11.5px] sm:px-5">
              <span className="font-bold tracking-[0.08em] text-[#181514] uppercase">
                Monty Plaza cutting table
              </span>
              <span className="text-[#5c5654]">
                Individual paper pattern archive
              </span>
            </figcaption>
          </motion.figure>

          {/* Connected 4-Stage Bespoke Process Strip (01 -> 04) */}
          <LayoutGroup id="zoooty-process-ledger">
            <div
              role="group"
              aria-label="Four-stage bespoke tailoring sequence"
              className="grid grid-cols-1 gap-px bg-[#181514]/15 sm:grid-cols-2 lg:grid-cols-4"
            >
              {BRAND.processSteps.map((item, idx) => {
                const meta = PROCESS_META[idx] ?? PROCESS_META[0];
                const isActive = idx === activeProcessIdx;

                return (
                  <motion.button
                    key={item.step}
                    type="button"
                    initial={reduced ? false : { opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={VIEWPORT_ONCE}
                    transition={
                      reduced
                        ? { duration: 0 }
                        : {
                            duration: 0.6,
                            delay: 0.08 + idx * 0.07,
                            ease: EDITORIAL_EASE,
                          }
                    }
                    onClick={() => setActiveProcessIdx(idx)}
                    onPointerEnter={(e) => {
                      if (e.pointerType === "mouse") setActiveProcessIdx(idx);
                    }}
                    aria-pressed={isActive}
                    className={`group relative flex flex-col justify-between gap-6 p-5 text-left transition-colors motion-reduce:transition-none focus-visible:z-10 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#a92227] lg:p-4 xl:p-5 ${
                      isActive
                        ? "bg-[#faf9f7]"
                        : "bg-[#f4f2ef] hover:bg-[#f8f7f4]"
                    }`}
                  >
                    {/* Passive Hover Rule on Inactive Cells + Shared Spring Chalk Rule on Active Cell */}
                    {!isActive && (
                      <span
                        aria-hidden="true"
                        className="absolute top-0 right-0 left-0 h-[3px] bg-transparent transition-colors group-hover:bg-[#181514]/20 motion-reduce:transition-none"
                      />
                    )}
                    {isActive && (
                      <motion.span
                        layoutId="zoooty-process-chalk"
                        aria-hidden="true"
                        className="absolute top-0 right-0 left-0 z-[2] h-[3px] bg-[#a92227]"
                        transition={chalkSpringTransition}
                      />
                    )}

                    {/* Top: Step numeral + cadence */}
                    <div>
                      <span
                        className={`zc-serif-num block text-[2.1rem] font-bold leading-none tabular-nums transition-colors motion-reduce:transition-none ${
                          isActive ? "text-[#a92227]" : "text-[#181514]"
                        }`}
                      >
                        {item.step}
                      </span>
                      <span className="mt-2 block text-[11.5px] font-semibold text-[#5c5654]">
                        {meta.cadence}
                      </span>
                    </div>

                    {/* Bottom: Title, detail & concrete deliverable */}
                    <div>
                      <h3 className="text-[16px] font-bold leading-snug text-[#181514]">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-[13px] leading-[1.55] text-[#5c5654]">
                        {item.detail}
                      </p>
                      <div className="mt-4 flex items-start gap-2 border-t border-[#181514]/12 pt-3 text-[12px] font-bold leading-snug text-[#181514]">
                        <span
                          aria-hidden="true"
                          className={`mt-[5px] h-1.5 w-1.5 shrink-0 transition-colors motion-reduce:transition-none ${
                            isActive ? "bg-[#a92227]" : "bg-[#181514]/55"
                          }`}
                        />
                        <span>{meta.deliverable}</span>
                      </div>
                    </div>
                  </motion.button>
                );
              })}
            </div>
          </LayoutGroup>
        </div>

        {/* ZONE B: Interactive Dual-Coded "Tailoring Services" Commission Board */}
        <motion.div
          initial={reduced ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_ONCE}
          transition={
            reduced ? { duration: 0 } : { duration: 0.7, ease: EDITORIAL_EASE }
          }
          className="mt-10 border border-[#181514]/15 bg-[#f4f2ef] lg:mt-12"
        >
          {/* Board Title Bar */}
          <div className="flex flex-col gap-2 border-b border-[#181514]/15 bg-[#eceae7]/80 px-4 py-4 sm:flex-row sm:items-end sm:justify-between sm:px-6">
            <div>
              <h3
                id="tailoring-services-heading"
                className="zc-garment-heading text-[clamp(1.55rem,2.4vw,2.15rem)] font-bold leading-tight text-[#181514]"
              >
                Tailoring Services
              </h3>
              <p className="mt-0.5 text-[13.5px] text-[#5c5654]">
                Every commission is cut from an individual paper pattern—select
                a discipline to inspect cloth construction and turnaround days.
              </p>
            </div>
            <p className="shrink-0 text-[12px] font-semibold text-[#5c5654] tabular-nums">
              Discipline{" "}
              <span className="font-bold text-[#a92227]">
                <RollingIndex
                  activeIdx={activeServiceIdx}
                  labels={SERVICE_INDEX_LABELS}
                  reduced={reduced}
                />
              </span>{" "}
              / 05 · Made-to-Order
            </p>
          </div>

          {/* Master-Detail Commission Stage: 5-Discipline Index + 3:4 Live Portrait + Spec Dossier */}
          <div className="grid grid-cols-1 gap-px bg-[#181514]/15 lg:grid-cols-[348px_1fr] xl:grid-cols-[445px_1fr]">
            {/* Left Column: 5 Interactive Tailoring Disciplines (Zero "Custom Quote" Pills) */}
            <LayoutGroup id="zoooty-service-ledger">
              <div
                role="group"
                aria-labelledby="tailoring-services-heading"
                className="flex flex-col divide-y divide-[#181514]/14 bg-[#f4f2ef]"
              >
                {BRAND.services.map((srv, idx) => {
                  const meta = SERVICES_SHOWCASE[idx] ?? SERVICES_SHOWCASE[0];
                  const isActive = idx === activeServiceIdx;

                  return (
                    <button
                      key={srv.title}
                      id={`zoooty-service-btn-${idx}`}
                      type="button"
                      onClick={() => setActiveServiceIdx(idx)}
                      onPointerEnter={(e) => {
                        if (e.pointerType === "mouse") setActiveServiceIdx(idx);
                      }}
                      onKeyDown={(e) => handleServiceKeyDown(e, idx)}
                      aria-pressed={isActive}
                      className={`group relative flex w-full flex-1 flex-col justify-center px-4 py-3 text-left transition-colors motion-reduce:transition-none focus-visible:z-10 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#a92227] sm:px-5 sm:py-3.5 lg:py-4 ${
                        isActive
                          ? "bg-[#faf9f7]"
                          : "bg-[#f4f2ef] hover:bg-[#f8f7f4]"
                      }`}
                    >
                      {/* Passive Hover Rule + Shared Spring Crimson Chalk Spine */}
                      {!isActive && (
                        <span
                          aria-hidden="true"
                          className="absolute top-0 bottom-0 left-0 w-[3px] bg-transparent transition-colors group-hover:bg-[#181514]/20 motion-reduce:transition-none"
                        />
                      )}
                      {isActive && (
                        <motion.span
                          layoutId="zoooty-service-chalk"
                          aria-hidden="true"
                          className="absolute top-0 bottom-0 left-0 z-[2] w-[3px] bg-[#a92227]"
                          transition={chalkSpringTransition}
                        />
                      )}

                      <div className="flex items-baseline justify-between gap-2.5">
                        <span className="flex min-w-0 items-baseline gap-2.5">
                          <span
                            className={`text-[12px] font-bold tabular-nums transition-colors motion-reduce:transition-none ${
                              isActive ? "text-[#a92227]" : "text-[#5c5654]"
                            }`}
                          >
                            {meta.indexLabel}
                          </span>
                          <span className="truncate text-[14.5px] font-bold text-[#181514] sm:text-[15px]">
                            {srv.title}
                          </span>
                        </span>

                        <span
                          className={`shrink-0 border px-2 py-0.5 text-[11.5px] font-bold tabular-nums transition-colors motion-reduce:transition-none ${
                            isActive
                              ? "border-[#a92227]/35 bg-[#a92227]/10 text-[#a92227]"
                              : "border-[#181514]/14 bg-[#eceae7] text-[#181514]"
                          }`}
                        >
                          {meta.turnaroundBadge}
                        </span>
                      </div>

                      <p className="mt-1 hidden pl-[24px] text-[12.5px] leading-[1.45] text-[#5c5654] sm:block">
                        {srv.description}
                      </p>
                    </button>
                  );
                })}
              </div>
            </LayoutGroup>

            {/* Center + Right: Locked 3:4 Garment Portrait Stage + 2x2 Bespoke Spec & Action Dossier */}
            <div className="grid grid-cols-1 gap-px bg-[#181514]/15 md:grid-cols-[272px_1fr] lg:grid-cols-[264px_1fr] xl:grid-cols-[336px_1fr]">
              {/* Uncropped 3:4 Garment Portrait Plate (0px CLS across all 5 disciplines) */}
              <div className="flex flex-col justify-between bg-[#eceae7]">
                <div className="mx-auto w-full max-w-[380px] md:max-w-none">
                  <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#e4e0da]">
                    <AnimatePresence initial={false} mode="sync">
                      <motion.img
                        key={activeService.indexLabel}
                        src={activeService.image}
                        alt={activeService.imageAlt}
                        className="absolute inset-0 h-full w-full object-cover object-center will-change-[transform,opacity,filter]"
                        initial={
                          reduced
                            ? { opacity: 1 }
                            : { opacity: 0, scale: 1.04, filter: "blur(5px)" }
                        }
                        animate={{
                          opacity: 1,
                          scale: 1,
                          filter: "blur(0px)",
                        }}
                        exit={
                          reduced
                            ? { opacity: 0 }
                            : { opacity: 0, scale: 1.015, filter: "blur(2px)" }
                        }
                        transition={
                          reduced
                            ? { duration: 0 }
                            : { duration: 0.52, ease: EDITORIAL_EASE }
                        }
                      />
                    </AnimatePresence>

                    {/* Top-Left Minimal Rolling Index & Trial Plate */}
                    <div className="pointer-events-none absolute top-3 left-3 z-10 flex items-center gap-2 border border-[#181514]/15 bg-[#faf9f7]/92 px-2.5 py-1 text-[11px] backdrop-blur-[4px]">
                      <span className="font-bold text-[#a92227] tabular-nums">
                        <RollingIndex
                          activeIdx={activeServiceIdx}
                          labels={SERVICE_INDEX_LABELS}
                          reduced={reduced}
                        />{" "}
                        / 05
                      </span>
                      <span
                        aria-hidden="true"
                        className="h-3 w-px bg-[#181514]/20"
                      />
                      <span className="inline-flex overflow-hidden">
                        <AnimatePresence mode="wait" initial={false}>
                          <motion.span
                            key={activeService.indexLabel}
                            initial={reduced ? false : { opacity: 0, y: 3 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={
                              reduced ? { opacity: 0 } : { opacity: 0, y: -3 }
                            }
                            transition={microTagTransition}
                            className="truncate font-semibold text-[#181514]"
                          >
                            {activeService.trialsLabel}
                          </motion.span>
                        </AnimatePresence>
                      </span>
                    </div>
                  </div>
                </div>

                {/* Docked Garment Plate Caption */}
                <div className="flex items-center justify-between gap-2 overflow-hidden border-t border-[#181514]/15 bg-[#f4f2ef] px-3.5 py-2.5 text-[11.5px]">
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.div
                      key={activeService.indexLabel}
                      initial={reduced ? false : { opacity: 0, y: 3 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={reduced ? { opacity: 0 } : { opacity: 0, y: -3 }}
                      transition={microTagTransition}
                      className="flex min-w-0 items-center gap-2"
                    >
                      <span
                        aria-hidden="true"
                        className="h-2.5 w-2.5 shrink-0 border border-[#181514]/25"
                        style={{ backgroundColor: activeService.swatch }}
                      />
                      <span className="truncate font-semibold text-[#181514]">
                        {activeService.plateCaption}
                      </span>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>

              {/* Active Discipline Specification & Commission Actions */}
              <div className="flex flex-col justify-between bg-[#faf9f7] p-5 sm:p-6 xl:p-7">
                {/* Single-Cell Overlap Grid guarantees 0.00px vertical CLS during crossfades */}
                <div className="grid [&>*]:[grid-area:1/1]">
                  <AnimatePresence initial={false} mode="sync">
                    <motion.div
                      key={activeService.indexLabel}
                      initial={
                        reduced
                          ? false
                          : { opacity: 0, y: 8, filter: "blur(4px)" }
                      }
                      animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                      exit={
                        reduced
                          ? { opacity: 0 }
                          : {
                              opacity: 0,
                              y: -6,
                              filter: "blur(3px)",
                              pointerEvents: "none",
                            }
                      }
                      transition={
                        reduced
                          ? { duration: 0 }
                          : { duration: 0.42, ease: EDITORIAL_EASE }
                      }
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-2 text-[12px] font-bold text-[#a92227]">
                          <span
                            aria-hidden="true"
                            className="h-1.5 w-1.5 bg-[#a92227]"
                          />
                          <span>{activeService.occasionTag}</span>
                        </span>
                        <span className="text-[12px] font-semibold text-[#5c5654]">
                          Monty Plaza Workroom
                        </span>
                      </div>

                      <h4 className="zc-garment-heading mt-1.5 text-[clamp(1.55rem,2.15vw,2.1rem)] font-bold leading-[1.08] text-[#181514]">
                        {activeServiceBase.title}
                      </h4>

                      {/* Mobile summary line + Master Cutter's Construction Note */}
                      <p className="mt-2 text-[13px] leading-[1.5] text-[#5c5654] sm:hidden">
                        {activeServiceBase.description}
                      </p>
                      <p className="mt-2.5 min-h-[66px] text-[13.5px] leading-[1.58] text-[#231e1d]">
                        {activeService.cutterNote}
                      </p>

                      {/* 2x2 Architectural Construction & Turnaround Ledger */}
                      <dl className="mt-4 grid grid-cols-1 gap-px border border-[#181514]/14 bg-[#181514]/14 sm:grid-cols-2">
                        <div className="min-h-[60px] bg-[#f4f2ef] px-3.5 py-2.5">
                          <dt className="text-[11px] font-semibold text-[#5c5654]">
                            Turnaround &amp; trials
                          </dt>
                          <dd className="mt-0.5 text-[13px] font-bold text-[#181514] tabular-nums">
                            {activeService.turnaroundDetail}
                          </dd>
                        </div>
                        <div className="min-h-[60px] bg-[#f4f2ef] px-3.5 py-2.5">
                          <dt className="text-[11px] font-semibold text-[#5c5654]">
                            Commission benchmark
                          </dt>
                          <dd className="mt-0.5 text-[13px] font-bold text-[#181514] tabular-nums">
                            {activeService.benchmark}
                          </dd>
                        </div>
                        <div className="min-h-[60px] bg-[#f4f2ef] px-3.5 py-2.5">
                          <dt className="text-[11px] font-semibold text-[#5c5654]">
                            Canvas &amp; structure
                          </dt>
                          <dd className="mt-0.5 text-[13px] font-bold text-[#181514]">
                            {activeService.construction}
                          </dd>
                        </div>
                        <div className="min-h-[60px] bg-[#f4f2ef] px-3.5 py-2.5">
                          <dt className="text-[11px] font-semibold text-[#5c5654]">
                            In-house cloth archive
                          </dt>
                          <dd className="mt-0.5 text-[13px] font-bold text-[#181514]">
                            {activeService.clothArchive}
                          </dd>
                        </div>
                      </dl>
                    </motion.div>
                  </AnimatePresence>
                </div>

                {/* Persistent CTA Action Block outside AnimatePresence (never unmounts or loses focus) */}
                <div className="mt-5">
                  <div className="flex flex-col gap-2.5 sm:flex-row">
                    <button
                      type="button"
                      onClick={() =>
                        openStoreModal(
                          `Fitting Consultation — ${activeServiceBase.title}`
                        )
                      }
                      className="group inline-flex min-h-[46px] flex-1 items-center justify-between gap-3 bg-[#181514] px-4 text-[12.5px] font-bold tracking-[0.03em] text-[#faf9f7] uppercase transition-[background-color,color,transform] hover:bg-[#a92227] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a92227] active:scale-[0.985] motion-reduce:transition-none motion-reduce:active:scale-100 sm:px-5"
                    >
                      <span>Book a Fitting</span>
                      <ArrowUpRight className="h-4 w-4 shrink-0 transition-transform duration-[250ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        handleBrowseRack(activeService.rackCategory)
                      }
                      className="group inline-flex min-h-[46px] items-center justify-between gap-2.5 border border-[#181514]/24 bg-[#f4f2ef] px-4 text-[12.5px] font-bold text-[#181514] transition-[background-color,border-color,transform] hover:border-[#181514] hover:bg-[#eceae7] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a92227] active:scale-[0.985] motion-reduce:transition-none motion-reduce:active:scale-100 sm:px-5"
                    >
                      <span>Browse on The Rack</span>
                      <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-[#a92227] transition-transform duration-[250ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </button>
                  </div>

                  <div className="mt-3.5 flex items-start gap-2.5 border-t border-[#181514]/12 pt-3 text-[12px] leading-[1.45] text-[#5c5654]">
                    <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#a92227]" />
                    <span>
                      Zoooty Fit Guarantee — complimentary trial refinements
                      until the shoulder pitch and drape sit sharp.
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* ZONE C: Monty Plaza, Salem Flagship Showroom Dossier (#181514 Suiting Espresso) */}
        <motion.div
          initial={reduced ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_ONCE}
          transition={
            reduced ? { duration: 0 } : { duration: 0.7, ease: EDITORIAL_EASE }
          }
          className="mt-8 grid grid-cols-1 border border-[#181514] bg-[#181514] text-[#faf9f7] lg:mt-10 lg:grid-cols-[0.95fr_1.25fr]"
        >
          {/* Showroom Architectural Plate */}
          <div className="group relative min-h-[240px] overflow-hidden border-b border-white/14 bg-[#120f0e] sm:min-h-[300px] lg:min-h-full lg:border-r lg:border-b-0">
            <img
              src="/images/craft-st-showroom.jpg"
              alt="Warm bespoke tailoring showroom with floor-to-ceiling walnut shelves of suiting cloth bolts, a cutting table with shears and a brass rail of hanging tailored jackets"
              loading="lazy"
              className="h-full w-full object-cover object-center transition-transform duration-[700ms] ease-[cubic-bezier(0.22,1,0.36,1)] [@media(hover:hover)]:group-hover:scale-[1.04] motion-reduce:transform-none motion-reduce:transition-none"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#181514]/92 via-[#181514]/35 to-transparent"
            />
            <div className="absolute right-4 bottom-3.5 left-4 flex items-center justify-between gap-2 text-[11.5px] font-semibold text-[#faf9f7]">
              <span className="inline-flex items-center gap-2">
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 shrink-0 bg-[#a92227]"
                />
                <span>Flagship Showroom · #288 Monty Plaza, 5 Roads</span>
              </span>
              <span className="hidden text-[#d6d1cb] sm:inline">
                Salem - 636004
              </span>
            </div>
          </div>

          {/* Salon Ledger & Direct Appointment Actions */}
          <div className="flex flex-col justify-between p-5 sm:p-7 xl:p-8">
            <div>
              <div className="flex items-center gap-2.5">
                <span
                  aria-hidden="true"
                  className="inline-block h-[1.5px] w-6 bg-[#a92227]"
                />
                <span className="text-[11.5px] font-bold tracking-[0.08em] text-[#d6d1cb] uppercase">
                  Visit the Salem Showroom
                </span>
              </div>

              <h3 className="zc-garment-heading mt-1.5 text-[clamp(1.9rem,3vw,2.55rem)] font-semibold leading-[1.06] text-[#faf9f7]">
                Zoooty · Salem
              </h3>

              <p className="mt-2 max-w-[58ch] text-[13.5px] leading-[1.6] text-[#d6d1cb]">
                Walk in for complimentary posture assessment, inspect suiting
                and shirting bolts in natural light, or book a private groom
                consultation with our master cutters.
              </p>

              {/* 3-Column Architectural Contact & Address Ledger */}
              <div className="mt-6 grid grid-cols-1 gap-px border border-white/14 bg-white/14 sm:grid-cols-3">
                <div className="flex flex-col justify-between bg-[#1e1a19] p-4">
                  <div>
                    <div className="flex items-center gap-2 text-[11.5px] font-semibold text-[#d6d1cb]">
                      <MapPin className="h-3.5 w-3.5 shrink-0 text-[#e04f54]" />
                      <span>Showroom address</span>
                    </div>
                    <p className="mt-1.5 text-[13px] font-bold leading-snug text-[#faf9f7]">
                      {BRAND.primaryAddress}
                    </p>
                    <p className="mt-1 text-[12px] leading-snug text-[#cfc9c2]">
                      {BRAND.landmark} · {BRAND.cityStatePin}
                    </p>
                  </div>
                  <a
                    href={BRAND.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group mt-3 inline-flex w-fit items-center gap-1 text-[12px] font-bold text-[#faf9f7] underline decoration-white/35 underline-offset-4 transition-colors hover:text-white hover:decoration-[#e04f54] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    <span>Get Directions</span>
                    <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-[#e04f54] transition-transform duration-[250ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                </div>

                <div className="bg-[#1e1a19] p-4">
                  <div className="flex items-center gap-2 text-[11.5px] font-semibold text-[#d6d1cb]">
                    <Clock className="h-3.5 w-3.5 shrink-0 text-[#e04f54]" />
                    <span>Atelier hours</span>
                  </div>
                  <p className="mt-1.5 text-[13px] font-bold text-[#faf9f7] tabular-nums">
                    Open Daily · 9:30 AM – 9:00 PM
                  </p>
                  <p className="mt-1 text-[12px] leading-snug text-[#cfc9c2]">
                    Walk-ins welcome; call ahead to reserve trial room slots for
                    wedding parties.
                  </p>
                </div>

                <div className="bg-[#1e1a19] p-4">
                  <div className="flex items-center gap-2 text-[11.5px] font-semibold text-[#d6d1cb]">
                    <Phone className="h-3.5 w-3.5 shrink-0 text-[#e04f54]" />
                    <span>Fitting desk</span>
                  </div>
                  <div className="mt-1.5 flex flex-col gap-1 text-[13px] font-bold text-[#faf9f7] tabular-nums">
                    {BRAND.phones.map((ph) => (
                      <a
                        key={ph}
                        href={`tel:${ph.replace(/\s+/g, "")}`}
                        className="w-fit underline decoration-white/25 underline-offset-4 transition-colors hover:text-white hover:decoration-[#e04f54] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                      >
                        {ph}
                      </a>
                    ))}
                  </div>
                  <a
                    href={`mailto:${BRAND.email}`}
                    className="mt-2 inline-block truncate text-[12px] text-[#cfc9c2] transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    {BRAND.email}
                  </a>
                </div>
              </div>
            </div>

            {/* Direct Showroom Actions */}
            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() =>
                    openStoreModal(
                      "In-store fitting consultation — Monty Plaza, Salem"
                    )
                  }
                  className="group inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 bg-[#a92227] px-6 text-[13px] font-bold tracking-[0.03em] text-white uppercase transition-[background-color,transform] hover:bg-[#c4282e] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white active:scale-[0.985] motion-reduce:transition-none motion-reduce:active:scale-100 sm:flex-initial"
                >
                  <span>Book a Fitting</span>
                  <ArrowUpRight className="h-4 w-4 shrink-0 transition-transform duration-[250ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </button>

                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 border border-white/24 bg-[#231e1d] px-5 text-[13px] font-semibold text-[#faf9f7] transition-[background-color,border-color,transform] hover:border-white/50 hover:bg-[#2d2726] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white active:scale-[0.985] motion-reduce:transition-none motion-reduce:active:scale-100 sm:flex-initial"
                >
                  <MessageCircle className="h-4 w-4 shrink-0 text-[#e04f54]" />
                  <span>WhatsApp</span>
                </a>
              </div>

              <p className="text-[12px] text-[#cfc9c2]">
                Near The Chennai Silks · Five Roads, Salem
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
