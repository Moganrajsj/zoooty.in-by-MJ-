"use client";

import React, { useEffect, useRef, useState } from "react";

function clamp(v: number, min: number, max: number): number {
  return v < min ? min : v > max ? max : v;
}

export default function Hero() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const h1Ref = useRef<HTMLHeadingElement | null>(null);
  const line1Ref = useRef<HTMLSpanElement | null>(null);
  const line2Ref = useRef<HTMLSpanElement | null>(null);
  const [revealKey, setRevealKey] = useState(0);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const mql = window.matchMedia("(prefers-reduced-motion: reduce)");
    let rafId = 0;

    const syncMetricsAndScroll = () => {
      rafId = 0;
      const cw = document.documentElement.clientWidth || window.innerWidth || 1440;
      section.style.setProperty("--cw", `${cw}px`);

      const h1 = h1Ref.current;
      const l1 = line1Ref.current;
      const l2 = line2Ref.current;
      if (!h1 || !l1 || !l2) return;

      if (mql.matches) {
        h1.style.transform = "none";
        l1.style.transform = "none";
        l2.style.transform = "none";
        return;
      }

      const vh = Math.max(1, window.innerHeight);
      const p = clamp(window.scrollY / vh, 0, 1);

      if (p <= 0.0005) {
        h1.style.transform = "translate3d(0, 0px, 0)";
        l1.style.transform = "translate3d(0px, 0, 0)";
        l2.style.transform = "translate3d(0px, 0, 0)";
      } else {
        h1.style.transform = `translate3d(0, ${(-0.4 * p * vh).toFixed(1)}px, 0)`;
        l1.style.transform = `translate3d(${(-p * 0.14 * cw).toFixed(1)}px, 0, 0)`;
        l2.style.transform = `translate3d(${(p * 0.14 * cw).toFixed(1)}px, 0, 0)`;
      }
    };

    const scheduleSync = () => {
      if (rafId === 0) {
        rafId = window.requestAnimationFrame(syncMetricsAndScroll);
      }
    };

    syncMetricsAndScroll();

    let replayTimer = 0;
    const onReplayIntro = () => {
      window.clearTimeout(replayTimer);
      setRevealKey((k) => k + 1);
      replayTimer = window.setTimeout(() => {
        setRevealKey((k) => k + 1);
      }, 2720);
    };

    window.addEventListener("scroll", scheduleSync, { passive: true });
    window.addEventListener("resize", scheduleSync, { passive: true });
    window.addEventListener("zoooty:replay-intro", onReplayIntro);

    return () => {
      window.removeEventListener("scroll", scheduleSync);
      window.removeEventListener("resize", scheduleSync);
      window.removeEventListener("zoooty:replay-intro", onReplayIntro);
      window.clearTimeout(replayTimer);
      if (rafId !== 0) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, []);

  return (
    <section
      id="home"
      ref={sectionRef}
      aria-label="Zoooty Bespoke Menswear Premiere"
      className="zh-hero"
    >
      <style>{`
        .zh-hero {
          --cw: 100vw;
          --s: min(calc(var(--cw) / 390), 1.6px, calc(max(100svh, 560px) / 600));
          --hlb: calc(28 * var(--s));
          position: relative;
          width: 100%;
          min-height: max(100svh, 560px);
          padding: calc(86 * var(--s)) calc(20 * var(--s)) 0;
          overflow: hidden;
          background-color: #eceae7;
          isolation: isolate;
        }

        .zh-backdrop {
          position: absolute;
          inset: 0;
          z-index: 0;
          pointer-events: none;
          background-color: #eceae7;
          background-image:
            linear-gradient(
              90deg,
              rgba(236, 234, 231, 0.52) 0%,
              rgba(236, 234, 231, 0.12) 38%,
              rgba(236, 234, 231, 0) 68%
            ),
            linear-gradient(
              180deg,
              rgba(236, 234, 231, 0.16) 0%,
              rgba(236, 234, 231, 0) 52%,
              rgba(236, 234, 231, 0.50) 100%
            ),
            url('/images/hero-hollywood-bg.png');
          background-position: center, center, center 45%;
          background-size: 100% 100%, 100% 100%, cover;
          background-repeat: no-repeat;
        }

        /* Note: .zh-frame intentionally avoids z-index and transform so it never traps mix-blend-mode: difference */
        .zh-frame {
          position: static;
        }

        .zh-ui {
          position: relative;
          z-index: 4;
          display: flex;
          flex-direction: column;
          align-items: flex-start;
        }

        .zh-label-row {
          display: flex;
          align-items: center;
          gap: calc(10 * var(--s));
          margin-bottom: calc(6 * var(--s));
        }

        .zh-star {
          width: max(20px, calc(24 * var(--s)));
          height: max(20px, calc(24 * var(--s)));
          fill: #a92227;
          flex-shrink: 0;
        }

        .zh-label-text {
          font-weight: 700;
          text-transform: uppercase;
          color: #181514;
          font-size: max(11px, calc(13 * var(--s)));
          letter-spacing: 0.04em;
          line-height: 1;
        }

        @keyframes zh-label-blink {
          0% {
            opacity: 0;
          }
          100% {
            opacity: 0;
          }
        }

        .zh-btn {
          --cut: 11px;
          --bw: 1.5px;
          position: relative;
          display: inline-flex;
          align-items: center;
          justify-content: space-between;
          width: max(178px, calc(196 * var(--s)));
          height: max(44px, calc(48 * var(--s)));
          padding: 0 calc(18 * var(--s));
          background-color: #181514;
          text-decoration: none;
          font-weight: 700;
          text-transform: uppercase;
          font-size: max(11px, calc(12.5 * var(--s)));
          letter-spacing: 0.03em;
          clip-path: polygon(
            0 0,
            100% 0,
            100% calc(100% - var(--cut)),
            calc(100% - var(--cut)) 100%,
            0 100%
          );
          user-select: none;
          outline: none;
        }

        .zh-btn--solid {
          margin-top: calc(10 * var(--s));
          color: #eceae7;
        }

        .zh-btn--outline {
          margin-top: calc(14 * var(--s));
          color: #181514;
        }

        .zh-btn-plate {
          position: absolute;
          inset: var(--bw);
          z-index: 0;
          pointer-events: none;
          background-color: rgba(236, 234, 231, 0.95);
          --cut-in: calc(var(--cut) - var(--bw) * 0.45);
          clip-path: polygon(
            0 0,
            100% 0,
            100% calc(100% - var(--cut-in)),
            calc(100% - var(--cut-in)) 100%,
            0 100%
          );
        }

        .zh-btn::before {
          content: "";
          position: absolute;
          inset: 0;
          z-index: 1;
          pointer-events: none;
          background-image: linear-gradient(45deg, #a92227 50%, transparent 50.5%);
          background-size: 260% 260%;
          background-position: 100% 0;
          background-repeat: no-repeat;
          transition: background-position 0.13s linear;
        }

        .zh-btn:hover::before,
        .zh-btn:focus-visible::before {
          background-position: 0 100%;
          transition: background-position 0.05s linear;
        }

        .zh-btn-label,
        .zh-btn-arrow {
          position: relative;
          z-index: 2;
          transition: color 0.05s linear;
        }

        .zh-btn-arrow {
          width: max(18px, calc(20 * var(--s)));
          height: max(14px, calc(16 * var(--s)));
          flex-shrink: 0;
        }

        .zh-btn:hover,
        .zh-btn:focus-visible {
          color: #ffffff;
        }

        .zh-btn:hover .zh-btn-label,
        .zh-btn:focus-visible .zh-btn-label {
          color: #ffffff;
          animation: zh-label-blink 17ms steps(1) 1;
        }

        .zh-btn:hover .zh-btn-arrow,
        .zh-btn:focus-visible .zh-btn-arrow {
          color: #ffffff;
        }

        .zh-figure {
          position: absolute;
          left: 50%;
          transform: translateX(-50%);
          bottom: calc(var(--hlb) + 88 * var(--s));
          width: min(92vw, calc(520 * var(--s)));
          height: min(
            calc(max(100svh, 560px) - 245 * var(--s) - var(--hlb) - 90 * var(--s)),
            135vw
          );
          z-index: 2;
          pointer-events: none;
        }

        .zh-man-cutout {
          position: absolute;
          inset: 0;
          z-index: 1;
          background: url('/images/hero-hollywood-man.png') center bottom / contain no-repeat;
        }

        .zh-floor-shadow {
          position: absolute;
          left: 52%;
          bottom: -1.5%;
          z-index: 0;
          transform: translateX(-50%);
          width: 48%;
          height: 6.5%;
          border-radius: 9999px;
          background: radial-gradient(closest-side, rgba(24, 21, 20, 0.22), transparent);
          pointer-events: none;
        }

        .zh-h1 {
          position: absolute;
          inset: 0;
          z-index: 3;
          margin: 0;
          pointer-events: none;
          color: #ffffff;
          mix-blend-mode: difference;
          will-change: transform;
        }

        .zh-line {
          position: absolute;
          white-space: nowrap;
          will-change: transform;
        }

        .zh-line--1 {
          left: 0;
          right: 0;
          bottom: calc(var(--hlb) + 88 * var(--s));
          text-align: center;
          font-family: var(--font-archivo-black), system-ui, sans-serif;
          font-weight: 400;
          text-transform: uppercase;
          font-size: calc(58 * var(--s));
          line-height: 0.9;
          letter-spacing: -0.056em;
        }

        .zh-line--2 {
          left: 0;
          right: 0;
          bottom: var(--hlb);
          text-align: center;
          font-family: var(--font-bodoni-italic), Georgia, serif;
          font-style: italic;
          font-weight: 600;
          text-transform: uppercase;
          font-size: calc(102 * var(--s));
          line-height: 0.86;
          letter-spacing: -0.06em;
        }

        @keyframes zh-ln-rise {
          0% {
            transform: translateY(0.085em);
          }
          100% {
            transform: translateY(0);
          }
        }

        @keyframes zh-sc-unfold {
          0% {
            transform: scaleY(0);
          }
          100% {
            transform: scaleY(1);
          }
        }

        @keyframes zh-dot-pop {
          0% {
            opacity: 0;
            transform: scale(0.4);
          }
          100% {
            opacity: 1;
            transform: scale(1);
          }
        }

        .zh-h1 .ln {
          display: inline-block;
          animation: zh-ln-rise 550ms ease-out backwards;
        }

        .zh-h1 .sc {
          display: inline-block;
          transform-origin: 50% 20%;
          animation: zh-sc-unfold 300ms cubic-bezier(0.22, 1, 0.36, 1) backwards;
        }

        .zh-line--2 .ln {
          animation-delay: 83ms;
        }

        .zh-line--2 .sc {
          animation-delay: 83ms;
        }

        .zh-h1 .dot {
          display: inline-block;
          transform-origin: 50% 75%;
          animation: zh-dot-pop 320ms cubic-bezier(0.22, 1, 0.36, 1) 150ms backwards;
        }

        /* Desktop Frame Layout */
        @media (min-width: 900px) and (min-height: 560px) and (min-aspect-ratio: 11/10) {
          .zh-hero {
            height: 100svh;
            min-height: 560px;
            padding: 0;
          }

          .zh-backdrop {
            background-image:
              linear-gradient(
                90deg,
                rgba(236, 234, 231, 0.48) 0%,
                rgba(236, 234, 231, 0.08) 32%,
                rgba(236, 234, 231, 0) 62%
              ),
              linear-gradient(
                180deg,
                rgba(236, 234, 231, 0.12) 0%,
                rgba(236, 234, 231, 0) 52%,
                rgba(236, 234, 231, 0.46) 100%
              ),
              url('/images/hero-hollywood-bg.png');
          }

          .zh-frame {
            --u: min(calc(var(--cw) / 1440), calc(100svh / 900));
            position: absolute;
            inset: 0;
            margin: auto;
            width: calc(1440 * var(--u));
            height: calc(900 * var(--u));
          }

          .zh-ui {
            position: absolute;
            left: calc(48 * var(--u));
            top: calc(300 * var(--u));
            width: calc(260 * var(--u));
            z-index: 4;
          }

          .zh-label-row {
            gap: calc(14 * var(--u));
            margin-bottom: calc(10 * var(--u));
          }

          .zh-star {
            width: calc(32 * var(--u));
            height: calc(32 * var(--u));
            margin-left: calc(-1 * var(--u));
          }

          .zh-label-text {
            font-size: max(11px, calc(15.5 * var(--u)));
            letter-spacing: 0.04em;
          }

          .zh-btn {
            --cut: calc(13 * var(--u));
            --bw: max(1.2px, calc(1.6 * var(--u)));
            width: calc(238 * var(--u));
            height: calc(60 * var(--u));
            padding: 0 calc(25 * var(--u));
            font-size: max(11px, calc(14.6 * var(--u)));
          }

          .zh-btn--solid {
            margin-top: calc(14 * var(--u));
          }

          .zh-btn--outline {
            margin-top: calc(24 * var(--u));
          }

          .zh-btn-arrow {
            width: calc(25 * var(--u));
            height: calc(20 * var(--u));
          }

          .zh-figure {
            position: absolute;
            left: calc(396 * var(--u));
            top: calc(64 * var(--u));
            bottom: auto;
            transform: none;
            width: calc(672 * var(--u));
            height: calc(836 * var(--u));
            z-index: 2;
          }

          .zh-line--1 {
            left: calc(14 * var(--u));
            right: auto;
            bottom: auto;
            top: calc(728 * var(--u));
            text-align: left;
            font-size: calc(158 * var(--u));
            line-height: 1;
            letter-spacing: -0.056em;
          }

          .zh-line--2 {
            right: calc(18 * var(--u));
            left: auto;
            bottom: auto;
            top: calc(726 * var(--u));
            text-align: right;
            font-size: calc(164 * var(--u));
            line-height: 1;
            letter-spacing: -0.06em;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .zh-btn::before,
          .zh-btn-label,
          .zh-btn-arrow {
            transition: none !important;
          }
          .zh-btn:hover .zh-btn-label,
          .zh-btn:focus-visible .zh-btn-label,
          .zh-h1 .ln,
          .zh-h1 .sc,
          .zh-h1 .dot {
            animation: none !important;
          }
        }
      `}</style>

      {/* Layer 0: Full-Bleed Silver-Screen Premiere Backdrop */}
      <div className="zh-backdrop" aria-hidden="true" />

      {/* Centered 1440×900 Proportional Frame (no stacking context) */}
      <div className="zh-frame">
        {/* Left UI Block: Crimson 4-Point Star + Label + Chamfered Action Buttons */}
        <div className="zh-ui">
          <div className="zh-label-row">
            <svg
              viewBox="0 0 24 24"
              aria-hidden="true"
              className="zh-star"
            >
              <path d="M12 0c.9 6.3 5.7 11.1 12 12-6.3.9-11.1 5.7-12 12-.9-6.3-5.7-11.1-12-12C6.3 11.1 11.1 6.3 12 0z" />
            </svg>
            <span className="zh-label-text">PREMIERE 01</span>
          </div>

          <a href="#try-the-look" className="zh-btn zh-btn--solid">
            <span className="zh-btn-label">TRY THE LOOK</span>
            <svg
              viewBox="0 0 25 20"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
              className="zh-btn-arrow"
            >
              <path d="M1 10h21M14 2l8 8-8 8" />
            </svg>
          </a>

          <a href="#the-rack" className="zh-btn zh-btn--outline">
            <span className="zh-btn-plate" aria-hidden="true" />
            <span className="zh-btn-label">THE RACK</span>
            <svg
              viewBox="0 0 25 20"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
              className="zh-btn-arrow"
            >
              <path d="M1 10h21M14 2l8 8-8 8" />
            </svg>
          </a>
        </div>

        {/* Leading-Man Bespoke Cutout + Grounding Floor Contact Shadow */}
        <div
          role="img"
          aria-label="Leading gentleman in bespoke dark charcoal 3-piece Zoooty suit with crimson silk tie"
          className="zh-figure"
        >
          <div className="zh-floor-shadow" aria-hidden="true" />
          <div className="zh-man-cutout" aria-hidden="true" />
        </div>

        {/* Giant Split Bottom-Anchored Difference-Blend Headline */}
        <h1 key={revealKey} ref={h1Ref} className="zh-h1">
          <span ref={line1Ref} className="zh-line zh-line--1">
            <span className="ln">
              <span className="sc">RULE THE</span>
            </span>
          </span>
          <span ref={line2Ref} className="zh-line zh-line--2">
            <span className="ln">
              <span className="sc">
                SCENE<span className="dot">.</span>
              </span>
            </span>
          </span>
        </h1>
      </div>
    </section>
  );
}
