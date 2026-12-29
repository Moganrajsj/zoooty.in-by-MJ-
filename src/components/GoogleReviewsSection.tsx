"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  BRAND,
  GOOGLE_RATING_DISTRIBUTION,
  GOOGLE_REVIEWS,
} from "@/data/zoooty";

const AUTO_ADVANCE_MS = 5000;
const SLIDE_DURATION_MS = 620;
const SLIDE_EASING = "cubic-bezier(0.22, 1, 0.36, 1)";
const GAP_PX = 20;

const ELIGIBLE_REVIEWS = GOOGLE_REVIEWS.filter((review) => review.rating >= 4);

const AVATAR_PALETTES = [
  { bg: "#fde8e9", text: "#9f1d28" },
  { bg: "#fef3c7", text: "#92400e" },
  { bg: "#e0f2fe", text: "#075985" },
  { bg: "#dcfce7", text: "#166534" },
] as const;

function GoogleGIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
      <path
        fill="#4285F4"
        d="M23.49 12.275c0-.85-.075-1.675-.215-2.475H12v4.69h6.45c-.28 1.495-1.125 2.76-2.395 3.61v2.995h3.875c2.265-2.085 3.56-5.16 3.56-8.82Z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.955-1.075 7.94-2.905l-3.875-2.995c-1.075.72-2.45 1.15-4.065 1.15-3.125 0-5.77-2.11-6.715-4.945H1.28v3.09C3.255 21.315 7.31 24 12 24Z"
      />
      <path
        fill="#FBBC05"
        d="M5.285 14.305A7.21 7.21 0 0 1 4.91 12c0-.8.135-1.58.375-2.305v-3.09H1.28A11.99 11.99 0 0 0 0 12c0 1.935.465 3.765 1.28 5.395l4.005-3.09Z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.76 0 3.345.605 4.59 1.795l3.44-3.44C17.95 1.19 15.235 0 12 0 7.31 0 3.255 2.685 1.28 6.605l4.005 3.09C6.23 6.86 8.875 4.75 12 4.75Z"
      />
    </svg>
  );
}

function StarSvg({
  fillPercent = 100,
  filledColor = "#FFC629",
  emptyColor = "#E2E4E9",
  className = "h-4 w-4",
}: {
  fillPercent?: number;
  filledColor?: string;
  emptyColor?: string;
  className?: string;
}) {
  const starPath =
    "M12 2.25l2.93 5.94 6.56.95-4.745 4.625 1.12 6.53L12 17.21l-5.865 3.085 1.12-6.53L2.51 9.14l6.56-.95L12 2.25z";

  if (fillPercent <= 0) {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
        <path d={starPath} fill={emptyColor} />
      </svg>
    );
  }

  if (fillPercent >= 100) {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
        <path d={starPath} fill={filledColor} />
      </svg>
    );
  }

  return (
    <span
      className={`relative inline-flex shrink-0 ${className}`}
      aria-hidden="true"
    >
      <svg viewBox="0 0 24 24" className="h-full w-full">
        <path d={starPath} fill={emptyColor} />
      </svg>
      <span
        className="absolute inset-y-0 left-0 overflow-hidden"
        style={{ width: `${fillPercent}%` }}
      >
        <svg viewBox="0 0 24 24" className={className}>
          <path d={starPath} fill={filledColor} />
        </svg>
      </span>
    </span>
  );
}

function getReviewerInitials(author: string): string {
  const words = (author.match(/[A-Za-z]+/g) ?? []).filter(
    (w) => w.toLowerCase() !== "dr"
  );
  if (words.length === 0) return "Z";
  if (words.length === 1) return words[0].slice(0, 1).toUpperCase();
  return `${words[0][0]}${words[1][0]}`.toUpperCase();
}

export default function GoogleReviewsSection() {
  const totalReviews = ELIGIBLE_REVIEWS.length;

  const sectionRef = useRef<HTMLElement | null>(null);
  const isSlidingRef = useRef(false);

  const [headIndex, setHeadIndex] = useState(0);
  const [isSliding, setIsSliding] = useState(false);
  const [visibleSlots, setVisibleSlots] = useState<1 | 2 | 3>(3);
  const [isInView, setIsInView] = useState(false);
  const [isPageVisible, setIsPageVisible] = useState(true);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  // Dynamically compute visibleSlots: < 768px -> 1, 768px–1279px -> 2, >= 1280px -> 3
  useEffect(() => {
    const resolveSlots = (): 1 | 2 | 3 => {
      const width = window.innerWidth;
      if (width < 768) return 1;
      if (width < 1280) return 2;
      return 3;
    };

    const handleViewportChange = () => {
      const nextSlots = resolveSlots();
      setVisibleSlots((prev) => {
        if (prev !== nextSlots) {
          isSlidingRef.current = false;
          setIsSliding(false);
        }
        return nextSlots;
      });
    };

    handleViewportChange();

    const mdQuery = window.matchMedia("(min-width: 768px)");
    const xlQuery = window.matchMedia("(min-width: 1280px)");

    mdQuery.addEventListener("change", handleViewportChange);
    xlQuery.addEventListener("change", handleViewportChange);
    window.addEventListener("resize", handleViewportChange, { passive: true });

    return () => {
      mdQuery.removeEventListener("change", handleViewportChange);
      xlQuery.removeEventListener("change", handleViewportChange);
      window.removeEventListener("resize", handleViewportChange);
    };
  }, []);

  // Respect prefers-reduced-motion: advance stepwise every 5s without sliding motion
  useEffect(() => {
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncMotionPreference = () => {
      const reduced = motionQuery.matches;
      setPrefersReducedMotion(reduced);
      if (reduced && isSlidingRef.current) {
        isSlidingRef.current = false;
        setIsSliding(false);
        setHeadIndex((prev) => (prev + 1) % totalReviews);
      }
    };

    syncMotionPreference();
    motionQuery.addEventListener("change", syncMotionPreference);
    return () => {
      motionQuery.removeEventListener("change", syncMotionPreference);
    };
  }, [totalReviews]);

  // Viewport-gated auto-advance: run timer ONLY when section#reviews is visible (>= 35%)
  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInView(entry.isIntersecting);
      },
      { threshold: 0.35 }
    );

    observer.observe(node);
    return () => {
      observer.disconnect();
    };
  }, []);

  // Pause timer when browser tab is backgrounded
  useEffect(() => {
    const handleVisibilityChange = () => {
      setIsPageVisible(document.visibilityState === "visible");
    };

    handleVisibilityChange();
    document.addEventListener("visibilitychange", handleVisibilityChange);
    return () => {
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, []);

  const completeSlide = useCallback(() => {
    if (!isSlidingRef.current) return;
    isSlidingRef.current = false;
    setIsSliding(false);
    setHeadIndex((prev) => (prev + 1) % totalReviews);
  }, [totalReviews]);

  // Failsafe slide completion in case transitionend is skipped by browser tab throttling
  useEffect(() => {
    if (!isSliding) return;
    const safetyTimer = window.setTimeout(() => {
      completeSlide();
    }, SLIDE_DURATION_MS + 40);

    return () => {
      window.clearTimeout(safetyTimer);
    };
  }, [isSliding, completeSlide]);

  const isAutoActive = isInView && isPageVisible && totalReviews > 1;

  // 5,000ms stationary dwell -> 1-card smooth glide (never paused on passive hover)
  useEffect(() => {
    if (!isAutoActive || isSliding) return;

    const dwellTimer = window.setTimeout(() => {
      if (prefersReducedMotion) {
        setHeadIndex((prev) => (prev + 1) % totalReviews);
        return;
      }
      isSlidingRef.current = true;
      setIsSliding(true);
    }, AUTO_ADVANCE_MS);

    return () => {
      window.clearTimeout(dwellTimer);
    };
  }, [isAutoActive, isSliding, headIndex, prefersReducedMotion, totalReviews]);

  const handleTrackTransitionEnd = (
    event: React.TransitionEvent<HTMLDivElement>
  ) => {
    if (event.target !== event.currentTarget) return;
    if (event.propertyName !== "transform") return;
    completeSlide();
  };

  // Render visibleSlots + 1 cards in the circular conveyor so 1 new unread card glides in smoothly
  const conveyorSlots = Array.from({ length: visibleSlots + 1 }, (_, offset) => {
    const reviewIndex = (headIndex + offset) % totalReviews;
    return {
      review: ELIGIBLE_REVIEWS[reviewIndex],
      reviewIndex,
      offset,
      isBufferCard: offset === visibleSlots,
    };
  });

  return (
    <section
      id="reviews"
      ref={sectionRef}
      className="bg-[#faf9f7] py-16 sm:py-20 px-4 sm:px-8 md:px-12"
    >
      <div className="mx-auto max-w-[1380px] rounded-[30px] bg-[#f3f2f0] border border-[#181514]/8 p-6 sm:p-9 lg:p-11 shadow-[0_18px_50px_rgba(24,21,20,0.04)]">
        {/* Top Header Bar — Clean Editorial Header (No Manual Arrows or Filter Pills) */}
        <div className="flex flex-col gap-3">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-[#fde8e9] px-3.5 py-1 text-[10.5px] font-bold tracking-[0.08em] text-[#c81e2b] uppercase">
              REVIEWS // GOOGLE FEEDBACK
            </span>

            <h2 className="mt-3 text-[clamp(1.85rem,3.3vw,2.65rem)] font-bold leading-[1.1] tracking-[-0.025em] text-[#141414]">
              What Our Customers Say
            </h2>

            <p className="mt-2 max-w-[560px] text-[13.5px] leading-relaxed text-[#6b6b70]">
              Hear from real customers who visit Zoooty at Monty Plaza, 5 Roads,
              Salem for bespoke tailoring, wedding suits, and suiting &amp;
              shirting materials.
            </p>
          </div>
        </div>

        {/* Combined Body Layout: Stacked above 2-up track below xl; 310px Left Card + 3-up Track on xl */}
        <div className="mt-8 grid grid-cols-1 gap-6 xl:grid-cols-[310px_minmax(0,1fr)] items-stretch">
          {/* Left Card — "Customer reviews" Star-Bar Summary Card */}
          <div className="rounded-2xl bg-white p-6 sm:p-7 shadow-[0_14px_36px_rgba(20,20,20,0.06)] ring-1 ring-black/[0.05] flex flex-col justify-between md:max-xl:grid md:max-xl:grid-cols-[248px_minmax(0,1fr)] md:max-xl:items-center md:max-xl:gap-x-8 md:max-xl:gap-y-5">
            <div className="flex flex-col items-center">
              <h3 className="text-[20px] font-bold tracking-[-0.015em] text-[#18191f] text-center">
                Customer reviews
              </h3>

              <div
                className="mt-3.5 inline-flex items-center gap-2.5 rounded-full bg-[#f5f6fa] px-4 py-2 border border-black/[0.04]"
                aria-label={`Rated ${BRAND.rating} out of 5 stars`}
              >
                <div className="flex items-center gap-0.5">
                  <StarSvg
                    fillPercent={100}
                    filledColor="#FFC629"
                    emptyColor="#DCE0E9"
                    className="h-4 w-4"
                  />
                  <StarSvg
                    fillPercent={100}
                    filledColor="#FFC629"
                    emptyColor="#DCE0E9"
                    className="h-4 w-4"
                  />
                  <StarSvg
                    fillPercent={100}
                    filledColor="#FFC629"
                    emptyColor="#DCE0E9"
                    className="h-4 w-4"
                  />
                  <StarSvg
                    fillPercent={100}
                    filledColor="#FFC629"
                    emptyColor="#DCE0E9"
                    className="h-4 w-4"
                  />
                  <StarSvg
                    fillPercent={40}
                    filledColor="#FFC629"
                    emptyColor="#DCE0E9"
                    className="h-4 w-4"
                  />
                </div>
                <span className="text-[12.5px] font-semibold text-[#18191f]">
                  {BRAND.rating} out of 5
                </span>
              </div>

              <p className="mt-2 text-center text-[12.5px] text-[#5e626e]">
                {BRAND.reviewCount} customer ratings
              </p>
            </div>

            {/* 5-row Star Distribution Progress Bars (Static Non-Button Labels) */}
            <div className="mt-6 space-y-3 md:max-xl:mt-0 xl:mt-6">
              {GOOGLE_RATING_DISTRIBUTION.map((tier) => (
                <div key={tier.stars} className="flex items-center gap-3">
                  <span className="w-11 shrink-0 text-left text-[12.5px] font-medium text-[#2b59c3]">
                    {tier.stars} star
                  </span>

                  <div
                    className="h-2.5 flex-1 overflow-hidden rounded-full bg-[#f1f4f9]"
                    role="progressbar"
                    aria-valuenow={tier.percentage}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-label={`${tier.stars} star ratings: ${tier.percentage}%`}
                  >
                    <div
                      className="h-full rounded-full bg-[#FFC629]"
                      style={{ width: `${tier.percentage}%` }}
                    />
                  </div>

                  <span className="w-9 shrink-0 text-right text-[12.5px] font-semibold tabular-nums text-[#23262f]">
                    {tier.percentage}%
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-6 pt-4 border-t border-gray-100 flex flex-col items-center gap-1.5 md:max-xl:col-span-2 md:max-xl:mt-0 md:max-xl:flex-row md:max-xl:justify-between">
              <a
                href={BRAND.googleReviewsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-[#2b59c3] hover:text-[#a92227] transition"
              >
                <GoogleGIcon className="h-3.5 w-3.5 shrink-0" />
                <span>Verified on Google Reviews ↗</span>
              </a>
              <span className="text-[11.5px] text-[#7a7e8a]">
                Showing 4.0★ &amp; 5.0★ reviews
              </span>
            </div>
          </div>

          {/* Right Area — Locked-Height Seamless FIFO Review Conveyor (Zero CLS) */}
          <div className="min-w-0 flex flex-col justify-between gap-4">
            {/* Fixed-height Track Viewport: 0px vertical delta across all 12 reviews */}
            <div
              className="relative w-full overflow-hidden h-[424px] md:h-[404px] xl:h-[428px]"
              aria-roledescription="carousel"
              aria-label="Verified customer reviews from Google"
            >
              <div
                onTransitionEnd={handleTrackTransitionEnd}
                className="flex h-full w-full py-1"
                style={{
                  gap: `${GAP_PX}px`,
                  transform: isSliding
                    ? `translate3d(calc(-1 * (100% + ${GAP_PX}px) / ${visibleSlots}), 0, 0)`
                    : "translate3d(0, 0, 0)",
                  transition: isSliding
                    ? `transform ${SLIDE_DURATION_MS}ms ${SLIDE_EASING}`
                    : "none",
                  willChange: isInView ? "transform" : "auto",
                }}
              >
                {conveyorSlots.map(
                  ({ review, reviewIndex, offset, isBufferCard }) => {
                    const palette =
                      AVATAR_PALETTES[reviewIndex % AVATAR_PALETTES.length];
                    const cardKey =
                      totalReviews > visibleSlots
                        ? review.id
                        : `${review.id}-${offset}`;

                    return (
                      <div
                        key={cardKey}
                        aria-hidden={isBufferCard || undefined}
                        className="h-full shrink-0 w-full md:w-[calc((100%-20px)/2)] xl:w-[calc((100%-40px)/3)] rounded-2xl p-[1.25px] bg-gradient-to-b from-[#c81e2b]/40 via-[#c81e2b]/12 to-white shadow-[0_6px_20px_rgba(17,17,17,0.04)] transition-colors duration-200 motion-reduce:transition-none hover:from-[#a92227]/65 hover:via-[#a92227]/22"
                        style={{
                          opacity:
                            isBufferCard && !isSliding && !prefersReducedMotion
                              ? 0.72
                              : 1,
                          transition:
                            isBufferCard && isSliding && !prefersReducedMotion
                              ? `opacity ${SLIDE_DURATION_MS}ms ${SLIDE_EASING}`
                              : undefined,
                        }}
                      >
                        <article className="h-full rounded-[15px] bg-white p-5 sm:p-6 xl:p-5 flex flex-col overflow-hidden">
                          {/* 1) Author Header */}
                          <div className="shrink-0 flex items-start justify-between gap-2.5">
                            <div className="flex items-center gap-3 min-w-0">
                              <div
                                className="h-10 w-10 shrink-0 rounded-full flex items-center justify-center text-[12.5px] font-bold tracking-[0.03em]"
                                style={{
                                  backgroundColor: palette.bg,
                                  color: palette.text,
                                }}
                              >
                                {getReviewerInitials(review.author)}
                              </div>
                              <div className="min-w-0">
                                <h3 className="truncate text-[14.5px] font-bold text-[#141414] leading-snug">
                                  {review.author}
                                </h3>
                                <p className="truncate text-[11.5px] text-[#76767c]">
                                  {review.roleOrBadge
                                    ? `${review.roleOrBadge} — `
                                    : ""}
                                  {review.time}
                                </p>
                              </div>
                            </div>

                            <a
                              href={BRAND.googleReviewsUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              tabIndex={isBufferCard ? -1 : undefined}
                              aria-label={`Open ${review.author}'s review on Google`}
                              title="Verified review on Google"
                              className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#f7f7f8] ring-1 ring-black/[0.05] transition hover:bg-white hover:ring-[#a92227]/35"
                            >
                              <GoogleGIcon className="h-3.5 w-3.5" />
                            </a>
                          </div>

                          {/* 2) Star Rating Row */}
                          <div className="mt-3 shrink-0 flex items-center gap-2">
                            <div
                              className="flex items-center gap-0.5"
                              aria-label={`${review.rating} out of 5 stars`}
                            >
                              {[0, 1, 2, 3, 4].map((starIdx) => (
                                <StarSvg
                                  key={starIdx}
                                  fillPercent={
                                    starIdx < review.rating ? 100 : 0
                                  }
                                  filledColor="#F5B942"
                                  emptyColor="#E2E4E9"
                                  className="h-4 w-4"
                                />
                              ))}
                            </div>
                            <span className="text-[12.5px] font-bold text-[#141414]">
                              {review.rating}.0 Stars
                            </span>
                          </div>

                          {/* 3) Dashed Horizontal Divider */}
                          <div className="my-3 shrink-0 border-t border-dashed border-[#dcdce2]" />

                          {/* 4) Verbatim Review Quote (Fixed-Height Container with Zoom Overflow Safeguard) */}
                          <div className="min-h-0 flex-1 overflow-y-auto no-scrollbar space-y-2">
                            {review.text
                              .split(/\n{2,}/)
                              .map((paragraph, pIdx) => (
                                <p
                                  key={pIdx}
                                  className="text-[12.5px] sm:text-[13px] xl:text-[12.5px] 2xl:text-[13px] leading-[1.54] text-[#5c5c63] whitespace-pre-line"
                                >
                                  {paragraph}
                                </p>
                              ))}
                          </div>
                        </article>
                      </div>
                    );
                  }
                )}
              </div>
            </div>

            {/* Locked-Height Google Reviews Link Footer */}
            <div className="min-h-[28px] flex items-center justify-end pt-1">
              <a
                href={BRAND.googleReviewsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 shrink-0 text-[12.5px] font-semibold text-[#141414] transition hover:text-[#a92227]"
              >
                <GoogleGIcon className="h-3.5 w-3.5 shrink-0" />
                <span>Read all {BRAND.reviewCount} reviews on Google ↗</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
