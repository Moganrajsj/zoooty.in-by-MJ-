"use client";

import React, { useState, useEffect } from "react";
import { Heart, ShoppingBag, ArrowUpRight, Menu, X } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { triggerLogoRevealReplay } from "@/components/LogoRevealIntro";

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
            ? "border-white/18 bg-[#181514]/92 shadow-[0_14px_40px_rgba(0,0,0,0.32)] backdrop-blur-xl"
            : "border-white/18 bg-[#231e1d]/75 shadow-[0_8px_30px_rgba(0,0,0,0.24)] backdrop-blur-md"
        }`}
      >
        {/* Official Zoooty Brand Logo (click at top replays bespoke reveal) */}
        <a
          href="#home"
          onClick={(e) => {
            if (typeof window !== "undefined" && window.scrollY < 32) {
              e.preventDefault();
              triggerLogoRevealReplay();
            }
          }}
          title="Zoooty — Mens Tailor in Salem (click at top to replay logo reveal)"
          className="flex items-center shrink-0 rounded-full px-1 py-0.5 transition-transform duration-200 hover:scale-[1.02] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#a92227]"
        >
          <img
            src="/images/logo/zoooty-logo-light.png"
            alt="Zoooty — Mens Tailor in Salem"
            className="h-9 w-auto sm:h-10 object-contain drop-shadow-[0_2px_8px_rgba(0,0,0,0.32)]"
          />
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
                    ? "bg-[#a92227] text-white font-semibold shadow-sm"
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
            className="relative flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-white/5 text-white transition hover:border-white/45 hover:bg-white/12 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#a92227]"
          >
            <Heart className="h-4 w-4" strokeWidth={1.8} />
            {wishlist.length > 0 && (
              <span className="absolute -top-1 -right-1 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#a92227] px-1 text-[10px] font-bold text-white shadow-sm">
                {wishlist.length}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={openBag}
            aria-label={`Open shopping bag (${cartCount} items)`}
            className="relative flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-white/5 text-white transition hover:border-white/45 hover:bg-white/12 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#a92227]"
          >
            <ShoppingBag className="h-4 w-4" strokeWidth={1.8} />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#a92227] px-1 text-[10px] font-bold text-white shadow-sm">
                {cartCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => openStoreModal("Showroom Visit")}
            className="hidden sm:inline-flex items-center gap-2 rounded-full border border-white/20 bg-[#a92227] pl-4 pr-1.5 py-1.5 text-[12.5px] font-semibold text-white shadow-md transition hover:bg-[#c4282e]"
          >
            <span>Visit the Store</span>
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white text-[#a92227]">
              <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2.4} />
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle navigation menu"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-white/5 text-white transition hover:bg-white/12 lg:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div className="pointer-events-auto mx-auto mt-2 max-w-[420px] rounded-3xl border border-white/18 bg-[#181514]/96 p-4 shadow-2xl backdrop-blur-xl lg:hidden">
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className={`rounded-2xl px-4 py-2.5 text-sm font-medium transition ${
                  activeId === link.href
                    ? "bg-[#a92227] text-white font-semibold"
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
              className="mt-2 flex items-center justify-center gap-2 rounded-full border border-white/18 bg-[#a92227] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#c4282e]"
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
