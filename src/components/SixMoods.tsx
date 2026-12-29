"use client";

import React, { useCallback, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { ARCHIVE_MOODS } from "@/data/zoooty";
import { useStore } from "@/context/StoreContext";
import type { MoodItem } from "@/types/store";

function FilmPerforationBar() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none h-[6px] w-full select-none"
      style={{
        backgroundImage:
          "repeating-linear-gradient(90deg, rgba(255,255,255,0.12) 0px, rgba(255,255,255,0.12) 6px, transparent 6px, transparent 16px)",
      }}
    />
  );
}

export default function SixMoods() {
  const { setActiveRackFilter } = useStore();
  const prefersReducedMotion = Boolean(useReducedMotion());
  const [activeIndex, setActiveIndex] = useState(0);

  const panelButtonRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const mobileScrollRef = useRef<HTMLDivElement | null>(null);

  const total = ARCHIVE_MOODS.length;

  const handleShopMood = useCallback(
    (mood: MoodItem) => {
      setActiveRackFilter(mood.filterCategory);
      const el = document.querySelector(mood.targetSection);
      if (el) {
        el.scrollIntoView({
          behavior: prefersReducedMotion ? "auto" : "smooth",
          block: "start",
        });
      }
    },
    [prefersReducedMotion, setActiveRackFilter]
  );

  const handleStripKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
    e.preventDefault();
    const delta = e.key === "ArrowRight" ? 1 : -1;
    const nextIndex = (activeIndex + delta + total) % total;
    setActiveIndex(nextIndex);
    panelButtonRefs.current[nextIndex]?.focus();
  };

  const handleMobileScroll = () => {
    const container = mobileScrollRef.current;
    if (!container) return;
    const children = Array.from(container.children) as HTMLElement[];
    if (children.length === 0) return;

    const viewportCenter = container.scrollLeft + container.clientWidth / 2;
    let closestIdx = 0;
    let closestDist = Number.POSITIVE_INFINITY;

    children.forEach((child, idx) => {
      const childCenter = child.offsetLeft + child.offsetWidth / 2;
      const dist = Math.abs(childCenter - viewportCenter);
      if (dist < closestDist) {
        closestDist = dist;
        closestIdx = idx;
      }
    });

    if (closestIdx !== activeIndex) {
      setActiveIndex(closestIdx);
    }
  };

  return (
    <section
      id="archive"
      className="relative w-full overflow-hidden bg-[#12100f] py-20 sm:py-24 px-5 sm:px-10 md:px-14 text-white"
    >
      <div className="mx-auto max-w-[1360px]">
        {/* Header Row */}
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="mb-3 flex items-center gap-3 text-[11px] font-semibold tracking-[0.22em] text-white/60 uppercase">
              <span className="inline-block h-[1px] w-7 bg-[#e0343a]" />
              <span>THE ZOOOTY ARCHIVE</span>
            </div>
            <h2 className="text-[clamp(2.1rem,4.5vw,3.5rem)] font-bold leading-[1.06] tracking-[-0.03em] text-white">
              Six Moods.{" "}
              <span className="font-wordmark italic font-semibold text-[#e8e4df]">
                Timeless Cuts
              </span>
              <span className="text-[#e0343a]">.</span>
            </h2>
          </div>

          <div className="flex items-end justify-between gap-6 md:flex-col md:items-end md:gap-2">
            <p className="text-[14px] leading-relaxed text-white/60 md:text-right">
              Six wardrobe moods, cut by hand in Salem.
            </p>
            <div
              aria-live="polite"
              className="tabular-nums text-[12.5px] font-bold tracking-[0.2em] uppercase"
            >
              <span className="text-[#e0343a]">
                {String(activeIndex + 1).padStart(2, "0")}
              </span>
              <span className="mx-1.5 text-white/35">/</span>
              <span className="text-white/60">
                {String(total).padStart(2, "0")}
              </span>
            </div>
          </div>
        </div>

        {/* Cinema Film-Strip Frame */}
        <div className="mt-10 sm:mt-12">
          <FilmPerforationBar />

          {/* Desktop Expanding Cinema Panels (lg+) */}
          <div
            onKeyDown={handleStripKeyDown}
            className="my-3 hidden lg:flex h-[min(72svh,620px)] w-full gap-[8px]"
          >
            {ARCHIVE_MOODS.map((mood, idx) => {
              const isActive = idx === activeIndex;
              const numLabel = String(idx + 1).padStart(2, "0");

              return (
                <div
                  key={mood.id}
                  onMouseEnter={() => setActiveIndex(idx)}
                  style={{
                    flexGrow: isActive ? 4.2 : 1,
                    flexShrink: 1,
                    flexBasis: "0%",
                    transition: prefersReducedMotion
                      ? "none"
                      : "flex-grow 0.7s cubic-bezier(0.22, 1, 0.36, 1)",
                  }}
                  className="group relative h-full min-w-0 overflow-hidden rounded-[18px] bg-[#181514] ring-1 ring-white/10"
                >
                  {/* Focusable / Accessible Panel Trigger Button */}
                  <button
                    ref={(el) => {
                      panelButtonRefs.current[idx] = el;
                    }}
                    type="button"
                    aria-label={`${mood.label} — ${mood.tagline}`}
                    aria-expanded={isActive}
                    onFocus={() => setActiveIndex(idx)}
                    onClick={() => {
                      if (isActive) {
                        handleShopMood(mood);
                      } else {
                        setActiveIndex(idx);
                      }
                    }}
                    className="absolute inset-0 z-10 h-full w-full focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#e0343a]"
                  />

                  {/* Panel Photograph */}
                  <img
                    src={mood.image}
                    alt={mood.label}
                    draggable={false}
                    style={{
                      objectPosition: "50% 22%",
                      transform: isActive ? "scale(1)" : "scale(1.08)",
                      filter: isActive
                        ? "none"
                        : "grayscale(0.35) brightness(0.7)",
                      transition: prefersReducedMotion
                        ? "none"
                        : "transform 0.7s cubic-bezier(0.22, 1, 0.36, 1), filter 0.7s cubic-bezier(0.22, 1, 0.36, 1)",
                    }}
                    className="pointer-events-none h-full w-full object-cover select-none"
                  />

                  {/* Subtle Collapsed Bottom Scrim for Vertical Label Legibility */}
                  <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-0 bg-gradient-to-t from-[#12100f]/80 via-[#12100f]/20 to-transparent ${
                      prefersReducedMotion
                        ? ""
                        : "transition-opacity duration-300"
                    } ${isActive ? "opacity-0" : "opacity-100"}`}
                  />

                  {/* Collapsed Vertical Label */}
                  <div
                    aria-hidden={isActive}
                    style={{
                      writingMode: "vertical-rl",
                      transform: "rotate(180deg)",
                    }}
                    className={`pointer-events-none absolute bottom-6 left-5 z-20 flex items-center gap-3 text-[12px] font-bold tracking-[0.22em] uppercase select-none ${
                      prefersReducedMotion
                        ? ""
                        : "transition-opacity duration-200"
                    } ${isActive ? "opacity-0" : "opacity-100"}`}
                  >
                    <span className="tabular-nums text-[#e0343a]">
                      {numLabel}
                    </span>
                    <span className="whitespace-nowrap text-white">
                      {mood.label}
                    </span>
                  </div>

                  {/* Active Panel Bottom Scrim */}
                  <div
                    aria-hidden="true"
                    style={{
                      background:
                        "linear-gradient(to top, rgba(18,16,15,0.85), transparent 55%)",
                    }}
                    className={`pointer-events-none absolute inset-0 ${
                      prefersReducedMotion
                        ? ""
                        : "transition-opacity duration-500"
                    } ${isActive ? "opacity-100" : "opacity-0"}`}
                  />

                  {/* Active Panel Expanded Content */}
                  <div
                    aria-hidden={!isActive}
                    style={{
                      transition: prefersReducedMotion
                        ? "none"
                        : isActive
                          ? "opacity 0.45s cubic-bezier(0.22, 1, 0.36, 1) 180ms, transform 0.45s cubic-bezier(0.22, 1, 0.36, 1) 180ms"
                          : "opacity 0.15s ease 0ms, transform 0.15s ease 0ms",
                    }}
                    className={`pointer-events-none absolute inset-x-0 bottom-0 z-20 p-7 xl:p-8 ${
                      isActive
                        ? "opacity-100 translate-y-0"
                        : "opacity-0 translate-y-3"
                    }`}
                  >
                    <div className="min-w-[280px] max-w-[440px]">
                      <span className="block tabular-nums text-[12px] font-bold tracking-[0.22em] text-[#e0343a] uppercase">
                        {numLabel}
                      </span>
                      <h3 className="mt-1.5 font-display-condensed text-[clamp(2rem,3.4vw,3.2rem)] font-bold uppercase leading-[0.9] tracking-[-0.02em] text-white">
                        {mood.label}
                      </h3>
                      <p className="mt-2 text-[14px] leading-snug text-white/75">
                        {mood.tagline}
                      </p>

                      <button
                        type="button"
                        tabIndex={isActive ? 0 : -1}
                        onClick={(e) => {
                          e.stopPropagation();
                          handleShopMood(mood);
                        }}
                        className={`mt-5 inline-flex items-center gap-3 rounded-full bg-[#a92227] py-2 pl-4 pr-2 text-[12.5px] font-semibold tracking-[0.04em] text-white shadow-[0_10px_24px_rgba(18,16,15,0.45)] transition-colors hover:bg-[#c4282e] focus:outline-none focus-visible:ring-2 focus-visible:ring-white ${
                          isActive
                            ? "pointer-events-auto"
                            : "pointer-events-none"
                        }`}
                      >
                        <span className="whitespace-nowrap">Shop the mood</span>
                        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-[#a92227]">
                          <ArrowRight className="h-3.5 w-3.5" strokeWidth={2.4} />
                        </span>
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Mobile / Tablet Horizontal Scroll-Snap Strip (< lg) */}
          <div
            ref={mobileScrollRef}
            onScroll={handleMobileScroll}
            className="no-scrollbar my-3 -mx-5 flex gap-3.5 overflow-x-auto px-5 snap-x snap-mandatory sm:-mx-10 sm:px-10 md:-mx-14 md:px-14 lg:hidden"
          >
            {ARCHIVE_MOODS.map((mood, idx) => {
              const numLabel = String(idx + 1).padStart(2, "0");
              const isCurrentMobile = idx === activeIndex;

              return (
                <div
                  key={mood.id}
                  className="relative h-[460px] w-[78vw] max-w-[340px] shrink-0 snap-center sm:snap-start overflow-hidden rounded-[18px] bg-[#181514] ring-1 ring-white/10"
                >
                  <button
                    type="button"
                    aria-label={`${mood.label} — ${mood.tagline}`}
                    aria-expanded={isCurrentMobile}
                    onClick={() => handleShopMood(mood)}
                    className="absolute inset-0 z-10 h-full w-full focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#e0343a]"
                  />

                  <img
                    src={mood.image}
                    alt={mood.label}
                    draggable={false}
                    style={{ objectPosition: "50% 22%" }}
                    className="pointer-events-none h-full w-full object-cover select-none"
                  />

                  <div
                    aria-hidden="true"
                    style={{
                      background:
                        "linear-gradient(to top, rgba(18,16,15,0.88), transparent 58%)",
                    }}
                    className="pointer-events-none absolute inset-0"
                  />

                  <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 p-6">
                    <span className="block tabular-nums text-[12px] font-bold tracking-[0.22em] text-[#e0343a] uppercase">
                      {numLabel}
                    </span>
                    <h3 className="mt-1.5 font-display-condensed text-[2.15rem] font-bold uppercase leading-[0.9] tracking-[-0.02em] text-white">
                      {mood.label}
                    </h3>
                    <p className="mt-1.5 text-[14px] leading-snug text-white/75">
                      {mood.tagline}
                    </p>

                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleShopMood(mood);
                      }}
                      className="pointer-events-auto mt-4 inline-flex items-center gap-3 rounded-full bg-[#a92227] py-2 pl-4 pr-2 text-[12.5px] font-semibold tracking-[0.04em] text-white shadow-[0_10px_24px_rgba(18,16,15,0.45)] transition-colors hover:bg-[#c4282e] focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
                    >
                      <span className="whitespace-nowrap">Shop the mood</span>
                      <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-[#a92227]">
                        <ArrowRight className="h-3.5 w-3.5" strokeWidth={2.4} />
                      </span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          <FilmPerforationBar />
        </div>
      </div>
    </section>
  );
}
