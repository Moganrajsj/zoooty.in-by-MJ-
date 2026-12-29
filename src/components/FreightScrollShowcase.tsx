"use client";

import React, { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useStore } from "@/context/StoreContext";

interface DustMote {
  x: number;
  y: number;
  r: number;
  driftX: number;
  driftY: number;
  alpha: number;
  crimson: boolean;
}

const ATELIER_MOTES: DustMote[] = Array.from({ length: 22 }, (_, i) => {
  const seedA = ((i * 73 + 19) % 100) / 100;
  const seedB = ((i * 41 + 53) % 100) / 100;
  const seedC = ((i * 29 + 11) % 100) / 100;
  return {
    x: 0.08 + seedA * 0.84,
    y: 0.06 + seedB * 0.88,
    r: 1.1 + seedC * 2.1,
    driftX: (seedB - 0.5) * 0.09,
    driftY: 0.14 + seedA * 0.22,
    alpha: 0.14 + seedC * 0.24,
    crimson: i % 5 === 0,
  };
});

function clamp(v: number, min: number, max: number): number {
  return v < min ? min : v > max ? max : v;
}

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = clamp((x - edge0) / Math.max(0.0001, edge1 - edge0), 0, 1);
  return t * t * (3 - 2 * t);
}

function drawRotatedCoverImage(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  w: number,
  h: number,
  scale: number,
  angleRad: number,
  fx: number,
  fy: number
) {
  if (!img.complete || img.naturalWidth === 0) return;
  const iw = img.naturalWidth;
  const ih = img.naturalHeight;

  const absSin = Math.abs(Math.sin(angleRad));
  const absCos = Math.abs(Math.cos(angleRad));
  const reqW = w * absCos + h * absSin;
  const reqH = w * absSin + h * absCos;
  const marginScaleX = 0.5 / Math.min(fx, 1 - fx);
  const marginScaleY = 0.5 / Math.min(fy, 1 - fy);
  const minCoverScale = Math.max(
    (reqW * marginScaleX) / iw,
    (reqH * marginScaleY) / ih
  );

  const baseScale = Math.max(w / iw, h / ih);
  const finalScale = Math.max(baseScale * scale, minCoverScale * 1.01);
  const dw = iw * finalScale;
  const dh = ih * finalScale;

  ctx.save();
  ctx.translate(w * 0.5, h * 0.5);
  if (Math.abs(angleRad) > 0.0001) {
    ctx.rotate(angleRad);
  }
  ctx.drawImage(img, -dw * fx, -dh * fy, dw, dh);
  ctx.restore();
}

function CaliperIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <circle cx="16" cy="6.5" r="2.5" />
      <path d="M16 4V2.5" />
      <path d="M14.3 8.5L7.5 27.5" />
      <path d="M17.7 8.5L24.5 27.5" />
      <path d="M10.4 19.5c3.6 1.7 7.6 1.7 11.2 0" />
      <path d="M16 17v4.5" />
    </svg>
  );
}

function NeedleBastingIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M25.5 5.5L8.5 22.5l-3 4 4-3L26.5 6.5a1 1 0 0 0-1-1Z" />
      <path d="M22.2 8.8l1.6-1.6" />
      <path
        d="M6.5 25.5c4.5 3 9.5 1.5 12-2s1.5-8.5 6.5-8.5"
        strokeDasharray="2.5 2.5"
      />
    </svg>
  );
}

function FitShieldIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M16 3.5L6.5 7.5v7.8c0 6.6 4.1 11.4 9.5 13.2 5.4-1.8 9.5-6.6 9.5-13.2V7.5L16 3.5Z" />
      <path d="M12 16.2l2.7 2.8 5.5-5.8" />
    </svg>
  );
}

function LapelCrestPinIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <circle cx="16" cy="10" r="5.5" />
      <circle cx="16" cy="10" r="2" />
      <path d="M16 15.5V29" />
      <path d="M13 20.5h6" />
    </svg>
  );
}

export default function FreightScrollShowcase() {
  const { openStoreModal } = useStore();
  const prefersReducedMotion = Boolean(useReducedMotion());
  const trackRef = useRef<HTMLElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const track = trackRef.current;
    const canvas = canvasRef.current;
    if (!track || !canvas) return;

    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;

    let disposed = false;
    let rafId = 0;
    let targetP = 0;
    let smoothP = 0;
    let initialized = false;
    let viewW = 0;
    let viewH = 0;
    let currentDpr = 1;

    const imgCuttingTable = new Image();
    imgCuttingTable.decoding = "async";
    imgCuttingTable.src = "/images/atelier-cutting-table.png";

    const renderFrame = (p: number) => {
      if (disposed || viewW <= 0 || viewH <= 0) return;

      const w = viewW;
      const h = viewH;

      // Base nocturnal charcoal fill
      ctx.fillStyle = "#12100f";
      ctx.fillRect(0, 0, w, h);

      // One-shot overhead crane climb away from the chalk-marked cutting table (0.00 -> 0.80)
      const climbT = smoothstep(0, 0.8, p);
      const iw = imgCuttingTable.naturalWidth || 1536;
      const ih = imgCuttingTable.naturalHeight || 864;
      const baseDeviceRatio = Math.max((w * currentDpr) / iw, (h * currentDpr) / ih);
      // Cap macro zoom sensibly relative to device pixels so 1536x864 stays crisp at high DPI
      const maxMacroScale = clamp(3.6 / Math.max(0.5, baseDeviceRatio), 1.78, 2.35);
      const scale = maxMacroScale + (1.0 - maxMacroScale) * climbT;
      const angleDeg = -4 * (1 - climbT);
      const angleRad = (angleDeg * Math.PI) / 180;

      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = "high";
      drawRotatedCoverImage(ctx, imgCuttingTable, w, h, scale, angleRad, 0.5, 0.48);

      // Soft dark radial behind the centred text column & overhead lamp pool for crisp readability
      const centerTextScrim = ctx.createRadialGradient(
        w * 0.5,
        h * 0.45,
        0,
        w * 0.5,
        h * 0.48,
        Math.max(w * 0.46, h * 0.52)
      );
      centerTextScrim.addColorStop(0, "rgba(18, 16, 15, 0.46)");
      centerTextScrim.addColorStop(0.58, "rgba(18, 16, 15, 0.30)");
      centerTextScrim.addColorStop(1, "rgba(18, 16, 15, 0)");
      ctx.fillStyle = centerTextScrim;
      ctx.fillRect(0, 0, w, h);

      // Edge vignette into #12100f (slightly stronger at macro zoom so source softness is imperceptible)
      const zoomExtra = (1 - climbT) * 0.16;
      const vignette = ctx.createRadialGradient(
        w * 0.5,
        h * 0.48,
        Math.min(w, h) * (0.18 + climbT * 0.08),
        w * 0.5,
        h * 0.5,
        Math.max(w, h) * 0.78
      );
      vignette.addColorStop(0, "rgba(18, 16, 15, 0.04)");
      vignette.addColorStop(0.62, `rgba(18, 16, 15, ${(0.34 + zoomExtra).toFixed(3)})`);
      vignette.addColorStop(1, `rgba(18, 16, 15, ${Math.min(0.94, 0.8 + zoomExtra).toFixed(3)})`);
      ctx.fillStyle = vignette;
      ctx.fillRect(0, 0, w, h);

      // Subtle drifting atelier dust motes
      const moteFade = 1 - smoothstep(0.8, 0.98, p);
      if (moteFade > 0.01) {
        for (let i = 0; i < ATELIER_MOTES.length; i++) {
          const m = ATELIER_MOTES[i];
          const mx = ((m.x + p * m.driftX + 1) % 1) * w;
          const my = ((m.y - p * m.driftY + 1) % 1) * h;
          const radius = m.r * (1 + (i % 3) * 0.25);
          const a = m.alpha * moteFade;

          const glow = ctx.createRadialGradient(mx, my, 0, mx, my, radius * 3.2);
          if (m.crimson) {
            glow.addColorStop(0, `rgba(224, 52, 58, ${a.toFixed(3)})`);
            glow.addColorStop(1, "rgba(224, 52, 58, 0)");
          } else {
            glow.addColorStop(0, `rgba(250, 249, 247, ${a.toFixed(3)})`);
            glow.addColorStop(1, "rgba(250, 249, 247, 0)");
          }
          ctx.fillStyle = glow;
          ctx.beginPath();
          ctx.arc(mx, my, radius * 3.2, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Phase 3 (0.74 -> 1.00): Nocturnal #181514 charcoal & #a92227 crimson mist clouds rolling inward
      const tEnd = smoothstep(0.74, 0.99, p);
      if (tEnd > 0.002) {
        const inward = tEnd * w * 0.42;

        // Left rolling charcoal cloud plume
        const leftCloud = ctx.createRadialGradient(
          -w * 0.1 + inward,
          h * 0.56,
          w * 0.04,
          -w * 0.05 + inward,
          h * 0.56,
          Math.max(w, h) * 0.72
        );
        leftCloud.addColorStop(0, `rgba(24, 21, 20, ${(0.95 * tEnd).toFixed(3)})`);
        leftCloud.addColorStop(0.55, `rgba(24, 21, 20, ${(0.68 * tEnd).toFixed(3)})`);
        leftCloud.addColorStop(1, "rgba(24, 21, 20, 0)");
        ctx.fillStyle = leftCloud;
        ctx.fillRect(0, 0, w, h);

        // Right rolling charcoal cloud plume
        const rightCloud = ctx.createRadialGradient(
          w * 1.1 - inward,
          h * 0.54,
          w * 0.04,
          w * 1.05 - inward,
          h * 0.54,
          Math.max(w, h) * 0.72
        );
        rightCloud.addColorStop(0, `rgba(24, 21, 20, ${(0.95 * tEnd).toFixed(3)})`);
        rightCloud.addColorStop(0.55, `rgba(24, 21, 20, ${(0.68 * tEnd).toFixed(3)})`);
        rightCloud.addColorStop(1, "rgba(24, 21, 20, 0)");
        ctx.fillStyle = rightCloud;
        ctx.fillRect(0, 0, w, h);

        // Settling suiting charcoal blanket (#181514) for seamless Footer continuity
        const settleAlpha = Math.pow(tEnd, 1.2) * 0.92;
        ctx.fillStyle = `rgba(24, 21, 20, ${settleAlpha.toFixed(3)})`;
        ctx.fillRect(0, 0, w, h);

        // Warm Zoooty Crimson horizon glow above Footer seam
        const horizonGlow = ctx.createRadialGradient(
          w * 0.5,
          h * 0.82,
          0,
          w * 0.5,
          h * 0.82,
          Math.max(w * 0.52, h * 0.55)
        );
        horizonGlow.addColorStop(0, `rgba(169, 34, 39, ${(0.3 * tEnd).toFixed(3)})`);
        horizonGlow.addColorStop(0.52, `rgba(169, 34, 39, ${(0.11 * tEnd).toFixed(3)})`);
        horizonGlow.addColorStop(1, "rgba(24, 21, 20, 0)");
        ctx.fillStyle = horizonGlow;
        ctx.fillRect(0, 0, w, h);
      }
    };

    const resizeCanvas = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      currentDpr = dpr;
      viewW = Math.max(1, Math.round(rect.width));
      viewH = Math.max(1, Math.round(rect.height));
      canvas.width = Math.round(viewW * dpr);
      canvas.height = Math.round(viewH * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = "high";
      renderFrame(smoothP);
    };

    const tick = () => {
      if (disposed) return;
      const diff = targetP - smoothP;
      if (Math.abs(diff) < 0.0005) {
        smoothP = targetP;
        renderFrame(smoothP);
        rafId = 0;
        return;
      }
      smoothP += diff * 0.14;
      renderFrame(smoothP);
      rafId = window.requestAnimationFrame(tick);
    };

    const updateProgress = () => {
      const rect = track.getBoundingClientRect();
      const scrollable = Math.max(1, rect.height - window.innerHeight);
      targetP = clamp(-rect.top / scrollable, 0, 1);

      if (!initialized || prefersReducedMotion) {
        initialized = true;
        smoothP = targetP;
        renderFrame(smoothP);
        return;
      }

      if (!rafId) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const onImageReady = () => {
      if (!disposed) renderFrame(smoothP);
    };
    imgCuttingTable.onload = onImageReady;

    resizeCanvas();
    updateProgress();

    const ro =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(() => {
            resizeCanvas();
            updateProgress();
          })
        : null;
    ro?.observe(canvas);

    const onWindowResize = () => {
      resizeCanvas();
      updateProgress();
    };

    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", onWindowResize, { passive: true });

    return () => {
      disposed = true;
      if (rafId) window.cancelAnimationFrame(rafId);
      ro?.disconnect();
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", onWindowResize);
    };
  }, [prefersReducedMotion]);

  return (
    <section
      id="bespoke-journey"
      ref={trackRef}
      className="relative w-full bg-[#12100f] text-white"
    >
      {/* Pinned Visual Layer */}
      <div className="sticky top-0 h-[100svh] w-full overflow-hidden bg-[#12100f]">
        {/* Immediate first-frame poster fallback before canvas decode */}
        <img
          src="/images/atelier-cutting-table.png"
          alt=""
          aria-hidden="true"
          style={{
            transform: "scale(1.9) rotate(-4deg)",
            transformOrigin: "50% 48%",
          }}
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-[50%_48%] opacity-60 brightness-75"
        />

        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full"
        />

        {/* Subtle central tailor's plumb-line axis */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-20 left-1/2 hidden w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-white/12 to-transparent md:block"
        />

        {/* Top & Bottom Edge Blends (#181514 at bottom to melt seamlessly into Footer) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#12100f]/85 via-[#12100f]/35 to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-[#181514] via-[#181514]/70 to-transparent"
        />
      </div>

      {/* In-Flow Scrolling Axis Content */}
      <div className="relative z-10 -mt-[100svh] min-h-[260svh] pt-[38vh] pb-[28vh]">
        {/* Opening Axis Headline */}
        <div className="mx-auto max-w-[920px] px-6 text-center">
          <p className="text-[11px] font-bold tracking-[0.28em] text-[#e0343a] uppercase">
            THE BESPOKE STANDARD
          </p>
          <h2
            style={{ textShadow: "0 12px 32px rgba(0,0,0,0.55)" }}
            className="mt-3 font-display-condensed text-[clamp(2.6rem,6.2vw,5.4rem)] font-bold leading-[0.94] tracking-[-0.02em] text-[#faf9f7] uppercase"
          >
            <span className="block">CRAFTED TO</span>
            <span className="block">ANSWER YOUR</span>
            <span className="block">EXACT POSTURE.</span>
          </h2>
        </div>

        {/* Mirrored Axis Pillars */}
        <div className="mt-[28vh] mx-auto max-w-[1120px] px-6 space-y-[22vh]">
          {/* Row 1 */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-36 items-start">
            <div
              style={{ textShadow: "0 8px 24px rgba(0,0,0,0.65)" }}
              className="max-w-[320px] md:ml-auto md:pr-6 md:text-right"
            >
              <CaliperIcon className="h-8 w-8 text-[#e0343a] md:ml-auto" />
              <div className="mt-3 h-[1px] w-8 bg-[#a92227]/75 md:ml-auto" />
              <h3 className="mt-3.5 font-display-condensed text-[clamp(1.35rem,2vw,1.65rem)] font-bold leading-[1.04] tracking-[0.03em] text-[#faf9f7] uppercase">
                PERSONAL PATTERN
                <br />
                ARCHIVE
              </h3>
              <p className="mt-2.5 text-[14px] leading-[1.65] text-[#e8e4df]/82">
                We draft and store your individual posture pattern at Monty
                Plaza—never mass-graded stock sizes.
              </p>
            </div>

            <div
              style={{ textShadow: "0 8px 24px rgba(0,0,0,0.65)" }}
              className="max-w-[320px] md:pl-6 md:text-left"
            >
              <NeedleBastingIcon className="h-8 w-8 text-[#e0343a]" />
              <div className="mt-3 h-[1px] w-8 bg-[#a92227]/75" />
              <h3 className="mt-3.5 font-display-condensed text-[clamp(1.35rem,2vw,1.65rem)] font-bold leading-[1.04] tracking-[0.03em] text-[#faf9f7] uppercase">
                HAND-BASTED
                <br />
                CANVAS TRIAL
              </h3>
              <p className="mt-2.5 text-[14px] leading-[1.65] text-[#e8e4df]/82">
                Every wedding suit, bandhgala, and blazer undergoes an in-house
                fitting trial before final press.
              </p>
            </div>
          </div>

          {/* Row 2 */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-36 items-start">
            <div
              style={{ textShadow: "0 8px 24px rgba(0,0,0,0.65)" }}
              className="max-w-[320px] md:ml-auto md:pr-6 md:text-right"
            >
              <FitShieldIcon className="h-8 w-8 text-[#e0343a] md:ml-auto" />
              <div className="mt-3 h-[1px] w-8 bg-[#a92227]/75 md:ml-auto" />
              <h3 className="mt-3.5 font-display-condensed text-[clamp(1.35rem,2vw,1.65rem)] font-bold leading-[1.04] tracking-[0.03em] text-[#faf9f7] uppercase">
                FIRST-GARMENT
                <br />
                FIT GUARANTEE
              </h3>
              <p className="mt-2.5 text-[14px] leading-[1.65] text-[#e8e4df]/82">
                If your first bespoke commission needs adjustment, our master
                tailors refine or remake it free of charge.
              </p>
            </div>

            <div
              style={{ textShadow: "0 8px 24px rgba(0,0,0,0.65)" }}
              className="max-w-[320px] md:pl-6 md:text-left"
            >
              <LapelCrestPinIcon className="h-8 w-8 text-[#e0343a]" />
              <div className="mt-3 h-[1px] w-8 bg-[#a92227]/75" />
              <h3 className="mt-3.5 font-display-condensed text-[clamp(1.35rem,2vw,1.65rem)] font-bold leading-[1.04] tracking-[0.03em] text-[#faf9f7] uppercase">
                FIVE ROADS
                <br />
                SALEM ATELIER
              </h3>
              <p className="mt-2.5 text-[14px] leading-[1.65] text-[#e8e4df]/82">
                Open daily 9:30 AM – 9:00 PM near The Chennai Silks for cloth
                selection and private measurements.
              </p>
            </div>
          </div>
        </div>

        {/* Centered Closing Finale Block */}
        <div className="mt-[24vh] flex flex-col items-center text-center px-6">
          <p
            style={{ textShadow: "0 10px 28px rgba(0,0,0,0.55)" }}
            className="font-wordmark italic text-[clamp(1.8rem,3.4vw,2.7rem)] text-[#e8e4df]"
          >
            Ready for your first fitting?
          </p>
          <button
            type="button"
            onClick={() => openStoreModal("Pre-Footer Bespoke Fitting")}
            className="group mt-6 inline-flex items-center gap-3 rounded-full bg-[#a92227] pl-6 pr-2 py-2 text-[14px] font-semibold text-white shadow-[0_14px_32px_rgba(169,34,39,0.4)] transition hover:bg-[#c4282e] focus:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
          >
            <span>Reserve a Showroom Slot</span>
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#a92227] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
              <ArrowUpRight className="h-4 w-4" strokeWidth={2.4} />
            </span>
          </button>
        </div>
      </div>
    </section>
  );
}
