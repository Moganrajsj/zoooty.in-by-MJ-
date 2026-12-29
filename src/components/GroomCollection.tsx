"use client";

import React, { useState } from "react";
import { ArrowLeft, ArrowRight, Heart } from "lucide-react";
import { GROOM_PRODUCTS } from "@/data/zoooty";
import { useStore, formatINR } from "@/context/StoreContext";

export default function GroomCollection() {
  const { addToCart, toggleWishlist, isWishlisted } = useStore();
  const [activeIndex, setActiveIndex] = useState(Math.floor(GROOM_PRODUCTS.length / 2));

  const total = GROOM_PRODUCTS.length;
  const active = GROOM_PRODUCTS[activeIndex];

  const prev = () => setActiveIndex((i) => (i - 1 + total) % total);
  const next = () => setActiveIndex((i) => (i + 1) % total);

  const getOffset = (idx: number) => {
    let diff = idx - activeIndex;
    if (diff > total / 2) diff -= total;
    if (diff < -total / 2) diff += total;
    return diff;
  };

  const saved = isWishlisted(active.id);

  return (
    <section
      id="groom"
      className="relative w-full overflow-hidden border-t border-black/5 bg-white py-20 sm:py-24"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-10">
        {/* Heading */}
        <div className="text-center">
          <div className="mb-3 inline-flex items-center gap-3 text-[11px] font-semibold tracking-[0.22em] text-[#5c5654] uppercase">
            <span className="inline-block h-[1px] w-7 bg-[#a92227]" />
            <span>FOR THE MUHURTHAM AND EVERY VOW AFTER</span>
          </div>
          <h2 className="text-[clamp(2.3rem,4.8vw,3.8rem)] font-bold leading-[1.06] tracking-[-0.03em] text-[#161412]">
            The Groom <span className="text-[#a92227]">Collection</span>
          </h2>
        </div>

        {/* Curved Arch Carousel */}
        <div className="relative mx-auto mt-12 flex h-[395px] w-full max-w-[1380px] items-center justify-center sm:h-[430px]">
          {GROOM_PRODUCTS.map((item, idx) => {
            const offset = getOffset(idx);
            const abs = Math.abs(offset);
            if (abs > 3) return null;

            const isCenter = offset === 0;
            const translateX = offset * (abs === 1 ? 195 : abs === 2 ? 355 : 495);
            const translateY = abs * abs * 16;
            const rotate = offset * 8;
            const scale = isCenter ? 1.04 : abs === 1 ? 0.86 : abs === 2 ? 0.72 : 0.6;
            const opacity = isCenter ? 1 : abs === 1 ? 0.84 : abs === 2 ? 0.62 : 0.4;
            const zIndex = 30 - abs * 6;

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={`Select groom look: ${item.name}`}
                style={{
                  transform: `translate3d(${translateX}px, ${translateY}px, 0) rotate(${rotate}deg) scale(${scale})`,
                  opacity,
                  zIndex,
                }}
                className={`absolute h-[350px] w-[265px] overflow-hidden rounded-t-full rounded-b-[12px] bg-[#f4f2ef] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] sm:h-[395px] sm:w-[290px] focus:outline-none ${
                  isCenter
                    ? "border-[2px] border-[#a92227] shadow-[0_28px_60px_rgba(35,30,29,0.18)]"
                    : "border border-[#d6d1cb] shadow-md"
                }`}
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="h-full w-full object-cover object-top"
                />
                {item.discountBadge && (
                  <span className="absolute bottom-3.5 left-1/2 -translate-x-1/2 rounded-full bg-[#a92227]/95 px-3 py-0.5 text-[10.5px] font-bold text-white shadow-md backdrop-blur-sm">
                    {item.discountBadge}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Center Item Info & Controls */}
        <div className="mt-6 flex flex-col items-center text-center">
          <h3 className="text-[24px] font-bold tracking-[-0.02em] text-[#161412] sm:text-[28px]">
            {active.name}
          </h3>
          <p className="mt-1 text-[13.5px] text-[#5c5654]">
            {active.fabric} · {active.lapelOrCollar}
          </p>
          <div className="mt-2 flex items-center gap-2.5">
            {active.originalPrice && (
              <span className="text-[14px] text-[#5c5654]/70 line-through">
                {formatINR(active.originalPrice)}
              </span>
            )}
            <span className="text-[20px] font-bold text-[#a92227]">
              {formatINR(active.price)}
            </span>
          </div>

          <div className="mt-5 flex items-center gap-3">
            <button
              type="button"
              onClick={prev}
              aria-label="Previous groom outfit"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-[#d6d1cb] text-[#161412] transition hover:border-[#231e1d] hover:bg-[#231e1d] hover:text-white"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={() =>
                addToCart({
                  id: active.id,
                  name: active.name,
                  subtitle: `${active.fabric} · Groom Edit`,
                  price: active.price,
                  image: active.image,
                  size: "Custom",
                })
              }
              className="rounded-full bg-[#a92227] px-10 py-3 text-[13.5px] font-semibold text-white shadow-[0_12px_28px_rgba(169,34,39,0.28)] transition hover:bg-[#c4282e]"
            >
              Add to cart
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
                })
              }
              aria-label={`Save ${active.name} to wishlist`}
              className={`flex h-11 w-11 items-center justify-center rounded-full border transition ${
                saved
                  ? "border-[#a92227] bg-[#fdf2f2] text-[#a92227]"
                  : "border-[#d6d1cb] text-[#161412] hover:border-[#a92227] hover:text-[#a92227]"
              }`}
            >
              <Heart className="h-4 w-4" fill={saved ? "currentColor" : "none"} />
            </button>

            <button
              type="button"
              onClick={next}
              aria-label="Next groom outfit"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-[#d6d1cb] text-[#161412] transition hover:border-[#231e1d] hover:bg-[#231e1d] hover:text-white"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
