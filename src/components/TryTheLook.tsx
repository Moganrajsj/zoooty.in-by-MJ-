"use client";

import React, { useState, useRef } from "react";
import { ArrowLeft, ArrowRight, Heart, Plus, ShoppingCart } from "lucide-react";
import { STYLED_LOOKS } from "@/data/zoooty";
import { useStore, formatINR } from "@/context/StoreContext";

export default function TryTheLook() {
  const { addToCart, addBundleToCart, toggleWishlist, isWishlisted } = useStore();
  const [activeIndex, setActiveIndex] = useState(0);
  const dragStartX = useRef<number | null>(null);

  const total = STYLED_LOOKS.length;
  const activeLook = STYLED_LOOKS[activeIndex];

  const prev = () => setActiveIndex((i) => (i - 1 + total) % total);
  const next = () => setActiveIndex((i) => (i + 1) % total);

  const handlePointerDown = (e: React.PointerEvent) => {
    dragStartX.current = e.clientX;
  };
  const handlePointerUp = (e: React.PointerEvent) => {
    if (dragStartX.current === null) return;
    const dx = e.clientX - dragStartX.current;
    if (dx > 50) prev();
    else if (dx < -50) next();
    dragStartX.current = null;
  };

  const bundleRawTotal = activeLook.pieces.reduce((s, p) => s + p.price, 0);
  const bundleDiscounted = Math.round(bundleRawTotal * 0.9);
  const lookWishId = `look-${activeLook.id}`;

  const getOffset = (idx: number) => {
    let diff = idx - activeIndex;
    if (diff > total / 2) diff -= total;
    if (diff < -total / 2) diff += total;
    return diff;
  };

  return (
    <section
      id="try-the-look"
      className="relative w-full border-t border-[#d6d1cb]/60 bg-white py-20 lg:py-0 overflow-hidden"
    >
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 lg:min-h-[760px] lg:grid-cols-[1fr_410px]">
        {/* Left Carousel Stage */}
        <div className="relative flex flex-col justify-between overflow-hidden px-5 sm:px-10 md:px-14 lg:py-12">
          <div className="relative z-20 max-w-md">
            <div className="mb-2.5 flex items-center gap-3 text-[11px] font-semibold tracking-[0.22em] text-[#5c5654] uppercase">
              <span className="inline-block h-[1px] w-7 bg-[#a92227]" />
              <span>STYLED HEAD TO TOE</span>
            </div>
            <h2 className="text-[clamp(2.4rem,4.8vw,3.8rem)] font-bold leading-[1.02] tracking-[-0.03em] text-[#161412]">
              Try the <span className="text-[#a92227]">Look.</span>
            </h2>
            <p className="mt-2.5 text-[14.5px] text-[#5c5654]">
              {total} bespoke ensembles, styled head to toe. Tap a look to inspect
              every piece.
            </p>
          </div>

          {/* Interactive Model Stage */}
          <div
            onPointerDown={handlePointerDown}
            onPointerUp={handlePointerUp}
            className="relative my-6 flex h-[470px] w-full items-center justify-center select-none touch-pan-y sm:h-[520px] lg:my-0 lg:h-[540px]"
          >
            {STYLED_LOOKS.map((look, idx) => {
              const offset = getOffset(idx);
              const abs = Math.abs(offset);
              if (abs > 3) return null;

              const isCenter = offset === 0;
              const translateX = offset * (abs === 1 ? 215 : abs === 2 ? 360 : 470);
              const scale = isCenter ? 1.04 : abs === 1 ? 0.8 : abs === 2 ? 0.64 : 0.5;
              const opacity = isCenter ? 1 : abs === 1 ? 0.82 : abs === 2 ? 0.42 : 0.18;
              const blur = isCenter ? 0 : abs === 1 ? 0.8 : abs === 2 ? 2.8 : 4.5;
              const zIndex = 30 - abs * 6;

              return (
                <button
                  key={look.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`View look ${idx + 1}: ${look.shortName}`}
                  style={{
                    transform: `translate3d(${translateX}px, ${isCenter ? 0 : abs * 14}px, 0) scale(${scale})`,
                    opacity,
                    filter: blur > 0 ? `blur(${blur}px)` : "none",
                    zIndex,
                  }}
                  className="absolute bottom-0 flex h-[96%] w-[260px] items-end justify-center transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] focus:outline-none sm:w-[300px]"
                >
                  <img
                    src={look.image}
                    alt={look.title}
                    draggable={false}
                    className="h-full w-full object-contain object-bottom pointer-events-none drop-shadow-[0_18px_28px_rgba(35,30,29,0.14)]"
                  />
                </button>
              );
            })}
          </div>

          {/* Bottom Controls */}
          <div className="relative z-20 flex flex-wrap items-center justify-between gap-4 border-t border-[#d6d1cb]/70 pt-4">
            <div className="flex items-center gap-4">
              <button
                type="button"
                onClick={prev}
                aria-label="Previous look"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#d6d1cb] text-[#231e1d] transition hover:border-[#a92227] hover:bg-[#a92227] hover:text-white"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
              <div>
                <div className="mb-1 flex items-center gap-1.5">
                  {STYLED_LOOKS.map((l, i) => (
                    <button
                      key={l.id}
                      type="button"
                      onClick={() => setActiveIndex(i)}
                      aria-label={`Jump to ${l.shortName}`}
                      className={`h-[2px] rounded-full transition-all duration-300 ${
                        i === activeIndex
                          ? "w-8 bg-[#a92227]"
                          : "w-3 bg-[#d6d1cb] hover:bg-[#5c5654]"
                      }`}
                    />
                  ))}
                </div>
                <p className="text-[12px] font-medium text-[#5c5654]">
                  {activeIndex + 1} of {total} ·{" "}
                  <span className="font-semibold text-[#161412]">
                    {activeLook.shortName}
                  </span>
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <span className="hidden text-[12px] text-[#5c5654] sm:inline-flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-[#a92227]" />
                Scroll or drag
              </span>
              <button
                type="button"
                onClick={next}
                aria-label="Next look"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#d6d1cb] text-[#231e1d] transition hover:border-[#a92227] hover:bg-[#a92227] hover:text-white"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Right "In this look" Panel */}
        <aside className="flex flex-col justify-between border-t border-[#d6d1cb]/70 bg-[#ffffff] lg:border-t-0 lg:border-l">
          <div className="flex items-center justify-between border-b border-[#d6d1cb]/70 px-6 py-4">
            <h3 className="text-[15px] font-semibold text-[#161412]">In this look</h3>
            <span className="text-[11px] font-semibold tracking-[0.14em] text-[#a92227] uppercase">
              {activeLook.occasion}
            </span>
          </div>

          <div className="flex-1 divide-y divide-[#d6d1cb]/60 overflow-y-auto px-6 py-2 max-h-[520px]">
            {activeLook.pieces.map((piece, idx) => {
              const saved = isWishlisted(piece.id);
              return (
                <div
                  key={piece.id}
                  className="flex items-center gap-3.5 py-3.5 group"
                >
                  <div className="relative flex h-16 w-14 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-[#d6d1cb]/70 bg-[#f4f2ef] p-1">
                    <span className="absolute top-0.5 left-1 text-[9px] font-semibold text-[#5c5654]">
                      {idx + 1}
                    </span>
                    <img
                      src={piece.image}
                      alt={piece.name}
                      className="h-full w-full object-contain"
                    />
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="text-[10px] font-semibold tracking-[0.14em] text-[#5c5654] uppercase">
                      ZOOOTY · {piece.role}
                    </p>
                    <p className="text-[13.5px] font-semibold leading-snug text-[#161412]">
                      {piece.name}
                    </p>
                    <p className="mt-0.5 text-[12.5px] font-medium text-[#5c5654]">
                      {formatINR(piece.price)}
                    </p>
                  </div>

                  <div className="flex items-center gap-1 shrink-0">
                    <button
                      type="button"
                      onClick={() =>
                        toggleWishlist({
                          id: piece.id,
                          name: piece.name,
                          subtitle: piece.role,
                          price: piece.price,
                          image: piece.image,
                        })
                      }
                      aria-label={`Save ${piece.name} to wishlist`}
                      className={`flex h-8 w-8 items-center justify-center rounded-full transition ${
                        saved
                          ? "text-[#a92227] bg-[#fdf2f2]"
                          : "text-[#5c5654] hover:bg-[#f4f2ef] hover:text-[#231e1d]"
                      }`}
                    >
                      <Heart
                        className="h-4 w-4"
                        fill={saved ? "currentColor" : "none"}
                      />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        addToCart({
                          id: piece.id,
                          name: piece.name,
                          subtitle: `Zoooty · ${piece.role}`,
                          price: piece.price,
                          image: piece.image,
                          size: "Custom",
                        })
                      }
                      aria-label={`Add ${piece.name} to bag`}
                      className="flex h-8 w-8 items-center justify-center rounded-full text-[#231e1d] transition hover:bg-[#a92227] hover:text-white"
                    >
                      <Plus className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Bundle Footer */}
          <div className="border-t border-[#d6d1cb]/70 bg-[#f4f2ef] px-6 py-5">
            <div className="mb-3 flex items-end justify-between">
              <div>
                <p className="text-[13px] font-semibold text-[#161412]">
                  Complete the look
                </p>
                <p className="mt-0.5 flex items-center gap-1.5 text-[11.5px] text-[#5c5654]">
                  <span>Bundle all {activeLook.pieces.length} pieces</span>
                  <span className="inline-flex items-center rounded-full bg-[#fdf2f2] px-2 py-0.5 text-[10px] font-semibold tracking-wide text-[#a92227] ring-1 ring-[#a92227]/20 uppercase">
                    Save 10%
                  </span>
                </p>
              </div>
              <div className="text-right">
                <span className="mr-2 text-[12px] text-[#5c5654] line-through">
                  {formatINR(bundleRawTotal)}
                </span>
                <span className="text-[20px] font-bold tracking-tight text-[#161412]">
                  {formatINR(bundleDiscounted)}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() =>
                  addBundleToCart(
                    activeLook.shortName,
                    activeLook.pieces.map((p) => ({
                      id: p.id,
                      name: p.name,
                      subtitle: p.role,
                      price: p.price,
                      image: p.image,
                      size: "Custom",
                    })),
                    0.1
                  )
                }
                className="flex flex-1 items-center justify-center gap-3 rounded-full bg-[#a92227] py-3 pl-5 pr-2 text-[13.5px] font-semibold text-white shadow-md transition hover:bg-[#c4282e]"
              >
                <span className="flex-1 text-center">Add full look to bag</span>
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#a92227]">
                  <ShoppingCart className="h-4 w-4" />
                </span>
              </button>

              <button
                type="button"
                onClick={() =>
                  toggleWishlist({
                    id: lookWishId,
                    name: `${activeLook.shortName} Look`,
                    subtitle: activeLook.occasion,
                    price: bundleDiscounted,
                    image: activeLook.image,
                  })
                }
                aria-label="Save entire look to wishlist"
                className={`flex h-11 w-11 items-center justify-center rounded-full border transition ${
                  isWishlisted(lookWishId)
                    ? "border-[#a92227] bg-[#fdf2f2] text-[#a92227]"
                    : "border-[#d6d1cb] bg-white text-[#231e1d] hover:border-[#a92227] hover:text-[#a92227]"
                }`}
              >
                <Heart
                  className="h-4 w-4"
                  fill={isWishlisted(lookWishId) ? "currentColor" : "none"}
                />
              </button>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}
