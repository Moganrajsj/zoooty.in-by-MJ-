"use client";

import React, { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight, Pause, Play, X, ShoppingBag } from "lucide-react";
import { ATELIER_REELS } from "@/data/zoooty";
import { useStore } from "@/context/StoreContext";
import type { ReelItem } from "@/types/store";

export default function AtelierReels() {
  const { openStoreModal } = useStore();
  const [activeIndex, setActiveIndex] = useState(2);
  const [autoPlay, setAutoPlay] = useState(true);
  const [progress, setProgress] = useState(0);
  const [lightboxReel, setLightboxReel] = useState<ReelItem | null>(null);

  const total = ATELIER_REELS.length;

  useEffect(() => {
    if (!autoPlay || lightboxReel) return;
    const tick = setInterval(() => {
      setProgress((p) => {
        if (p >= 100) {
          setActiveIndex((i) => (i + 1) % total);
          return 0;
        }
        return p + 2;
      });
    }, 100);
    return () => clearInterval(tick);
  }, [autoPlay, lightboxReel, total]);

  const selectIndex = (idx: number) => {
    setActiveIndex((idx + total) % total);
    setProgress(0);
  };

  const getOffset = (idx: number) => {
    let diff = idx - activeIndex;
    if (diff > total / 2) diff -= total;
    if (diff < -total / 2) diff += total;
    return diff;
  };

  return (
    <section
      id="reels"
      className="relative w-full overflow-hidden border-t border-black/5 bg-white py-20 sm:py-24"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-10 md:px-14">
        {/* Header */}
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="mb-3 flex items-center gap-3 text-[11px] font-semibold tracking-[0.22em] text-[#5c5654] uppercase">
              <span className="inline-block h-[1px] w-7 bg-[#a92227]" />
              <span>THE ATELIER REELS</span>
            </div>
            <h2 className="text-[clamp(2.2rem,4.6vw,3.6rem)] font-bold leading-[1.06] tracking-[-0.03em] text-[#161412]">
              Tailoring,{" "}
              <span className="text-gradient-brand">in motion.</span>
            </h2>
          </div>

          <div className="flex flex-col items-start gap-4 md:items-end">
            <p className="max-w-[330px] text-[13.5px] leading-relaxed text-[#5c5654] md:text-right">
              Five bespoke stories filmed inside Salem fitting rooms, sunlit
              verandas, and wedding evenings. Tap the centre reel to watch full
              screen.
            </p>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => selectIndex(activeIndex - 1)}
                aria-label="Previous reel"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#d6d1cb] text-[#161412] transition hover:border-[#231e1d] hover:bg-[#231e1d] hover:text-white"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => setAutoPlay((v) => !v)}
                aria-label={autoPlay ? "Pause reel carousel" : "Play reel carousel"}
                className="flex h-10 w-10 items-center justify-center rounded-full bg-[#231e1d] text-white transition hover:bg-[#a92227]"
              >
                {autoPlay ? (
                  <Pause className="h-3.5 w-3.5" />
                ) : (
                  <Play className="h-3.5 w-3.5 ml-0.5" />
                )}
              </button>
              <button
                type="button"
                onClick={() => selectIndex(activeIndex + 1)}
                aria-label="Next reel"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#d6d1cb] text-[#161412] transition hover:border-[#231e1d] hover:bg-[#231e1d] hover:text-white"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* 3D Curved Arc Stage */}
      <div
        className="relative mx-auto mt-10 flex h-[430px] w-full max-w-[1440px] items-center justify-center overflow-hidden sm:h-[470px]"
        style={{ perspective: "1300px" }}
      >
        {ATELIER_REELS.map((reel, idx) => {
          const offset = getOffset(idx);
          const abs = Math.abs(offset);
          const isCenter = offset === 0;
          const tx = offset * (abs === 1 ? 225 : 410);
          const tz = -abs * 95;
          const ry = -offset * 16;
          const scale = isCenter ? 1.05 : abs === 1 ? 0.9 : 0.76;
          const opacity = isCenter ? 1 : abs === 1 ? 0.9 : 0.55;
          const zIndex = 30 - abs * 8;

          return (
            <button
              key={reel.id}
              type="button"
              onClick={() => {
                if (isCenter) setLightboxReel(reel);
                else selectIndex(idx);
              }}
              aria-label={isCenter ? `Watch reel: ${reel.title}` : `Focus reel: ${reel.title}`}
              style={{
                transform: `translate3d(${tx}px, ${abs * 6}px, ${tz}px) rotateY(${ry}deg) scale(${scale})`,
                opacity,
                zIndex,
                transformStyle: "preserve-3d",
              }}
              className={`group absolute h-[380px] w-[225px] overflow-hidden rounded-[22px] bg-[#181514] text-left shadow-[0_26px_60px_rgba(24,21,20,0.28)] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] sm:h-[410px] sm:w-[242px] focus:outline-none ${
                isCenter ? "ring-2 ring-[#a92227]" : "ring-1 ring-white/10"
              }`}
            >
              <img
                src={reel.image}
                alt={reel.title}
                className={`h-full w-full object-cover transition-transform duration-700 ${
                  isCenter ? "group-hover:scale-105" : ""
                }`}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#181514]/90 via-black/15 to-black/38" />

              {/* Top metadata */}
              <div className="absolute inset-x-4 top-4 flex items-center justify-between text-[10px] font-bold tracking-[0.14em] text-white uppercase">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-black/50 px-2.5 py-1 backdrop-blur-sm">
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${
                      isCenter ? "bg-[#e0343a] animate-pulse" : "bg-white/75"
                    }`}
                  />
                  {reel.number}
                </span>
                <span className="text-white/90">{reel.duration}</span>
              </div>

              {/* Center Play Button */}
              {isCenter && (
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex h-14 w-14 items-center justify-center rounded-full bg-white/95 text-[#a92227] shadow-xl ring-1 ring-black/5 transition-all duration-300 group-hover:scale-110 group-hover:bg-[#a92227] group-hover:text-white">
                  <Play className="h-5 w-5 ml-0.5" fill="currentColor" />
                </div>
              )}

              {/* Bottom caption */}
              <div className="absolute inset-x-4 bottom-4">
                <p className="text-[10px] font-bold tracking-[0.16em] text-[#e0343a] uppercase">
                  {reel.fabricType}
                </p>
                <p className="mt-0.5 text-[19px] font-semibold leading-tight text-white">
                  {reel.title}
                </p>
                <p className="mt-1 text-[11px] text-white/75">{reel.location}</p>
                {isCenter && (
                  <div className="mt-3 h-[3px] w-full overflow-hidden rounded-full bg-white/25">
                    <div
                      className="h-full rounded-full bg-[#e0343a] transition-all duration-100"
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                )}
              </div>
            </button>
          );
        })}
      </div>

      {/* Fullscreen Reel Lightbox */}
      {lightboxReel && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#181514]/90 p-4 backdrop-blur-md"
          onClick={() => setLightboxReel(null)}
        >
          <button
            type="button"
            onClick={() => setLightboxReel(null)}
            aria-label="Close reel"
            className="fixed top-6 right-6 z-50 flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-white transition hover:bg-white/25"
          >
            <X className="h-5 w-5" />
          </button>

          <div
            onClick={(e) => e.stopPropagation()}
            className="relative aspect-[9/16] w-full max-w-[380px] overflow-hidden rounded-[26px] border border-[#a92227]/55 bg-[#181514] shadow-2xl"
          >
            <img
              src={lightboxReel.image}
              alt={lightboxReel.title}
              className="h-full w-full object-cover animate-kenburns"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#181514]/92 via-transparent to-black/40" />

            <div className="absolute inset-x-5 top-5 flex items-center justify-between text-[11px] font-bold tracking-[0.16em] text-white uppercase">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-black/50 px-3 py-1 backdrop-blur">
                <span className="h-1.5 w-1.5 rounded-full bg-[#e0343a]" />
                {lightboxReel.number}
              </span>
              <span>{lightboxReel.duration}</span>
            </div>

            <div className="absolute inset-x-5 bottom-6">
              <p className="text-[11px] font-bold tracking-[0.18em] text-[#e0343a] uppercase">
                {lightboxReel.fabricType} · {lightboxReel.location}
              </p>
              <h3 className="mt-1 text-[26px] font-bold text-white leading-tight">
                {lightboxReel.title}
              </h3>
              <p className="mt-2 text-[13px] leading-relaxed text-white/85">
                {lightboxReel.caption}
              </p>
              <button
                type="button"
                onClick={() => {
                  const title = lightboxReel.title;
                  setLightboxReel(null);
                  openStoreModal(`Inquiry from reel: ${title}`);
                }}
                className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#a92227] py-3 text-[13px] font-bold text-white shadow-[0_12px_28px_rgba(169,34,39,0.35)] transition hover:bg-[#c4282e]"
              >
                <ShoppingBag className="h-4 w-4" />
                <span>Book Fitting for This Look</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
