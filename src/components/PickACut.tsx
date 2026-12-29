"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  animate,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
} from "framer-motion";
import { ChevronLeft, ChevronRight, Heart, Plus } from "lucide-react";
import { CUT_CARDS } from "@/data/zoooty";
import { useStore, formatINR } from "@/context/StoreContext";
import type { CutCard } from "@/types/store";

const CARD_COUNT = CUT_CARDS.length; // 7
const RING_SLOTS = CARD_COUNT * 2; // 14-slot virtual ring for seamless 360° wrap
const TICKS_PER_CARD = 10;

interface WheelMetrics {
  radius: number;
  stepDeg: number;
  cardWidth: number;
  cardHeight: number;
  chordSpacing: number;
}

function getWheelMetrics(viewportWidth: number): WheelMetrics {
  if (viewportWidth < 640) {
    const radius = 1220;
    const stepDeg = 12.2;
    const chordSpacing = 2 * radius * Math.sin(((stepDeg / 2) * Math.PI) / 180);
    return {
      radius,
      stepDeg,
      cardWidth: 228,
      cardHeight: 370,
      chordSpacing,
    };
  }
  if (viewportWidth < 1024) {
    const radius = 1520;
    const stepDeg = 10.4;
    const chordSpacing = 2 * radius * Math.sin(((stepDeg / 2) * Math.PI) / 180);
    return {
      radius,
      stepDeg,
      cardWidth: 248,
      cardHeight: 405,
      chordSpacing,
    };
  }
  if (viewportWidth < 1280) {
    const radius = 1780;
    const stepDeg = 9.4;
    const chordSpacing = 2 * radius * Math.sin(((stepDeg / 2) * Math.PI) / 180);
    return {
      radius,
      stepDeg,
      cardWidth: 266,
      cardHeight: 436,
      chordSpacing,
    };
  }
  const radius = 1860;
  const stepDeg = 9.3;
  const chordSpacing = 2 * radius * Math.sin(((stepDeg / 2) * Math.PI) / 180);
  return {
    radius,
    stepDeg,
    cardWidth: 276,
    cardHeight: 456,
    chordSpacing,
  };
}

function mod(n: number, m: number): number {
  return ((n % m) + m) % m;
}

function TiltCardFace({
  card,
  isCenterCrown,
  reducedMotion,
}: {
  card: CutCard;
  isCenterCrown: boolean;
  reducedMotion: boolean;
}) {
  const { addToCart, toggleWishlist, isWishlisted } = useStore();
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, pressed: false });

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt((prev) => ({ rx: -py * 12, ry: px * 14, pressed: prev.pressed }));
  };

  const saved = isWishlisted(card.id);
  const isLightCard =
    card.textColor.toLowerCase() === "#231e1d" ||
    card.textColor.toLowerCase() === "#161412";

  return (
    <div
      onMouseMove={handleMove}
      onMouseLeave={() => setTilt({ rx: 0, ry: 0, pressed: false })}
      onMouseDown={(e) => {
        if ((e.target as HTMLElement).closest("button")) return;
        setTilt((t) => ({ ...t, pressed: true }));
      }}
      onMouseUp={() => setTilt((t) => ({ ...t, pressed: false }))}
      style={{
        backgroundColor: card.bgColor,
        transform: reducedMotion
          ? `scale(${tilt.pressed ? 0.975 : 1})`
          : `perspective(1000px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) scale(${tilt.pressed ? 0.965 : 1})`,
      }}
      className={`group relative h-[370px] w-[228px] sm:h-[405px] sm:w-[248px] lg:h-[436px] lg:w-[266px] xl:h-[456px] xl:w-[276px] overflow-hidden rounded-[22px] border-[3.5px] transition-[transform,box-shadow] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        isCenterCrown
          ? "shadow-[0_28px_60px_rgba(35,30,29,0.24)]"
          : "shadow-[0_20px_44px_rgba(35,30,29,0.16)]"
      } ${
        isLightCard
          ? "border-[#231e1d]/10 ring-1 ring-[#231e1d]/10"
          : "border-white/15 ring-1 ring-black/10"
      }`}
    >
      {/* Bold Edge-to-Edge Condensed Poster Title Behind Model */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-3 top-4.5 sm:top-5.5 z-0 text-center"
      >
        {card.titleLines.map((line) => (
          <p
            key={line}
            style={{ color: card.textColor }}
            className="font-display-condensed whitespace-nowrap text-[clamp(2.35rem,3vw,3.15rem)] font-bold leading-[0.88] tracking-[-0.02em] uppercase"
          >
            {line}
          </p>
        ))}
      </div>

      {/* Realistic Soft Elliptical Contact Shadow Grounding the Shoes */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute bottom-[9%] left-1/2 -translate-x-1/2 z-[5] h-4 w-[52%] rounded-full blur-[6px] ${
          isLightCard ? "bg-black/25" : "bg-black/35"
        }`}
      />

      {/* Full-Length Cutout Model */}
      <div className="pointer-events-none absolute inset-x-3 top-[13%] bottom-[9%] z-10 flex items-end justify-center">
        <img
          src={card.image}
          alt={card.titleLines.join(" ")}
          draggable={false}
          className="h-full w-full object-contain object-bottom transition-transform duration-500 ease-out group-hover:scale-[1.025]"
          style={{
            filter: isLightCard
              ? "drop-shadow(0 14px 20px rgba(35,30,29,0.20))"
              : "drop-shadow(0 16px 24px rgba(0,0,0,0.30))",
          }}
        />
      </div>

      {/* Top-Right Wishlist Heart */}
      <button
        type="button"
        onPointerDown={(e) => e.stopPropagation()}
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
        className={`absolute top-3.5 right-3.5 z-20 flex h-9 w-9 items-center justify-center rounded-full bg-white shadow-[0_4px_14px_rgba(0,0,0,0.14)] transition duration-200 hover:scale-105 active:scale-95 ${
          saved ? "text-[#a92227]" : "text-[#231e1d] hover:text-[#a92227]"
        }`}
      >
        <Heart className="h-4 w-4" fill={saved ? "currentColor" : "none"} />
      </button>

      {/* Bottom-Left Adaptive Subtitle & Price */}
      <div className="pointer-events-none absolute bottom-4 left-[18px] z-20">
        <p
          style={{ color: card.textColor }}
          className="text-[10px] font-semibold tracking-[0.13em] uppercase opacity-75"
        >
          {card.subtitle}
        </p>
        <p
          style={{ color: card.textColor }}
          className="mt-0.5 text-[15px] sm:text-[16.5px] font-bold leading-none tracking-[-0.01em]"
        >
          {formatINR(card.price)}
        </p>
      </div>

      {/* Bottom-Right Iconic Round Charcoal-to-Crimson Plus Button */}
      <button
        type="button"
        onPointerDown={(e) => e.stopPropagation()}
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
        className="absolute bottom-3.5 right-3.5 z-20 flex h-11 w-11 sm:h-12 sm:w-12 items-center justify-center rounded-full border-[2.5px] border-white bg-[#181514] text-white shadow-[0_8px_20px_rgba(0,0,0,0.26)] transition duration-200 hover:scale-105 hover:bg-[#a92227] active:scale-95"
      >
        <Plus className="h-5 w-5" strokeWidth={2.25} />
      </button>
    </div>
  );
}

function WatchBezelArc({
  dialPos,
  metrics,
}: {
  dialPos: number;
  metrics: WheelMetrics;
}) {
  // Share the exact circular axle with the orbiting cards
  const rBezel = metrics.radius + metrics.cardHeight / 2 + 16;
  const svgW = 1360;
  const svgH = 280;
  const cx = svgW / 2;
  const topCrownY = 14;
  const cy = topCrownY + rBezel;

  const tickPos = dialPos * TICKS_PER_CARD;
  const startTick = Math.floor(tickPos) - 36;
  const endTick = Math.ceil(tickPos) + 36;
  const subStepDeg = metrics.stepDeg / TICKS_PER_CARD;

  const arcSpanRad = (33 * Math.PI) / 180;
  const arcLeftX = cx - rBezel * Math.sin(arcSpanRad);
  const arcLeftY = cy - rBezel * Math.cos(arcSpanRad);
  const arcRightX = cx + rBezel * Math.sin(arcSpanRad);
  const arcRightY = cy - rBezel * Math.cos(arcSpanRad);

  const ticks: React.ReactNode[] = [];
  for (let t = startTick; t <= endTick; t++) {
    const relTick = t - tickPos;
    const angleDeg = relTick * subStepDeg;
    if (Math.abs(angleDeg) > 33) continue;

    const rad = (angleDeg * Math.PI) / 180;
    const isMajor = mod(t, TICKS_PER_CARD) === 0;
    const isMid = !isMajor && mod(t, 5) === 0;

    const tickLen = isMajor ? 12 : isMid ? 8 : 5;
    const rOut = rBezel;
    const rIn = rBezel - tickLen;

    const sinA = Math.sin(rad);
    const cosA = Math.cos(rad);

    const x1 = cx + rOut * sinA;
    const y1 = cy - rOut * cosA;
    const x2 = cx + rIn * sinA;
    const y2 = cy - rIn * cosA;

    const stroke = isMajor ? "#a92227" : isMid ? "#231e1d" : "#d6d1cb";
    const strokeOpacity = isMajor ? 1 : isMid ? 0.45 : 0.9;
    const strokeWidth = isMajor ? 2 : isMid ? 1.25 : 1;
    const absAngle = Math.abs(angleDeg);
    const labelOpacity =
      absAngle <= 2.4 ? 0 : Math.min(1, (absAngle - 2.4) / 1.8) * 0.55;

    ticks.push(
      <g key={t}>
        <line
          x1={x1}
          y1={y1}
          x2={x2}
          y2={y2}
          stroke={stroke}
          strokeOpacity={strokeOpacity}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
        />
        {isMajor && labelOpacity > 0 && (
          <text
            x={cx + (rOut + 7) * sinA}
            y={cy - (rOut + 7) * cosA}
            textAnchor="middle"
            dominantBaseline="auto"
            fill="#231e1d"
            fillOpacity={labelOpacity}
            fontSize="8.5"
            fontWeight="700"
            letterSpacing="0.12em"
            transform={`rotate(${angleDeg} ${cx + (rOut + 7) * sinA} ${cy - (rOut + 7) * cosA})`}
          >
            {String(mod(Math.round(t / TICKS_PER_CARD), CARD_COUNT) + 1).padStart(
              2,
              "0"
            )}
          </text>
        )}
      </g>
    );
  }

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none relative w-full h-[32px] sm:h-[34px] flex justify-center overflow-visible select-none"
      style={{
        WebkitMaskImage:
          "linear-gradient(90deg, transparent 2%, black 18%, black 82%, transparent 98%)",
        maskImage:
          "linear-gradient(90deg, transparent 2%, black 18%, black 82%, transparent 98%)",
      }}
    >
      <svg
        width={svgW}
        height={svgH}
        viewBox={`0 0 ${svgW} ${svgH}`}
        fill="none"
        className="absolute top-0 left-1/2 -translate-x-1/2 overflow-visible"
      >
        {/* Subtle curved bezel rim track */}
        <path
          d={`M ${arcLeftX} ${arcLeftY} A ${rBezel} ${rBezel} 0 0 1 ${arcRightX} ${arcRightY}`}
          stroke="#d6d1cb"
          strokeOpacity="0.65"
          strokeWidth="1"
        />

        {/* Rotating radial minute & hour ticks */}
        {ticks}
      </svg>

      {/* Stationary 12 O'Clock Crimson Index Pointer cleanly above the bezel rim */}
      <div className="relative z-20 flex flex-col items-center pt-[1px]">
        <svg width="11" height="9" viewBox="0 0 11 9" fill="none">
          <path d="M5.5 8.5L0.75 0.75H10.25L5.5 8.5Z" fill="#a92227" />
        </svg>
      </div>
    </div>
  );
}

export default function PickACut() {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const sectionRef = useRef<HTMLElement | null>(null);

  const [metrics, setMetrics] = useState<WheelMetrics>(() =>
    getWheelMetrics(1280)
  );

  useEffect(() => {
    const updateMetrics = () => {
      setMetrics(getWheelMetrics(window.innerWidth));
    };
    updateMetrics();
    window.addEventListener("resize", updateMetrics);
    return () => window.removeEventListener("resize", updateMetrics);
  }, []);

  // 1. Vertical page scroll progress across the 250vh sticky runway (0 -> 6 card steps)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  const smoothScrollProgress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    mass: 0.45,
  });

  // 2. Interactive manual crown offset (drag, horizontal wheel, side-card click, ‹ / › buttons)
  const manualOffset = useMotionValue(0);
  const manualAnimRef = useRef<ReturnType<typeof animate> | null>(null);
  const wheelSnapTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const didDragRef = useRef(false);

  const getCurrentScrollCards = useCallback(() => {
    const progress = prefersReducedMotion
      ? scrollYProgress.get()
      : smoothScrollProgress.get();
    return progress * (CARD_COUNT - 1);
  }, [prefersReducedMotion, scrollYProgress, smoothScrollProgress]);

  const [dialPos, setDialPos] = useState(0);

  const syncDialPos = useCallback(() => {
    const next = getCurrentScrollCards() + manualOffset.get();
    setDialPos((prev) => (Math.abs(next - prev) < 0.0002 ? prev : next));
  }, [getCurrentScrollCards, manualOffset]);

  useEffect(() => {
    smoothScrollProgress.jump(scrollYProgress.get());
    syncDialPos();
    const rafId = requestAnimationFrame(() => {
      smoothScrollProgress.jump(scrollYProgress.get());
      syncDialPos();
    });
    return () => cancelAnimationFrame(rafId);
  }, [scrollYProgress, smoothScrollProgress, syncDialPos]);

  useMotionValueEvent(smoothScrollProgress, "change", () => {
    if (!prefersReducedMotion) syncDialPos();
  });

  useMotionValueEvent(scrollYProgress, "change", () => {
    if (prefersReducedMotion) syncDialPos();
  });

  useMotionValueEvent(manualOffset, "change", () => {
    syncDialPos();
  });

  const stopManualAnim = useCallback(() => {
    if (manualAnimRef.current) {
      manualAnimRef.current.stop();
      manualAnimRef.current = null;
    }
  }, []);

  const animateToTotalDetent = useCallback(
    (targetTotalCards: number) => {
      stopManualAnim();
      const targetManual = targetTotalCards - getCurrentScrollCards();
      if (prefersReducedMotion) {
        manualOffset.set(targetManual);
        return;
      }
      manualAnimRef.current = animate(manualOffset, targetManual, {
        type: "spring",
        stiffness: 210,
        damping: 26,
        mass: 0.6,
      });
    },
    [getCurrentScrollCards, manualOffset, prefersReducedMotion, stopManualAnim]
  );

  const stepCrown = useCallback(
    (delta: number) => {
      const currentTotal = getCurrentScrollCards() + manualOffset.get();
      const snappedBase = Math.round(currentTotal);
      animateToTotalDetent(snappedBase + delta);
    },
    [animateToTotalDetent, getCurrentScrollCards, manualOffset]
  );

  // Pointer drag state on the rotary wheel stage
  const dragRef = useRef<{
    active: boolean;
    pointerId: number;
    startX: number;
    startY: number;
    lastX: number;
    lastTime: number;
    velocityX: number;
    startManual: number;
    axis: "x" | "y" | null;
  }>({
    active: false,
    pointerId: -1,
    startX: 0,
    startY: 0,
    lastX: 0,
    lastTime: 0,
    velocityX: 0,
    startManual: 0,
    axis: null,
  });

  const handleStagePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    if ((e.target as HTMLElement).closest("button")) return;

    didDragRef.current = false;
    dragRef.current = {
      active: true,
      pointerId: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
      lastX: e.clientX,
      lastTime: performance.now(),
      velocityX: 0,
      startManual: manualOffset.get(),
      axis: null,
    };
  };

  const handleStagePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const state = dragRef.current;
    if (!state.active || e.pointerId !== state.pointerId) return;

    const dx = e.clientX - state.startX;
    const dy = e.clientY - state.startY;

    if (state.axis === null) {
      if (Math.abs(dx) < 6 && Math.abs(dy) < 6) return;
      if (Math.abs(dx) >= Math.abs(dy)) {
        state.axis = "x";
        didDragRef.current = true;
        stopManualAnim();
        try {
          e.currentTarget.setPointerCapture(e.pointerId);
        } catch {
          // Ignore pointer capture error if already lost
        }
      } else {
        state.axis = "y";
        state.active = false;
        return;
      }
    }

    if (state.axis === "x") {
      const now = performance.now();
      const dt = Math.max(1, now - state.lastTime);
      const instantVx = ((e.clientX - state.lastX) / dt) * 1000;
      state.velocityX = state.velocityX * 0.6 + instantVx * 0.4;
      state.lastX = e.clientX;
      state.lastTime = now;

      manualOffset.set(state.startManual - dx / metrics.chordSpacing);
    }
  };

  const handleStagePointerEnd = (e: React.PointerEvent<HTMLDivElement>) => {
    const state = dragRef.current;
    if (!state.active || e.pointerId !== state.pointerId) return;
    state.active = false;

    if (state.axis === "x") {
      try {
        if (e.currentTarget.hasPointerCapture(e.pointerId)) {
          e.currentTarget.releasePointerCapture(e.pointerId);
        }
      } catch {
        // Ignore
      }

      const currentTotal = getCurrentScrollCards() + manualOffset.get();
      const momentumCards = -(state.velocityX * 0.14) / metrics.chordSpacing;
      const clampedMomentum = Math.max(-2.2, Math.min(2.2, momentumCards));
      const targetDetent = Math.round(currentTotal + clampedMomentum);
      animateToTotalDetent(targetDetent);

      setTimeout(() => {
        didDragRef.current = false;
      }, 40);
    }
  };

  // Horizontal trackpad two-finger swipe (leaves vertical wheel completely untouched)
  const handleStageWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    if (Math.abs(e.deltaX) <= Math.abs(e.deltaY) || Math.abs(e.deltaX) < 1.5) {
      return;
    }
    stopManualAnim();
    manualOffset.set(
      manualOffset.get() + e.deltaX / (metrics.chordSpacing * 1.05)
    );

    if (wheelSnapTimeoutRef.current) {
      clearTimeout(wheelSnapTimeoutRef.current);
    }
    wheelSnapTimeoutRef.current = setTimeout(() => {
      const currentTotal = getCurrentScrollCards() + manualOffset.get();
      animateToTotalDetent(Math.round(currentTotal));
    }, 150);
  };

  useEffect(() => {
    return () => {
      stopManualAnim();
      if (wheelSnapTimeoutRef.current) {
        clearTimeout(wheelSnapTimeoutRef.current);
      }
    };
  }, [stopManualAnim]);

  const activeCardIndex = mod(Math.round(dialPos), CARD_COUNT);
  const activeCard = CUT_CARDS[activeCardIndex];
  const wrappedPos = mod(dialPos, RING_SLOTS);

  return (
    <section
      ref={sectionRef}
      id="pick-a-cut"
      className="relative h-[250vh] w-full border-t border-[#d6d1cb]/60 bg-white"
    >
      {/* Sticky Full-Viewport Watch-Dial Stage */}
      <div className="sticky top-0 flex h-[100svh] w-full flex-col justify-start overflow-hidden pt-[70px] pb-4 sm:pt-[76px]">
        {/* Section Header + Centered Watch-Dial Complication Bar */}
        <div
          className="relative z-30 mx-auto w-full max-w-[1440px] px-5 sm:px-10 md:px-14"
          onKeyDown={(e) => {
            if (e.key === "ArrowLeft") {
              e.preventDefault();
              stepCrown(-1);
            } else if (e.key === "ArrowRight") {
              e.preventDefault();
              stepCrown(1);
            }
          }}
        >
          <div className="flex flex-col gap-3 lg:grid lg:grid-cols-[1fr_auto_1fr] lg:items-end lg:gap-6">
            <div className="flex items-end justify-between gap-4 lg:block">
              <h2 className="text-[clamp(2rem,3.9vw,3.25rem)] font-bold leading-[1.03] tracking-[-0.03em] text-[#161412]">
                Pick a <span className="text-[#a92227]">Cut</span>
              </h2>
              <p className="max-w-[260px] text-right text-[12.5px] leading-snug text-[#5c5654] hidden sm:block lg:hidden">
                Scroll or spin the dial. Hit{" "}
                <span className="inline-flex h-4.5 w-4.5 items-center justify-center rounded-full bg-[#181514] text-[11px] font-bold text-white align-middle mx-0.5">
                  +
                </span>{" "}
                to bag a cut.
              </p>
            </div>

            {/* Watch-Dial Complication Readout & Crown Stepper */}
            <div className="flex items-center justify-center lg:pb-0.5">
              <div className="inline-flex items-center gap-2 sm:gap-2.5 rounded-full border border-[#d6d1cb]/85 bg-[#faf9f7]/95 px-2 py-1 shadow-[0_6px_18px_rgba(35,30,29,0.06)] backdrop-blur-sm">
                <button
                  type="button"
                  onClick={() => stepCrown(-1)}
                  aria-label="Rotate watch dial to previous cut"
                  className="flex h-7 w-7 items-center justify-center rounded-full border border-[#d6d1cb]/80 bg-white text-[#231e1d] transition hover:border-[#a92227] hover:bg-[#a92227] hover:text-white active:scale-95"
                >
                  <ChevronLeft className="h-3.5 w-3.5" strokeWidth={2.3} />
                </button>

                <div className="flex items-center gap-2 px-1.5 sm:px-2.5 text-[11px] sm:text-[11.5px] font-semibold tracking-[0.15em] uppercase select-none">
                  <span className="tabular-nums font-bold text-[#a92227]">
                    {String(activeCardIndex + 1).padStart(2, "0")} /{" "}
                    {String(CARD_COUNT).padStart(2, "0")}
                  </span>
                  <span className="h-1 w-1 rounded-full bg-[#d6d1cb]" />
                  <span className="min-w-[126px] sm:min-w-[146px] text-center font-bold text-[#231e1d] truncate">
                    {activeCard.titleLines.join(" ")}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => stepCrown(1)}
                  aria-label="Rotate watch dial to next cut"
                  className="flex h-7 w-7 items-center justify-center rounded-full border border-[#d6d1cb]/80 bg-white text-[#231e1d] transition hover:border-[#a92227] hover:bg-[#a92227] hover:text-white active:scale-95"
                >
                  <ChevronRight className="h-3.5 w-3.5" strokeWidth={2.3} />
                </button>
              </div>
            </div>

            <p className="hidden lg:block max-w-[330px] justify-self-end text-right text-[13.5px] leading-snug text-[#5c5654]">
              Scroll or spin the dial, tilt a card, feel the weave. Hit{" "}
              <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#181514] text-[12px] font-bold text-white align-middle mx-0.5">
                +
              </span>{" "}
              to drop a tailored piece into your bag.
            </p>
          </div>
        </div>

        {/* Calibrated Curved Watch-Dial Bezel Ring & 12 O'Clock Crimson Index */}
        <div className="relative z-20 mt-2 sm:mt-3">
          <WatchBezelArc dialPos={dialPos} metrics={metrics} />
        </div>

        {/* Rotary Polar Watch-Wheel Stage (14-Slot Infinite Ring) */}
        <div
          onPointerDown={handleStagePointerDown}
          onPointerMove={handleStagePointerMove}
          onPointerUp={handleStagePointerEnd}
          onPointerCancel={handleStagePointerEnd}
          onWheel={handleStageWheel}
          className="relative z-10 mt-1 flex-1 w-full select-none touch-pan-y cursor-grab active:cursor-grabbing"
        >
          {Array.from({ length: RING_SLOTS }, (_, slotIndex) => {
            const card = CUT_CARDS[slotIndex % CARD_COUNT];
            const rel =
              mod(slotIndex - wrappedPos + RING_SLOTS / 2, RING_SLOTS) -
              RING_SLOTS / 2;
            const absRel = Math.abs(rel);
            const isHidden = absRel > 4.3;

            const angleDeg = rel * metrics.stepDeg;
            const theta = (angleDeg * Math.PI) / 180;
            const x = metrics.radius * Math.sin(theta);
            const y = metrics.radius * (1 - Math.cos(theta));

            const opacity = isHidden
              ? 0
              : absRel > 3.4
                ? Math.max(0, 1 - (absRel - 3.4) / 0.9)
                : 1;

            const zIndex = 40 - Math.round(absRel * 6);
            const isCenterCrown = absRel < 0.45;

            return (
              <div
                key={`wheel-slot-${slotIndex}`}
                onClick={(e) => {
                  if (didDragRef.current) return;
                  if ((e.target as HTMLElement).closest("button")) return;
                  if (!isCenterCrown && !isHidden) {
                    const currentTotal =
                      getCurrentScrollCards() + manualOffset.get();
                    animateToTotalDetent(Math.round(currentTotal + rel));
                  }
                }}
                style={{
                  transform: `translate3d(calc(-50% + ${x.toFixed(2)}px), ${y.toFixed(2)}px, 0px) rotate(${angleDeg.toFixed(3)}deg)`,
                  opacity,
                  zIndex,
                  pointerEvents: isHidden ? "none" : "auto",
                  willChange: "transform, opacity",
                }}
                className="absolute top-0 left-1/2 origin-center"
              >
                <TiltCardFace
                  card={card}
                  isCenterCrown={isCenterCrown}
                  reducedMotion={prefersReducedMotion}
                />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
