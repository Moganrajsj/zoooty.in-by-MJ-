"use client";

import React, { useState } from "react";
import { Heart, Plus } from "lucide-react";
import { CUT_CARDS } from "@/data/zoooty";
import { useStore, formatINR } from "@/context/StoreContext";
import type { CutCard } from "@/types/store";

function TiltCard({
  card,
  index,
  total,
}: {
  card: CutCard;
  index: number;
  total: number;
}) {
  const { addToCart, toggleWishlist, isWishlisted } = useStore();
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, pressed: false });

  const center = (total - 1) / 2;
  const dist = index - center;
  const baseRotate = dist * 4.5;
  const baseY = Math.abs(dist) * Math.abs(dist) * 11;

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -py * 14, ry: px * 16, pressed: false });
  };

  const saved = isWishlisted(card.id);

  return (
    <div
      className="relative shrink-0 w-[184px] sm:w-[190px] xl:w-[196px] select-none transition-transform duration-300 ease-out hover:z-30"
      style={{
        transform: `translateY(${baseY}px) rotate(${baseRotate}deg)`,
        marginLeft: index === 0 ? 0 : -12,
      }}
    >
      <div
        onMouseMove={handleMove}
        onMouseLeave={() => setTilt({ rx: 0, ry: 0, pressed: false })}
        onMouseDown={() => setTilt((t) => ({ ...t, pressed: true }))}
        onMouseUp={() => setTilt((t) => ({ ...t, pressed: false }))}
        style={{
          backgroundColor: card.bgColor,
          transform: `perspective(900px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) scale(${tilt.pressed ? 0.96 : 1})`,
        }}
        className="group relative h-[355px] sm:h-[372px] w-full overflow-hidden rounded-[22px] border border-white/25 shadow-[0_22px_50px_rgba(20,14,12,0.22)] transition-transform duration-200 ease-out"
      >
        {/* Subtle inset hairline frame */}
        <div className="pointer-events-none absolute inset-[8px] rounded-[16px] border border-white/20 z-10" />

        {/* Huge Condensed Title Behind Model (pushed clearly below top-right heart button) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-2 top-11 z-0 text-center px-1"
        >
          {card.titleLines.map((line) => (
            <p
              key={line}
              style={{ color: card.textColor }}
              className="font-display-condensed text-[clamp(1.9rem,2.35vw,2.25rem)] font-bold leading-[0.88] tracking-[-0.02em] uppercase"
            >
              {line}
            </p>
          ))}
        </div>

        {/* Model Image overlapping behind title cleanly */}
        <div className="absolute inset-x-0 bottom-0 top-[18%] z-10 flex items-end justify-center px-2.5 pointer-events-none">
          <img
            src={card.image}
            alt={card.titleLines.join(" ")}
            draggable={false}
            className="h-full w-full object-contain object-bottom drop-shadow-[0_14px_22px_rgba(0,0,0,0.28)] transition-transform duration-500 group-hover:scale-[1.03]"
            style={{
              filter: "drop-shadow(0 16px 24px rgba(0,0,0,0.28))",
              mixBlendMode: "normal",
            }}
          />
        </div>

        {/* Subtle bottom scrim for price readability */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-28 bg-gradient-to-t from-black/55 via-black/15 to-transparent" />

        {/* Wishlist Heart */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            toggleWishlist({
              id: card.id,
              name: card.titleLines.join(" "),
              subtitle: card.fabric,
              price: card.price,
              image: card.image,
            });
          }}
          aria-label={`Save ${card.titleLines.join(" ")} to wishlist`}
          className={`absolute top-3.5 right-3.5 z-20 flex h-8 w-8 items-center justify-center rounded-full bg-white/95 shadow-md transition hover:scale-105 ${
            saved ? "text-[#5e1320]" : "text-[#161412]"
          }`}
        >
          <Heart className="h-4 w-4" fill={saved ? "currentColor" : "none"} />
        </button>

        {/* Bottom Price + Black Plus Bag Button */}
        <div className="absolute inset-x-4 bottom-4 z-20 flex items-end justify-between">
          <div>
            <p className="text-[10.5px] font-medium tracking-[0.12em] text-white/80 uppercase">
              {card.subtitle}
            </p>
            <p className="text-[16px] font-bold text-white drop-shadow">
              {formatINR(card.price)}
            </p>
          </div>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              addToCart({
                id: card.productId,
                name: card.titleLines.join(" "),
                subtitle: card.fabric,
                price: card.price,
                image: card.image,
                size: "Custom",
              });
            }}
            aria-label={`Add ${card.titleLines.join(" ")} to bag`}
            className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-white/85 bg-[#12100f] text-white shadow-lg transition hover:scale-105 hover:bg-[#5e1320]"
          >
            <Plus className="h-5 w-5" strokeWidth={2.2} />
          </button>
        </div>
      </div>
    </div>
  );
}

export default function PickACut() {
  return (
    <section
      id="pick-a-cut"
      className="relative w-full overflow-hidden border-t border-black/5 bg-white py-20 sm:py-24"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-10 md:px-14">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <h2 className="text-[clamp(2.3rem,4.6vw,3.6rem)] font-bold leading-[1.04] tracking-[-0.03em] text-[#161412]">
            Pick a <span className="text-[#5e1320]">Cut</span>
          </h2>
          <p className="max-w-[310px] text-[14px] leading-relaxed text-[#5e5751] md:text-right">
            Tilt a card, press it, feel the weave. Hit{" "}
            <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#161412] text-[12px] font-bold text-white align-middle mx-0.5">
              +
            </span>{" "}
            to drop a tailored piece into your bag.
          </p>
        </div>
      </div>

      {/* Fanned Horizontal Arc Stage */}
      <div className="no-scrollbar mt-10 flex w-full items-start justify-start overflow-x-auto px-6 pb-32 pt-8 lg:justify-center">
        <div className="flex items-start px-6">
          {CUT_CARDS.map((card, i) => (
            <TiltCard key={card.id} card={card} index={i} total={CUT_CARDS.length} />
          ))}
        </div>
      </div>
    </section>
  );
}
