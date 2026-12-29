"use client";

import React, { useEffect, useState, useCallback, useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  SUIT_LEFT_PATH,
  SUIT_RIGHT_PATH,
  TIE_PATH,
  WORDMARK_LETTERS,
  SCRIPT_NIB_POINTS,
} from "@/data/zoootyLogoPaths";

type IntroStage = "stitching" | "parting" | "done";

export function triggerLogoRevealReplay() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent("zoooty:replay-intro"));
  }
}

const NIB_LEFT_PCTS = SCRIPT_NIB_POINTS.map(
  (p) => `${((p[0] / 484) * 100).toFixed(2)}%`
);
const NIB_TOP_PCTS = SCRIPT_NIB_POINTS.map(
  (p) => `${((p[1] / 200) * 100).toFixed(2)}%`
);

export default function LogoRevealIntro() {
  const prefersReducedMotion = useReducedMotion();
  const [stage, setStage] = useState<IntroStage>("stitching");
  const [runKey, setRunKey] = useState(0);
  const timersRef = useRef<number[]>([]);

  const clearTimers = useCallback(() => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  }, []);

  const finishImmediately = useCallback(() => {
    clearTimers();
    setStage("parting");
    const doneTimer = window.setTimeout(() => {
      setStage("done");
    }, 600);
    timersRef.current.push(doneTimer);
  }, [clearTimers]);

  const startSequence = useCallback(() => {
    clearTimers();
    setRunKey((k) => k + 1);
    setStage("stitching");

    const partDelay = prefersReducedMotion ? 750 : 2750;
    const doneDelay = prefersReducedMotion ? 1200 : 3380;

    const t1 = window.setTimeout(() => {
      setStage("parting");
    }, partDelay);

    const t2 = window.setTimeout(() => {
      setStage("done");
    }, doneDelay);

    timersRef.current.push(t1, t2);
  }, [clearTimers, prefersReducedMotion]);

  useEffect(() => {
    startSequence();
    return () => clearTimers();
  }, [startSequence, clearTimers]);

  useEffect(() => {
    const onReplay = () => {
      window.scrollTo({ top: 0, behavior: "auto" });
      startSequence();
    };
    window.addEventListener("zoooty:replay-intro", onReplay);
    return () => window.removeEventListener("zoooty:replay-intro", onReplay);
  }, [startSequence]);

  useEffect(() => {
    if (stage === "done") {
      document.body.style.overflow = "";
      return;
    }

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        finishImmediately();
      }
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow || "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [stage, finishImmediately]);

  if (stage === "done") {
    return null;
  }

  const isParting = stage === "parting";

  return (
    <div
      key={runKey}
      role="dialog"
      aria-label="Zoooty Mens Tailor in Salem brand reveal"
      className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden select-none"
      style={{ pointerEvents: isParting ? "none" : "auto" }}
    >
      {/* Left Tailored Broadcloth Panel */}
      <motion.div
        initial={{ x: "0%" }}
        animate={{ x: isParting ? "-101.5%" : "0%" }}
        transition={{ duration: 0.64, ease: [0.76, 0, 0.24, 1] }}
        className="absolute inset-y-0 left-0 w-1/2 bg-[#fcfbfa]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 100% 50%, #ffffff 0%, #fcfbfa 76%), repeating-linear-gradient(0deg, rgba(35,30,29,0.014) 0px, rgba(35,30,29,0.014) 1px, transparent 1px, transparent 4px)",
          boxShadow: isParting ? "12px 0 38px rgba(24,21,20,0.22)" : "none",
        }}
      >
        <div
          className="absolute inset-y-0 right-0 w-[2px] transition-opacity duration-200"
          style={{
            opacity: isParting ? 0.88 : 0,
            background:
              "linear-gradient(180deg, rgba(35,30,29,0.28) 0%, #a92227 50%, rgba(35,30,29,0.28) 100%)",
          }}
        />
      </motion.div>

      {/* Right Tailored Broadcloth Panel */}
      <motion.div
        initial={{ x: "0%" }}
        animate={{ x: isParting ? "101.5%" : "0%" }}
        transition={{ duration: 0.64, ease: [0.76, 0, 0.24, 1] }}
        className="absolute inset-y-0 right-0 w-1/2 bg-[#fcfbfa]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 0% 50%, #ffffff 0%, #fcfbfa 76%), repeating-linear-gradient(0deg, rgba(35,30,29,0.014) 0px, rgba(35,30,29,0.014) 1px, transparent 1px, transparent 4px)",
          boxShadow: isParting ? "-12px 0 38px rgba(24,21,20,0.22)" : "none",
        }}
      >
        <div
          className="absolute inset-y-0 left-0 w-[2px] transition-opacity duration-200"
          style={{
            opacity: isParting ? 0.88 : 0,
            background:
              "linear-gradient(180deg, rgba(35,30,29,0.28) 0%, #a92227 50%, rgba(35,30,29,0.28) 100%)",
          }}
        />
      </motion.div>

      {/* Center Tailor's Cutting Frame */}
      <motion.div
        initial={{ opacity: 1 }}
        animate={{ opacity: isParting ? 0 : 1 }}
        transition={{ duration: 0.34, ease: [0.4, 0, 0.2, 1] }}
        className="pointer-events-none relative z-10 flex w-full max-w-[660px] flex-col items-center px-6 sm:px-10"
      >
        <div className="relative w-full py-7 sm:py-9">
          {/* Minimal tailor's pattern corner registration ticks */}
          <span className="absolute top-0 left-0 h-3.5 w-3.5 border-t border-l border-[#231e1d]/30" />
          <span className="absolute top-0 right-0 h-3.5 w-3.5 border-t border-r border-[#231e1d]/30" />
          <span className="absolute bottom-0 left-0 h-3.5 w-3.5 border-b border-l border-[#231e1d]/30" />
          <span className="absolute bottom-0 right-0 h-3.5 w-3.5 border-b border-r border-[#231e1d]/30" />

          {/* Exact 484:200 Responsive Coordinate Stage */}
          <motion.div
            initial={{ scale: 0.985 }}
            animate={isParting ? { scale: 1.035, y: -4 } : { scale: 1, y: 0 }}
            transition={
              isParting
                ? { duration: 0.36, ease: [0.4, 0, 0.2, 1] }
                : { duration: 0.75, ease: [0.22, 1, 0.36, 1] }
            }
            className="relative mx-auto aspect-[484/200] w-full max-w-[520px]"
          >
            {prefersReducedMotion ? (
              <img
                src="/images/logo/zoooty-logo.png"
                alt="Zoooty — Mens Tailor in Salem"
                className="h-full w-full object-contain"
              />
            ) : (
              <>
                {/* 1. Authentic Color-Unmixed Logo Pixel Layers (GPU CSS clip-path choreography) */}
                {/* Left Suit Half */}
                <motion.img
                  src="/images/logo/layer-suit-left.png"
                  alt=""
                  aria-hidden="true"
                  initial={{
                    opacity: 0,
                    x: -3,
                    clipPath: "inset(0% 0% 100% 0%)",
                  }}
                  animate={{
                    opacity: 1,
                    x: 0,
                    clipPath: "inset(0% 0% 0% 0%)",
                  }}
                  transition={{
                    duration: 0.58,
                    delay: 0.62,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="absolute inset-0 h-full w-full object-contain"
                />

                {/* Right Suit Half */}
                <motion.img
                  src="/images/logo/layer-suit-right.png"
                  alt=""
                  aria-hidden="true"
                  initial={{
                    opacity: 0,
                    x: 3,
                    clipPath: "inset(0% 0% 100% 0%)",
                  }}
                  animate={{
                    opacity: 1,
                    x: 0,
                    clipPath: "inset(0% 0% 0% 0%)",
                  }}
                  transition={{
                    duration: 0.58,
                    delay: 0.66,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="absolute inset-0 h-full w-full object-contain"
                />

                {/* Center Crimson Silk Tie Unfurl */}
                <motion.img
                  src="/images/logo/layer-tie.png"
                  alt=""
                  aria-hidden="true"
                  initial={{
                    opacity: 0,
                    clipPath: "inset(8% 0% 92% 0%)",
                  }}
                  animate={{
                    opacity: 1,
                    clipPath: "inset(0% 0% 0% 0%)",
                  }}
                  transition={{
                    duration: 0.52,
                    delay: 0.74,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="absolute inset-0 h-full w-full object-contain"
                />

                {/* Staggered Z-O-O-O-T-Y Crimson Serif Letters Rising from Baseline */}
                {WORDMARK_LETTERS.map((letter, idx) => {
                  const leftPct = ((letter.minX - 1) / 484) * 100;
                  const rightPct = ((484 - (letter.maxX + 1)) / 484) * 100;
                  return (
                    <motion.img
                      key={`wordmark-img-${idx}`}
                      src="/images/logo/layer-wordmark.png"
                      alt=""
                      aria-hidden="true"
                      initial={{
                        opacity: 0,
                        y: 4,
                        clipPath: `inset(49% ${rightPct.toFixed(2)}% 51% ${leftPct.toFixed(2)}%)`,
                      }}
                      animate={{
                        opacity: 1,
                        y: 0,
                        clipPath: `inset(20% ${rightPct.toFixed(2)}% 49% ${leftPct.toFixed(2)}%)`,
                      }}
                      transition={{
                        duration: 0.42,
                        delay: 1.0 + idx * 0.065,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="absolute inset-0 h-full w-full object-contain"
                    />
                  );
                })}

                {/* Slanted Calligraphic Sweep for "Mens Tailor in Salem" */}
                <motion.img
                  src="/images/logo/layer-script.png"
                  alt=""
                  aria-hidden="true"
                  initial={{
                    clipPath: "polygon(31% 48%, 32.5% 48%, 31% 90%, 31% 90%)",
                  }}
                  animate={{
                    clipPath: "polygon(31% 48%, 101% 48%, 99% 90%, 31% 90%)",
                  }}
                  transition={{
                    duration: 0.84,
                    delay: 1.44,
                    ease: [0.25, 0.9, 0.35, 1],
                  }}
                  className="absolute inset-0 h-full w-full object-contain"
                />

                {/* 2. Exact Vector Tailor's Chalk & Running-Stitch Thread Overlay */}
                <svg
                  viewBox="0 0 484 200"
                  className="absolute inset-0 h-full w-full overflow-visible"
                  aria-hidden="true"
                >
                  {/* Tailor's Chalk Pattern Drafting Lines */}
                  <motion.g
                    initial={{ opacity: 0.85 }}
                    animate={{ opacity: 0.12 }}
                    transition={{ duration: 0.65, delay: 1.35 }}
                  >
                    <motion.line
                      x1="77.5"
                      y1="2"
                      x2="77.5"
                      y2="196"
                      stroke="#a92227"
                      strokeWidth="0.65"
                      strokeDasharray="2.5 2.5"
                      initial={{ pathLength: 0, opacity: 0 }}
                      animate={{ pathLength: 1, opacity: 0.52 }}
                      transition={{ duration: 0.48, ease: "easeOut" }}
                    />
                    <motion.line
                      x1="4"
                      y1="20"
                      x2="156"
                      y2="20"
                      stroke="#231e1d"
                      strokeWidth="0.6"
                      initial={{ pathLength: 0, opacity: 0 }}
                      animate={{ pathLength: 1, opacity: 0.38 }}
                      transition={{ duration: 0.45, delay: 0.08, ease: "easeOut" }}
                    />
                    <motion.line
                      x1="176"
                      y1="95.5"
                      x2="458"
                      y2="95.5"
                      stroke="#d6d1cb"
                      strokeWidth="0.7"
                      initial={{ pathLength: 0, opacity: 0 }}
                      animate={{ pathLength: 1, opacity: 0.85 }}
                      transition={{ duration: 0.55, delay: 0.72, ease: "easeOut" }}
                    />
                  </motion.g>

                  {/* Left Suit Continuous Guide Thread + Running Basting Stitch */}
                  <motion.path
                    d={SUIT_LEFT_PATH}
                    fill="none"
                    stroke="#231e1d"
                    strokeWidth="1.25"
                    strokeLinejoin="round"
                    strokeLinecap="round"
                    initial={{ pathLength: 0, opacity: 0.95 }}
                    animate={{ pathLength: 1, opacity: 0 }}
                    transition={{
                      pathLength: {
                        duration: 0.82,
                        delay: 0.04,
                        ease: [0.33, 1, 0.68, 1],
                      },
                      opacity: { duration: 0.38, delay: 1.15 },
                    }}
                  />
                  <motion.path
                    d={SUIT_LEFT_PATH}
                    fill="none"
                    stroke="#231e1d"
                    strokeWidth="1.35"
                    strokeDasharray="4.2 3.2"
                    strokeLinecap="round"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: [0, 0.85, 0.85, 0] }}
                    transition={{
                      duration: 1.35,
                      times: [0, 0.25, 0.72, 1],
                      delay: 0.12,
                    }}
                  />

                  {/* Right Suit Continuous Guide Thread + Running Basting Stitch */}
                  <motion.path
                    d={SUIT_RIGHT_PATH}
                    fill="none"
                    stroke="#231e1d"
                    strokeWidth="1.25"
                    strokeLinejoin="round"
                    strokeLinecap="round"
                    initial={{ pathLength: 0, opacity: 0.95 }}
                    animate={{ pathLength: 1, opacity: 0 }}
                    transition={{
                      pathLength: {
                        duration: 0.82,
                        delay: 0.08,
                        ease: [0.33, 1, 0.68, 1],
                      },
                      opacity: { duration: 0.38, delay: 1.18 },
                    }}
                  />
                  <motion.path
                    d={SUIT_RIGHT_PATH}
                    fill="none"
                    stroke="#231e1d"
                    strokeWidth="1.35"
                    strokeDasharray="4.2 3.2"
                    strokeLinecap="round"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: [0, 0.85, 0.85, 0] }}
                    transition={{
                      duration: 1.35,
                      times: [0, 0.25, 0.72, 1],
                      delay: 0.16,
                    }}
                  />

                  {/* Crimson Silk Tie Thread Trace */}
                  <motion.path
                    d={TIE_PATH}
                    fill="none"
                    stroke="#a92227"
                    strokeWidth="1.35"
                    strokeLinejoin="round"
                    strokeLinecap="round"
                    initial={{ pathLength: 0, opacity: 1 }}
                    animate={{ pathLength: 1, opacity: 0 }}
                    transition={{
                      pathLength: {
                        duration: 0.68,
                        delay: 0.2,
                        ease: [0.33, 1, 0.68, 1],
                      },
                      opacity: { duration: 0.35, delay: 1.22 },
                    }}
                  />

                  {/* Crimson Serif Letter Contour Stitches */}
                  {WORDMARK_LETTERS.map((letter, idx) => (
                    <motion.path
                      key={`stitch-letter-${idx}`}
                      d={letter.path}
                      fill="none"
                      stroke="#a92227"
                      strokeWidth="1.05"
                      strokeLinejoin="round"
                      initial={{ pathLength: 0, opacity: 0.92 }}
                      animate={{ pathLength: 1, opacity: 0 }}
                      transition={{
                        pathLength: {
                          duration: 0.42,
                          delay: 0.86 + idx * 0.065,
                          ease: "easeInOut",
                        },
                        opacity: {
                          duration: 0.28,
                          delay: 1.3 + idx * 0.055,
                        },
                      }}
                    />
                  ))}
                </svg>

                {/* 3. Live Embroidery Needle / Nib Spark Following "Mens Tailor in Salem" */}
                <motion.span
                  aria-hidden="true"
                  initial={{ opacity: 0 }}
                  animate={{
                    opacity: [0, 1, 1, 0],
                    left: NIB_LEFT_PCTS,
                    top: NIB_TOP_PCTS,
                  }}
                  transition={{
                    duration: 0.84,
                    delay: 1.44,
                    ease: [0.25, 0.9, 0.35, 1],
                    opacity: {
                      duration: 0.84,
                      delay: 1.43,
                      times: [0, 0.06, 0.92, 1],
                    },
                  }}
                  className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2"
                >
                  <span className="block h-3 w-3 rounded-full bg-[#a92227]/28 blur-[2px]" />
                  <span className="absolute inset-0 m-auto block h-1.5 w-1.5 rounded-full bg-[#a92227] ring-1 ring-white" />
                </motion.span>

                {/* 4. Final Satin Light Sheen Masked Strictly to Logo Alpha */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 overflow-hidden"
                  style={{
                    WebkitMaskImage: "url('/images/logo/zoooty-logo.png')",
                    maskImage: "url('/images/logo/zoooty-logo.png')",
                    WebkitMaskSize: "100% 100%",
                    maskSize: "100% 100%",
                    WebkitMaskRepeat: "no-repeat",
                    maskRepeat: "no-repeat",
                  }}
                >
                  <motion.div
                    initial={{ x: "-130%" }}
                    animate={{ x: "380%" }}
                    transition={{
                      duration: 0.65,
                      delay: 2.12,
                      ease: [0.33, 1, 0.68, 1],
                    }}
                    className="h-full w-[32%] -skew-x-18"
                    style={{
                      background:
                        "linear-gradient(90deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.84) 48%, rgba(214,209,203,0.45) 58%, rgba(255,255,255,0) 100%)",
                    }}
                  />
                </div>
              </>
            )}
          </motion.div>
        </div>
      </motion.div>

      {/* Quiet Skip Button */}
      {!isParting && (
        <motion.button
          type="button"
          onClick={finishImmediately}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.35, duration: 0.3 }}
          className="fixed right-5 bottom-5 z-20 rounded-full border border-[#231e1d]/15 bg-white/90 px-4 py-1.5 text-[12px] font-medium text-[#5c5654] backdrop-blur-sm transition hover:border-[#a92227]/45 hover:text-[#161412] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#a92227]"
        >
          Skip
        </motion.button>
      )}
    </div>
  );
}
