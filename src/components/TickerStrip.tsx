"use client";

import React from "react";
import { TICKER_ITEMS } from "@/data/zoooty";

export default function TickerStrip() {
  const repeated = [...TICKER_ITEMS, ...TICKER_ITEMS];
  return (
    <div
      className="relative w-full overflow-hidden border-y border-[#c89d4c]/25 bg-[#2a0a10] py-3 text-white select-none"
      aria-label="Collection highlights"
    >
      <div className="animate-marquee flex items-center">
        {repeated.map((item, idx) => (
          <div key={`${item.tag}-${idx}`} className="flex items-center shrink-0">
            <span className="text-[11px] font-bold tracking-[0.2em] text-[#e2c580] uppercase">
              {item.tag}
            </span>
            <span className="ml-2.5 text-[12px] font-medium text-white/88">
              {item.text}
            </span>
            <span
              className="mx-6 inline-block h-1.5 w-1.5 rotate-45 bg-[#c89d4c]"
              aria-hidden="true"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
