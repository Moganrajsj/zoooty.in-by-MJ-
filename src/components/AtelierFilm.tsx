"use client";

import React, { useState, useEffect } from "react";
import { ArrowUpRight, Volume2, VolumeX, Play, Pause } from "lucide-react";
import { ATELIER_FRAMES, ATELIER_LEFT_COLUMN, ATELIER_RIGHT_COLUMN } from "@/data/zoooty";

export default function AtelierFilm() {
  const [frameIndex, setFrameIndex] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [soundOn, setSoundOn] = useState(false);

  useEffect(() => {
    if (!playing) return;
    const timer = setInterval(() => {
      setFrameIndex((i) => (i + 1) % ATELIER_FRAMES.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [playing]);

  const currentFrame = ATELIER_FRAMES[frameIndex];

  return (
    <section
      id="the-atelier"
      className="relative w-full overflow-hidden border-t border-black/5 bg-white py-16 sm:py-24"
    >
      <div className="relative mx-auto flex max-w-[1440px] items-center justify-center gap-6 px-4 sm:px-8">
        {/* Left Scrolling Photo Column */}
        <div className="relative hidden h-[560px] w-[200px] shrink-0 overflow-hidden lg:block xl:w-[230px]">
          <div className="animate-col-up flex flex-col gap-5">
            {[...ATELIER_LEFT_COLUMN, ...ATELIER_LEFT_COLUMN].map((src, idx) => (
              <div
                key={`left-${idx}`}
                className="aspect-[3/3.6] w-full overflow-hidden rounded-2xl bg-[#f4f2ef] shadow-sm"
              >
                <img
                  src={src}
                  alt="Zoooty tailoring editorial"
                  className="h-full w-full object-cover object-top"
                />
              </div>
            ))}
          </div>
          {/* Soft top/bottom fade to pure white */}
          <div className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-white via-white/80 to-transparent" />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-white via-white/80 to-transparent" />
        </div>

        {/* Center Film Frame */}
        <div className="flex flex-1 max-w-[780px] flex-col items-center">
          <div className="mb-3 flex items-center gap-3 text-[11px] font-semibold tracking-[0.22em] text-[#5c5654] uppercase">
            <span className="inline-block h-[1px] w-7 bg-[#a92227]" />
            <span>THE ATELIER FILM</span>
          </div>
          <h2 className="mb-7 text-center text-[clamp(2.3rem,4.6vw,3.6rem)] font-bold leading-[1.06] tracking-[-0.03em] text-[#161412]">
            Feel the <span className="text-gradient-brand">fit</span>
          </h2>

          {/* Tailored Border with Crimson Corner Brackets */}
          <div className="relative w-full p-3 sm:p-4">
            {/* Outer hairline frame */}
            <div className="pointer-events-none absolute inset-1.5 rounded-2xl border border-[#231e1d]/20" />
            {/* Crimson Corner Brackets */}
            <span className="pointer-events-none absolute top-0 left-0 h-6 w-6 border-t-[1.5px] border-l-[1.5px] border-[#a92227]" />
            <span className="pointer-events-none absolute top-0 right-0 h-6 w-6 border-t-[1.5px] border-r-[1.5px] border-[#a92227]" />
            <span className="pointer-events-none absolute bottom-0 left-0 h-6 w-6 border-b-[1.5px] border-l-[1.5px] border-[#a92227]" />
            <span className="pointer-events-none absolute bottom-0 right-0 h-6 w-6 border-b-[1.5px] border-r-[1.5px] border-[#a92227]" />

            {/* 16:9 Motion Film Showcase */}
            <div className="relative aspect-video w-full overflow-hidden rounded-xl bg-[#181514] shadow-[0_24px_60px_rgba(35,30,29,0.2)]">
              <img
                key={currentFrame.image}
                src={currentFrame.image}
                alt={currentFrame.caption}
                className={`h-full w-full object-cover object-[50%_18%] transition-opacity duration-700 ${
                  playing ? "animate-kenburns" : ""
                }`}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-black/10" />

              {/* Chapter Caption Top Left */}
              <div className="absolute top-4 left-4 rounded-full bg-black/50 px-3.5 py-1 text-[10.5px] font-semibold tracking-[0.16em] text-white/95 uppercase backdrop-blur-md">
                {currentFrame.chapter} · {currentFrame.caption}
              </div>

              {/* Controls Bottom Center */}
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setPlaying((p) => !p)}
                  aria-label={playing ? "Pause film" : "Play film"}
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-white/30 bg-black/50 text-white backdrop-blur-md transition hover:bg-black/75"
                >
                  {playing ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5 ml-0.5" />}
                </button>
                <button
                  type="button"
                  onClick={() => setSoundOn((s) => !s)}
                  className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-black/50 px-4 py-1.5 text-[10.5px] font-bold tracking-[0.16em] text-white uppercase backdrop-blur-md transition hover:bg-black/75"
                >
                  {soundOn ? (
                    <>
                      <Volume2 className="h-3.5 w-3.5 text-[#e0343a]" />
                      <span>Ambient On</span>
                    </>
                  ) : (
                    <>
                      <VolumeX className="h-3.5 w-3.5" />
                      <span>Sound Off</span>
                    </>
                  )}
                </button>
              </div>

              {/* Frame Dots */}
              <div className="absolute bottom-4 right-4 hidden sm:flex items-center gap-1.5">
                {ATELIER_FRAMES.map((f, i) => (
                  <button
                    key={f.chapter}
                    type="button"
                    onClick={() => setFrameIndex(i)}
                    aria-label={`Jump to chapter ${i + 1}`}
                    className={`h-1.5 rounded-full transition-all ${
                      i === frameIndex ? "w-6 bg-[#e0343a]" : "w-1.5 bg-white/50 hover:bg-white/80"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>

          <a
            href="#groom"
            className="group mt-7 inline-flex items-center gap-3 rounded-full bg-[#a92227] pl-7 pr-2 py-2.5 text-[14px] font-semibold text-white shadow-[0_14px_34px_rgba(169,34,39,0.28)] transition hover:bg-[#c4282e]"
          >
            <span>Explore the Collection</span>
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#a92227] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
              <ArrowUpRight className="h-4 w-4" strokeWidth={2.4} />
            </span>
          </a>
        </div>

        {/* Right Scrolling Photo Column */}
        <div className="relative hidden h-[560px] w-[200px] shrink-0 overflow-hidden lg:block xl:w-[230px]">
          <div className="animate-col-down flex flex-col gap-5">
            {[...ATELIER_RIGHT_COLUMN, ...ATELIER_RIGHT_COLUMN].map((src, idx) => (
              <div
                key={`right-${idx}`}
                className="aspect-[3/3.6] w-full overflow-hidden rounded-2xl bg-[#f4f2ef] shadow-sm"
              >
                <img
                  src={src}
                  alt="Zoooty bespoke look"
                  className="h-full w-full object-cover object-top"
                />
              </div>
            ))}
          </div>
          <div className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-white via-white/80 to-transparent" />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-white via-white/80 to-transparent" />
        </div>
      </div>
    </section>
  );
}
