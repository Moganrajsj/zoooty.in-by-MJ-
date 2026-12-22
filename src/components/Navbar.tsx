"use client";

import React, { useState, useEffect } from "react";
import { Heart, ShoppingBag, ArrowUpRight, Menu, X } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { BRAND } from "@/data/zoooty";

const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "Try the Look", href: "#try-the-look" },
  { label: "Pick a Cut", href: "#pick-a-cut" },
  { label: "The Rack", href: "#the-rack" },
  { label: "The Atelier", href: "#the-atelier" },
  { label: "Groom", href: "#groom" },
  { label: "Our Craft", href: "#our-craft" },
];

export default function Navbar() {
  const { cartCount, wishlist, openBag, openWishlist, openStoreModal } = useStore();
  const [activeId, setActiveId] = useState("#home");
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 48);
      const ids = NAV_LINKS.map((l) => l.href.slice(1));
      let current = "home";
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 120) current = id;
        }
      }
      setActiveId(`#${current}`);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-4 pointer-events-none">
      <nav
        aria-label="Primary"
        className={`pointer-events-auto mx-auto flex max-w-[1280px] items-center justify-between gap-3 rounded-full border px-4 py-2 transition-all duration-300 sm:px-6 sm:py-2.5 ${
          scrolled
            ? "border-[#c89d4c]/45 bg-[#201215]/92 shadow-[0_14px_40px_rgba(0,0,0,0.28)] backdrop-blur-xl"
            : "border-[#c89d4c]/55 bg-[#241614]/65 shadow-[0_8px_30px_rgba(0,0,0,0.22)] backdrop-blur-md"
        }`}
      >
        {/* Brand Wordmark */}
        <a
          href="#home"
          className="flex items-center gap-2.5 shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#c89d4c] rounded-full"
        >
          <span className="flex flex-col items-center leading-none">
            {/* Minimal bespoke lapel/crest mark */}
            <svg
              width="20"
              height="12"
              viewBox="0 0 24 14"
              fill="none"
              className="mb-0.5 text-[#e2c580]"
              aria-hidden="true"
            >
              <path
                d="M12 1L5 12L12 9L19 12L12 1Z"
                stroke="currentColor"
                strokeWidth="1.2"
                strokeLinejoin="round"
              />
              <circle cx="12" cy="12" r="1" fill="currentColor" />
            </svg>
            <span className="font-wordmark text-[19px] sm:text-[21px] font-semibold tracking-[0.22em] text-white">
              {BRAND.name}
            </span>
            <span className="text-[7px] sm:text-[7.5px] font-medium tracking-[0.28em] text-[#e2c580]/90 uppercase mt-0.5">
              {BRAND.wordmarkSubtitle}
            </span>
          </span>
        </a>

        {/* Desktop Nav Links */}
        <div className="hidden lg:flex items-center gap-1">
          {NAV_LINKS.map((link) => {
            const isActive = activeId === link.href;
            return (
              <a
                key={link.href}
                href={link.href}
                className={`rounded-full px-3.5 py-1.5 text-[13px] font-medium transition-all duration-200 whitespace-nowrap ${
                  isActive
                    ? "bg-gradient-to-r from-[#d4aa58] to-[#b88635] text-[#1a0f0c] font-semibold shadow-sm"
                    : "text-white/88 hover:text-white hover:bg-white/10"
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={openWishlist}
            aria-label={`Open wishlist (${wishlist.length} saved)`}
            className="relative flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-white/5 text-white transition hover:border-[#c89d4c] hover:bg-white/15 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#c89d4c]"
          >
            <Heart className="h-4 w-4" strokeWidth={1.8} />
            {wishlist.length > 0 && (
              <span className="absolute -top-1 -right-1 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#c89d4c] px-1 text-[10px] font-bold text-[#1a0f0c]">
                {wishlist.length}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={openBag}
            aria-label={`Open shopping bag (${cartCount} items)`}
            className="relative flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-white/5 text-white transition hover:border-[#c89d4c] hover:bg-white/15 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#c89d4c]"
          >
            <ShoppingBag className="h-4 w-4" strokeWidth={1.8} />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#c89d4c] px-1 text-[10px] font-bold text-[#1a0f0c]">
                {cartCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => openStoreModal("Showroom Visit")}
            className="hidden sm:inline-flex items-center gap-2 rounded-full border border-[#c89d4c]/60 bg-[#6b1422] pl-4 pr-1.5 py-1.5 text-[12.5px] font-semibold text-white shadow-md transition hover:bg-[#821b2c]"
          >
            <span>Visit the Store</span>
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white text-[#5e1320]">
              <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2.4} />
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle navigation menu"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-white/5 text-white lg:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div className="pointer-events-auto mx-auto mt-2 max-w-[420px] rounded-3xl border border-[#c89d4c]/40 bg-[#201215]/96 p-4 shadow-2xl backdrop-blur-xl lg:hidden">
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className={`rounded-2xl px-4 py-2.5 text-sm font-medium transition ${
                  activeId === link.href
                    ? "bg-[#c89d4c] text-[#1a0f0c] font-semibold"
                    : "text-white/90 hover:bg-white/10"
                }`}
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                openStoreModal("Showroom Visit");
              }}
              className="mt-2 flex items-center justify-center gap-2 rounded-full bg-[#6b1422] border border-[#c89d4c]/50 px-5 py-2.5 text-sm font-semibold text-white"
            >
              <span>Visit the Store</span>
              <ArrowUpRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
