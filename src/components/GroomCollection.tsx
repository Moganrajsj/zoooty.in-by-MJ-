"use client";

import React, { useState, useCallback } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight, Check, Heart, Ruler, ShieldCheck } from "lucide-react";
import { GROOM_PRODUCTS } from "@/data/zoooty";
import { useStore, formatINR, type SizeOption } from "@/context/StoreContext";

const GROOM_SIZES: SizeOption[] = ["38", "40", "42", "44", "Custom"];

interface CeremonyMeta {
  shortLabel: string;
  ceremony: string;
  setting: string;
  swatch: string;
}

const CEREMONY_META: Record<string, CeremonyMeta> = {
  "groom-court-classic": {
    shortLabel: "Court Suit",
    ceremony: "Civil Vows & Formal Court",
    setting: "Daylight Colonnade",
    swatch: "#2c2e30",
  },
  "groom-navy-blazer": {
    shortLabel: "Navy Blazer",
    ceremony: "Engagement & Cocktail",
    setting: "Golden-Hour Terrace",
    swatch: "#18283e",
  },
  "groom-royal-maroon": {
    shortLabel: "Maroon Sherwani",
    ceremony: "Muhurtham Ceremony",
    setting: "Sandstone Palace Arch",
    swatch: "#66141c",
  },
  "groom-champagne": {
    shortLabel: "Brocade Bandhgala",
    ceremony: "Nikah & Day Wedding",
    setting: "Sunlit Teak Courtyard",
    swatch: "#d2ba91",
  },
  "groom-emerald": {
    shortLabel: "Emerald Tuxedo",
    ceremony: "Twilight Reception",
    setting: "Candlelit Staircase",
    swatch: "#163f32",
  },
  "groom-oxblood-arch": {
    shortLabel: "Oxblood Tuxedo",
    ceremony: "Black-Tie Reception",
    setting: "Chandelier Salon",
    swatch: "#4b1219",
  },
  "groom-trial-bespoke": {
    shortLabel: "Bespoke 3-Piece",
    ceremony: "Private Atelier Commission",
    setting: "Monty Plaza Fitting Room",
    swatch: "#20242b",
  },
};

const SIZE_GUIDANCE: Record<SizeOption, string> = {
  "36": "36 in chest · Slim posture block with complimentary waist & sleeve tuning",
  "38": "38 in chest · Tailored block with complimentary waist & sleeve refinement",
  "40": "40 in chest · Classic groom block with posture & shoulder pitch check",
  "42": "42 in chest · Structured chest canvas with custom trouser waist cut",
  "44": "44 in chest · Broad-shoulder pattern block with full basted fitting",
  Custom: "Individual paper pattern drafted from 24 posture measurements in Salem",
};

export default function GroomCollection() {
  const { addToCart, toggleWishlist, isWishlisted, openStoreModal } = useStore();
  const prefersReducedMotion = useReducedMotion();

  // Default to Look 03 (Royal Maroon Velvet Sherwani) to anchor the Muhurtham showcase
  const [activeIndex, setActiveIndex] = useState<number>(2);
  const [selectedSize, setSelectedSize] = useState<SizeOption>("Custom");
  const [justCommissionedId, setJustCommissionedId] = useState<string | null>(null);

  const total = GROOM_PRODUCTS.length;
  const active = GROOM_PRODUCTS[activeIndex] ?? GROOM_PRODUCTS[0];
  const meta = CEREMONY_META[active.id] ?? {
    shortLabel: active.name,
    ceremony: "Ceremony Commission",
    setting: "Salem Bespoke Atelier",
    swatch: "#231e1d",
  };

  const saved = isWishlisted(active.id);
  const formattedIndex = String(activeIndex + 1).padStart(2, "0");
  const formattedTotal = String(total).padStart(2, "0");

  const selectLook = useCallback((idx: number) => {
    setActiveIndex(idx);
    setJustCommissionedId(null);
  }, []);

  const prevLook = useCallback(() => {
    setActiveIndex((i) => (i - 1 + total) % total);
    setJustCommissionedId(null);
  }, [total]);

  const nextLook = useCallback(() => {
    setActiveIndex((i) => (i + 1) % total);
    setJustCommissionedId(null);
  }, [total]);

  const handleSectionKeyDown = (e: React.KeyboardEvent<HTMLElement>) => {
    const target = e.target as HTMLElement | null;
    if (
      target &&
      (target.tagName === "INPUT" ||
        target.tagName === "TEXTAREA" ||
        target.tagName === "SELECT")
    ) {
      return;
    }
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      prevLook();
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      nextLook();
    }
  };

  const handleCommission = () => {
    addToCart({
      id: active.id,
      name: active.name,
      subtitle: `${active.fabric} · Groom Edit`,
      price: active.price,
      image: active.image,
      size: selectedSize,
    });
    setJustCommissionedId(`${active.id}-${selectedSize}`);
    window.setTimeout(() => {
      setJustCommissionedId((curr) =>
        curr === `${active.id}-${selectedSize}` ? null : curr
      );
    }, 1800);
  };

  const isJustAdded = justCommissionedId === `${active.id}-${selectedSize}`;

  return (
    <section
      id="groom"
      aria-labelledby="groom-collection-heading"
      onKeyDown={handleSectionKeyDown}
      className="zg-section relative w-full border-t border-[#151919]/15 bg-[#eceae7] py-16 text-[#151919] sm:py-20 lg:py-24"
    >
      <style>{`
        .zg-section {
          font-family: var(--font-archivo), system-ui, sans-serif;
        }

        .zg-title-sans {
          font-family: var(--font-archivo-black), var(--font-archivo), system-ui, sans-serif;
          letter-spacing: -0.045em;
        }

        .zg-title-serif {
          font-family: var(--font-bodoni-italic), Georgia, serif;
          font-style: italic;
          font-weight: 600;
          letter-spacing: -0.03em;
        }

        .zg-garment-heading {
          font-family: var(--font-cormorant), Georgia, serif;
          letter-spacing: -0.015em;
        }

        .zg-chamfer-primary {
          --cut: 12px;
          position: relative;
          display: inline-flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          min-height: 50px;
          padding: 0 16px;
          background-color: #151919;
          color: #eceae7;
          font-family: var(--font-archivo), system-ui, sans-serif;
          font-weight: 700;
          font-size: 12.5px;
          letter-spacing: 0.04em;
          text-transform: uppercase;
          white-space: nowrap;
          clip-path: polygon(
            0 0,
            100% 0,
            100% calc(100% - var(--cut)),
            calc(100% - var(--cut)) 100%,
            0 100%
          );
          overflow: hidden;
          outline: none;
          transition: color 0.12s linear;
        }

        @media (min-width: 640px) {
          .zg-chamfer-primary {
            padding: 0 22px;
            font-size: 13px;
          }
        }

        .zg-chamfer-primary::before {
          content: "";
          position: absolute;
          inset: 0;
          z-index: 0;
          pointer-events: none;
          background-image: linear-gradient(45deg, #a92227 50%, transparent 50.5%);
          background-size: 260% 260%;
          background-position: 100% 0;
          background-repeat: no-repeat;
          transition: background-position 0.16s linear;
        }

        .zg-chamfer-primary:hover::before,
        .zg-chamfer-primary:focus-visible::before,
        .zg-chamfer-primary[data-added="true"]::before {
          background-position: 0 100%;
        }

        .zg-chamfer-primary:hover,
        .zg-chamfer-primary:focus-visible,
        .zg-chamfer-primary[data-added="true"] {
          color: #ffffff;
        }

        .zg-chamfer-primary:focus-visible::after {
          content: "";
          position: absolute;
          inset: 3px;
          z-index: 2;
          border: 1.5px solid #ffffff;
          pointer-events: none;
          clip-path: polygon(
            0 0,
            100% 0,
            100% calc(100% - 10px),
            calc(100% - 10px) 100%,
            0 100%
          );
        }

        @media (prefers-reduced-motion: reduce) {
          .zg-chamfer-primary,
          .zg-chamfer-primary::before {
            transition: none !important;
          }
        }
      `}</style>

      <div className="mx-auto max-w-[1380px] px-4 sm:px-8 lg:px-8 xl:px-10">
        {/* Architectural Header Ledger */}
        <div className="flex flex-col gap-4 border-b border-[#151919]/15 pb-6 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="mb-2.5 flex items-center gap-2.5">
              <svg
                viewBox="0 0 24 24"
                aria-hidden="true"
                className="h-4 w-4 shrink-0 fill-[#a92227]"
              >
                <path d="M12 0c.9 6.3 5.7 11.1 12 12-6.3.9-11.1 5.7-12 12-.9-6.3-5.7-11.1-12-12C6.3 11.1 11.1 6.3 12 0z" />
              </svg>
              <span className="text-[12px] font-bold tracking-[0.06em] text-[#181514] uppercase">
                Ceremony Lookbook — For the Muhurtham &amp; Every Vow After
              </span>
            </div>

            <h2
              id="groom-collection-heading"
              className="flex flex-wrap items-baseline gap-x-3.5 gap-y-1 text-[clamp(2.15rem,4.6vw,3.85rem)] leading-[0.96] text-[#151919]"
            >
              <span className="zg-title-sans uppercase">THE GROOM</span>
              <span className="zg-title-serif text-[1.06em]">
                Collection<span className="text-[#a92227]">.</span>
              </span>
            </h2>
          </div>

          {/* Sequence Counter + Prev / Next Controls */}
          <div className="flex items-center justify-between gap-5 md:justify-end">
            <div className="text-left md:text-right">
              <p className="text-[11.5px] font-semibold text-[#565957]">
                {meta.ceremony}
              </p>
              <p className="mt-0.5 text-[15px] font-bold tracking-[0.04em] text-[#151919] tabular-nums">
                Look {formattedIndex}{" "}
                <span className="font-normal text-[#565957]">/ {formattedTotal}</span>
              </p>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={prevLook}
                aria-label="Previous groom look"
                className="flex h-11 w-11 items-center justify-center border border-[#151919]/22 bg-[#f6f4f1] text-[#151919] transition hover:border-[#151919] hover:bg-[#151919] hover:text-[#eceae7] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a92227]"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={nextLook}
                aria-label="Next groom look"
                className="flex h-11 w-11 items-center justify-center border border-[#151919]/22 bg-[#f6f4f1] text-[#151919] transition hover:border-[#151919] hover:bg-[#151919] hover:text-[#eceae7] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a92227]"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Asymmetric Runway Stage: 7-Look Contact Rail + Uncropped 3:4 Portrait + Bespoke Commission Dossier */}
        <div className="mt-7 grid grid-cols-1 items-start gap-6 lg:mt-8 lg:grid-cols-[152px_330px_1fr] lg:gap-5 xl:grid-cols-[184px_432px_1fr] xl:gap-8">
          {/* Desktop Vertical Contact-Sheet Filmstrip (All 7 Looks Visible at Once) */}
          <div
            aria-label="Browse all seven groom looks"
            className="hidden lg:flex lg:flex-col lg:justify-between lg:gap-2"
          >
            {GROOM_PRODUCTS.map((item, idx) => {
              const isActive = idx === activeIndex;
              const itemMeta = CEREMONY_META[item.id];
              const num = String(idx + 1).padStart(2, "0");

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => selectLook(idx)}
                  aria-pressed={isActive}
                  aria-label={`Look ${num}: ${item.name}`}
                  className={`group relative flex w-full items-center gap-3 border p-2 text-left transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a92227] ${
                    isActive
                      ? "border-[#151919] bg-[#faf9f7] shadow-[0_6px_20px_rgba(21,25,25,0.08)]"
                      : "border-[#151919]/14 bg-[#e4e1dc]/75 hover:border-[#151919]/40 hover:bg-[#f3f1ee]"
                  }`}
                >
                  {/* Active Crimson Spine Rule */}
                  <span
                    aria-hidden="true"
                    className={`absolute top-0 bottom-0 left-0 w-[3px] transition-colors ${
                      isActive
                        ? "bg-[#a92227]"
                        : "bg-transparent group-hover:bg-[#151919]/25"
                    }`}
                  />

                  <div className="relative h-[62px] w-[46px] shrink-0 overflow-hidden border border-[#151919]/12 bg-[#dbd7d1]">
                    <img
                      src={item.image}
                      alt=""
                      loading="lazy"
                      className="h-full w-full object-cover object-top"
                    />
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-1">
                      <span
                        className={`text-[10.5px] font-bold tabular-nums ${
                          isActive ? "text-[#a92227]" : "text-[#565957]"
                        }`}
                      >
                        {num}
                      </span>
                      {item.discountBadge && (
                        <span className="bg-[#a92227]/12 px-1.5 py-0.5 text-[9.5px] font-bold text-[#a92227]">
                          {item.discountBadge}
                        </span>
                      )}
                    </div>
                    <p
                      className={`mt-0.5 truncate text-[12px] font-bold leading-tight ${
                        isActive
                          ? "text-[#151919]"
                          : "text-[#151919]/80 group-hover:text-[#151919]"
                      }`}
                    >
                      {itemMeta?.shortLabel ?? item.name}
                    </p>
                    <p className="mt-0.5 truncate text-[10.5px] text-[#565957]">
                      {item.color}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Primary Visual Stage: Uncropped 3:4 Portrait Editorial Frame */}
          <div className="mx-auto w-full max-w-[460px] lg:mx-0 lg:max-w-none">
            <div className="relative aspect-[3/4] w-full overflow-hidden border border-[#151919]/20 bg-[#dcd8d2]">
              <AnimatePresence initial={false}>
                <motion.img
                  key={active.id}
                  src={active.image}
                  alt={`${active.name} — ${meta.ceremony}`}
                  initial={
                    prefersReducedMotion ? false : { opacity: 0, scale: 1.018 }
                  }
                  animate={{ opacity: 1, scale: 1 }}
                  exit={prefersReducedMotion ? undefined : { opacity: 0 }}
                  transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-0 h-full w-full object-cover object-top"
                />
              </AnimatePresence>

              {/* Top-Left Minimal Index & Setting Plate (safe top margin, never obscures face) */}
              <div className="pointer-events-none absolute top-3.5 left-3.5 z-10 flex items-center gap-2 border border-[#151919]/15 bg-[#eceae7]/92 px-2.5 py-1 backdrop-blur-[2px]">
                <span className="text-[11px] font-bold tracking-[0.05em] text-[#a92227] tabular-nums">
                  {formattedIndex} / {formattedTotal}
                </span>
                <span aria-hidden="true" className="h-3 w-[1px] bg-[#151919]/20" />
                <span className="text-[11px] font-semibold text-[#151919]">
                  {meta.setting}
                </span>
              </div>

              {/* Top-Right Seasonal / Atelier Privilege Seal */}
              {active.discountBadge && (
                <div className="pointer-events-none absolute top-3.5 right-3.5 z-10 bg-[#a92227] px-2.5 py-1 text-[11px] font-bold tracking-[0.04em] text-white">
                  {active.discountBadge}
                </div>
              )}
            </div>

            {/* Physical Lookbook Plate Caption Docked Below Portrait (0% photo obstruction) */}
            <div className="flex items-center justify-between border-x border-b border-[#151919]/20 bg-[#f6f4f1] px-3.5 py-2.5 text-[11.5px]">
              <div className="flex min-w-0 items-center gap-2">
                <span
                  aria-hidden="true"
                  className="h-2.5 w-2.5 shrink-0 border border-[#151919]/25"
                  style={{ backgroundColor: meta.swatch }}
                />
                <span className="truncate font-semibold text-[#151919]">
                  {active.color}
                </span>
                <span className="text-[#565957]">/ {active.fabric}</span>
              </div>
              <span className="shrink-0 font-semibold text-[#565957]">
                3:4 Lookbook
              </span>
            </div>

            {/* Mobile & Tablet 7-Look Contact Strip (All 7 Portraits Simultaneous on 360px–1023px) */}
            <div
              aria-label="Browse all seven groom looks"
              className="mt-3.5 grid grid-cols-7 gap-1 sm:gap-2 lg:hidden"
            >
              {GROOM_PRODUCTS.map((item, idx) => {
                const isActive = idx === activeIndex;
                const num = String(idx + 1).padStart(2, "0");

                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => selectLook(idx)}
                    aria-pressed={isActive}
                    aria-label={`Look ${num}: ${item.name}`}
                    className={`group flex flex-col items-center border p-1 transition focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#a92227] ${
                      isActive
                        ? "border-[#a92227] bg-[#faf9f7] ring-1 ring-[#a92227]"
                        : "border-[#151919]/15 bg-[#e4e1dc] opacity-80 hover:opacity-100"
                    }`}
                  >
                    <div className="aspect-[3/4] w-full overflow-hidden bg-[#d6d1cb]">
                      <img
                        src={item.image}
                        alt=""
                        loading="lazy"
                        className="h-full w-full object-cover object-top"
                      />
                    </div>
                    <span
                      className={`mt-1 text-[10px] font-bold leading-none tabular-nums ${
                        isActive ? "text-[#a92227]" : "text-[#151919]"
                      }`}
                    >
                      {num}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Stage: Bespoke Commission Dossier */}
          <motion.div
            key={active.id}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col border border-[#151919]/16 bg-[#f6f4f1] p-5 sm:p-6 xl:p-7"
          >
            {/* Ceremony & Subtitle Header */}
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-2 text-[12px] font-bold text-[#a92227]">
                <span aria-hidden="true" className="h-1.5 w-1.5 bg-[#a92227]" />
                {meta.ceremony}
              </span>
              <span className="text-[12px] font-semibold text-[#565957]">
                {active.subtitle}
              </span>
            </div>

            {/* Garment Title */}
            <h3 className="zg-garment-heading mt-1.5 text-[clamp(1.75rem,2.45vw,2.4rem)] font-bold leading-[1.06] text-[#151919]">
              {active.name}
            </h3>

            {/* Pricing Ledger */}
            <div className="mt-3 flex flex-wrap items-baseline justify-between gap-3 border-b border-[#151919]/14 pb-4">
              <div className="flex flex-wrap items-baseline gap-2.5">
                <span className="text-[25px] font-extrabold tracking-[-0.02em] text-[#151919] sm:text-[27px]">
                  {formatINR(active.price)}
                </span>
                {active.originalPrice && (
                  <span className="text-[14.5px] font-medium text-[#565957] line-through">
                    {formatINR(active.originalPrice)}
                  </span>
                )}
                {active.discountBadge && (
                  <span className="border border-[#a92227]/30 bg-[#a92227]/10 px-2 py-0.5 text-[11px] font-bold text-[#a92227]">
                    {active.discountBadge} Groom Privilege
                  </span>
                )}
              </div>
              <span className="text-[11.5px] font-medium text-[#565957]">
                Incl. basted trial &amp; alterations
              </span>
            </div>

            {/* Master Cutter Note */}
            <p className="mt-3.5 text-[14px] leading-[1.5] text-[#231e1d]">
              {active.craftNote}
            </p>

            {/* 2×2 Architectural Specification Ledger */}
            <dl className="mt-4 grid grid-cols-1 gap-px border border-[#151919]/14 bg-[#151919]/14 sm:grid-cols-2">
              <div className="bg-[#faf9f7] px-3.5 py-2.5">
                <dt className="text-[11px] font-semibold text-[#565957]">
                  Cloth &amp; Weave
                </dt>
                <dd className="mt-0.5 text-[13px] font-bold text-[#151919]">
                  {active.fabric}
                </dd>
              </div>
              <div className="bg-[#faf9f7] px-3.5 py-2.5">
                <dt className="text-[11px] font-semibold text-[#565957]">
                  Collar &amp; Lapel
                </dt>
                <dd className="mt-0.5 text-[13px] font-bold text-[#151919]">
                  {active.lapelOrCollar}
                </dd>
              </div>
              <div className="bg-[#faf9f7] px-3.5 py-2.5">
                <dt className="text-[11px] font-semibold text-[#565957]">
                  Cut &amp; Posture
                </dt>
                <dd className="mt-0.5 text-[13px] font-bold text-[#151919]">
                  {active.fit}
                </dd>
              </div>
              <div className="bg-[#faf9f7] px-3.5 py-2.5">
                <dt className="text-[11px] font-semibold text-[#565957]">
                  Atelier Turnaround
                </dt>
                <dd className="mt-0.5 text-[13px] font-bold text-[#151919]">
                  {active.leadTime}
                </dd>
              </div>
            </dl>

            {/* Showroom Availability Strip */}
            <div className="mt-2.5 flex items-center justify-between gap-3 border border-[#151919]/12 bg-[#eceae7]/75 px-3.5 py-2 text-[12px]">
              <div className="flex items-center gap-2 font-semibold text-[#151919]">
                <span
                  aria-hidden="true"
                  className="h-2 w-2 rounded-full bg-[#a92227]"
                />
                <span>{active.availability}</span>
              </div>
              <span className="hidden shrink-0 text-[#565957] sm:inline">
                Monty Plaza, 5 Roads
              </span>
            </div>

            {/* Interactive Size / Fit Profile Selector */}
            <div className="mt-4">
              <div className="flex items-center justify-between gap-2">
                <span
                  id="groom-size-label"
                  className="text-[12.5px] font-bold text-[#151919]"
                >
                  Select Fit / Chest Size
                </span>
                <button
                  type="button"
                  onClick={() =>
                    openStoreModal(
                      `Groom Measurement Consultation — ${active.name}`
                    )
                  }
                  className="inline-flex items-center gap-1 text-[11.5px] font-semibold text-[#565957] underline decoration-[#151919]/30 underline-offset-4 transition hover:text-[#a92227] hover:decoration-[#a92227] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a92227]"
                >
                  <Ruler className="h-3.5 w-3.5" />
                  <span>Posture fit guide</span>
                </button>
              </div>

              <div
                role="group"
                aria-labelledby="groom-size-label"
                className="mt-2 grid grid-cols-5 gap-2"
              >
                {GROOM_SIZES.map((sz) => {
                  const isSelected = selectedSize === sz;
                  return (
                    <button
                      key={sz}
                      type="button"
                      onClick={() => setSelectedSize(sz)}
                      aria-pressed={isSelected}
                      className={`relative flex h-10 items-center justify-center border px-2 text-[12.5px] font-bold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a92227] ${
                        isSelected
                          ? "border-[#151919] bg-[#151919] text-[#eceae7]"
                          : "border-[#151919]/20 bg-[#faf9f7] text-[#151919] hover:border-[#a92227] hover:text-[#a92227]"
                      }`}
                    >
                      <span>{sz}</span>
                      {isSelected && (
                        <span
                          aria-hidden="true"
                          className="absolute right-0 bottom-0 left-0 h-[2.5px] bg-[#a92227]"
                        />
                      )}
                    </button>
                  );
                })}
              </div>

              <p className="mt-1.5 text-[11.5px] text-[#565957]">
                {SIZE_GUIDANCE[selectedSize]}
              </p>
            </div>

            {/* Commission & Groom Trial Actions */}
            <div className="mt-5 flex flex-col gap-2.5">
              <div className="flex items-stretch gap-2.5">
                <button
                  type="button"
                  onClick={handleCommission}
                  data-added={isJustAdded ? "true" : "false"}
                  className="zg-chamfer-primary flex-1"
                >
                  <span className="relative z-10 flex items-center gap-2">
                    {isJustAdded ? (
                      <>
                        <Check className="h-4 w-4 shrink-0" />
                        <span>Added ({selectedSize})</span>
                      </>
                    ) : (
                      <>
                        <span className="sm:hidden">
                          Commission · {selectedSize}
                        </span>
                        <span className="hidden sm:inline">
                          Commission This Look ·{" "}
                          {selectedSize === "Custom"
                            ? "Custom Fit"
                            : `Size ${selectedSize}`}
                        </span>
                      </>
                    )}
                  </span>
                  <svg
                    viewBox="0 0 25 20"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    aria-hidden="true"
                    className="relative z-10 h-3.5 w-4 shrink-0"
                  >
                    <path d="M1 10h21M14 2l8 8-8 8" />
                  </svg>
                </button>

                <button
                  type="button"
                  onClick={() =>
                    toggleWishlist({
                      id: active.id,
                      name: active.name,
                      subtitle: active.fabric,
                      price: active.price,
                      image: active.image,
                      size: selectedSize,
                    })
                  }
                  aria-pressed={saved}
                  aria-label={
                    saved
                      ? `Remove ${active.name} from wishlist`
                      : `Save ${active.name} to wishlist`
                  }
                  className={`flex w-[50px] shrink-0 items-center justify-center border transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a92227] ${
                    saved
                      ? "border-[#a92227] bg-[#a92227]/10 text-[#a92227]"
                      : "border-[#151919]/24 bg-[#faf9f7] text-[#151919] hover:border-[#a92227] hover:text-[#a92227]"
                  }`}
                >
                  <Heart
                    className="h-4 w-4"
                    fill={saved ? "currentColor" : "none"}
                  />
                </button>
              </div>

              <button
                type="button"
                onClick={() =>
                  openStoreModal(
                    `Groom Trial Booking — ${active.name} (${
                      selectedSize === "Custom"
                        ? "Custom Measure"
                        : `Chest ${selectedSize}`
                    })`
                  )
                }
                className="flex min-h-[44px] w-full items-center justify-between border border-[#151919]/25 bg-[#faf9f7] px-4 text-[12px] font-bold tracking-[0.04em] text-[#151919] uppercase transition hover:border-[#151919] hover:bg-[#eceae7] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a92227] sm:px-5 sm:text-[12.5px]"
              >
                <span>Book Groom Trial</span>
                <svg
                  viewBox="0 0 25 20"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  aria-hidden="true"
                  className="h-3.5 w-4 shrink-0 text-[#a92227]"
                >
                  <path d="M1 10h21M14 2l8 8-8 8" />
                </svg>
              </button>
            </div>

            {/* First-Garment Fit Assurance Footer */}
            <div className="mt-3.5 flex items-center gap-2.5 pt-0.5 text-[11.5px] text-[#565957]">
              <ShieldCheck className="h-4 w-4 shrink-0 text-[#a92227]" />
              <span>
                Backed by Zoooty&apos;s Perfect Fit Guarantee — complimentary
                trial refinements until your ceremony drape sits razor sharp.
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
