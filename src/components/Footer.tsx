"use client";

import React from "react";
import { RotateCcw } from "lucide-react";
import { BRAND } from "@/data/zoooty";
import { triggerLogoRevealReplay } from "@/components/LogoRevealIntro";

export default function Footer() {
  return (
    <footer className="bg-[#181514] text-white border-t border-white/12">
      <div className="mx-auto max-w-[1360px] px-5 py-16 sm:px-10 md:px-14">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-[1.5fr_1fr_1fr_1.2fr]">
          <div>
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                triggerLogoRevealReplay();
              }}
              className="inline-block focus:outline-none focus-visible:ring-2 focus-visible:ring-[#a92227] rounded-lg"
            >
              <img
                src="/images/logo/zoooty-logo-light.png"
                alt="Zoooty — Mens Tailor in Salem"
                className="h-14 sm:h-16 w-auto object-contain"
              />
            </a>
            <p className="mt-4 max-w-xs text-[13.5px] leading-relaxed text-white/70">
              {BRAND.tagline}. Crafting bespoke wedding suits, formal court suits,
              Jodhpuri bandhgalas, sherwanis, and daily essentials in Salem.
            </p>
            <button
              type="button"
              onClick={triggerLogoRevealReplay}
              className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-white/20 px-3.5 py-1.5 text-[11.5px] font-medium text-white/80 transition hover:border-[#a92227] hover:bg-[#a92227]/15 hover:text-white"
            >
              <RotateCcw className="h-3 w-3" />
              <span>Replay logo reveal</span>
            </button>
          </div>

          <div>
            <h4 className="text-[11px] font-bold tracking-[0.2em] text-[#e0343a] uppercase">
              Explore
            </h4>
            <ul className="mt-4 space-y-2.5 text-[13.5px] text-white/78">
              <li><a href="#archive" className="hover:text-white transition">The Archive</a></li>
              <li><a href="#try-the-look" className="hover:text-white transition">Try the Look</a></li>
              <li><a href="#pick-a-cut" className="hover:text-white transition">Pick a Cut</a></li>
              <li><a href="#the-rack" className="hover:text-white transition">The Rack</a></li>
              <li><a href="#groom" className="hover:text-white transition">Groom Collection</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-[11px] font-bold tracking-[0.2em] text-[#e0343a] uppercase">
              Garments
            </h4>
            <ul className="mt-4 space-y-2.5 text-[13.5px] text-white/78">
              <li>Wedding & Tuxedo Suits</li>
              <li>Formal Court Suits</li>
              <li>Jodhpuri Bandhgalas</li>
              <li>Sherwanis & Indo-Western</li>
              <li>Blazers, Shirts & Trousers</li>
            </ul>
          </div>

          <div>
            <h4 className="text-[11px] font-bold tracking-[0.2em] text-[#e0343a] uppercase">
              Salem Showroom
            </h4>
            <p className="mt-4 text-[13.5px] leading-relaxed text-white/80">
              {BRAND.primaryAddress}, {BRAND.landmark}, {BRAND.cityStatePin}
            </p>
            <p className="mt-2 text-[13px] text-white/70">{BRAND.hours}</p>
            <p className="mt-2 text-[13.5px] font-semibold text-[#e0343a]">
              {BRAND.phones[0]}
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              {BRAND.socials.map((s) => (
                <a
                  key={s.label}
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border border-white/18 px-3 py-1 text-[11.5px] text-white/85 transition hover:border-[#a92227] hover:bg-[#a92227] hover:text-white"
                >
                  {s.label}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/12 pt-6 text-[12px] text-white/55 sm:flex-row">
          <p>© {new Date().getFullYear()} {BRAND.name} Men&apos;s Tailoring, Salem. All rights reserved.</p>
          <p>
            Official site:{" "}
            <a
              href={BRAND.website}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-white underline-offset-4 hover:text-[#e0343a] hover:underline transition"
            >
              zoooty.in
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
