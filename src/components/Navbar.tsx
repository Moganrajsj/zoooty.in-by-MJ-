"use client";

import React, { useState, useEffect, useRef, useMemo } from "react";
import { RACK_PRODUCTS } from "@/data/zoooty";
import {
  SUIT_LEFT_PATH,
  SUIT_RIGHT_PATH,
  TIE_PATH,
} from "@/data/zoootyLogoPaths";
import { useStore, formatINR } from "@/context/StoreContext";
import { triggerLogoRevealReplay } from "@/components/LogoRevealIntro";

const NAV_LINKS = [
  { label: "Shop", href: "#the-rack" },
  { label: "Collection", href: "#pick-a-cut" },
  { label: "Try Look", href: "#try-the-look" },
  { label: "Atelier", href: "#the-atelier" },
  { label: "Groom", href: "#groom" },
  { label: "About", href: "#our-craft" },
];

const TRACKED_SECTIONS = [
  "home",
  "archive",
  "try-the-look",
  "pick-a-cut",
  "the-rack",
  "the-atelier",
  "reels",
  "groom",
  "our-craft",
  "bespoke-journey",
];

export default function Navbar() {
  const {
    cartCount,
    wishlist,
    openBag,
    openWishlist,
    openStoreModal,
    setActiveRackFilter,
  } = useStore();

  const shellRef = useRef<HTMLDivElement | null>(null);
  const searchInputRef = useRef<HTMLInputElement | null>(null);

  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState("#home");
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const syncViewportAndScroll = () => {
      const cw =
        document.documentElement.clientWidth || window.innerWidth || 1440;
      if (shellRef.current) {
        shellRef.current.style.setProperty("--cw", `${cw}px`);
      }

      setScrolled(window.scrollY > 8);

      let current = "home";
      for (const id of TRACKED_SECTIONS) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 120) current = id;
        }
      }
      if (current === "reels") current = "the-atelier";
      if (current === "bespoke-journey") current = "our-craft";
      if (current === "archive") current = "pick-a-cut";
      setActiveId(`#${current}`);
    };

    window.addEventListener("scroll", syncViewportAndScroll, { passive: true });
    window.addEventListener("resize", syncViewportAndScroll);
    syncViewportAndScroll();

    return () => {
      window.removeEventListener("scroll", syncViewportAndScroll);
      window.removeEventListener("resize", syncViewportAndScroll);
    };
  }, []);

  useEffect(() => {
    if (searchOpen) {
      window.setTimeout(() => searchInputRef.current?.focus(), 40);
    }
  }, [searchOpen]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSearchOpen(false);
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return RACK_PRODUCTS.slice(0, 4);
    return RACK_PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.subtitle.toLowerCase().includes(q) ||
        p.fabric.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q)
    ).slice(0, 5);
  }, [searchQuery]);

  return (
    <div ref={shellRef} className="zn-shell">
      <style>{`
        .zn-shell {
          --cw: 100vw;
          --s: min(calc(var(--cw) / 390), 1.6px, calc(max(100svh, 560px) / 600));
          --n: clamp(0.78px, calc(var(--cw) / 1440), 1.25px);
        }

        .zn-nav {
          position: fixed;
          left: 0;
          right: 0;
          top: 0;
          height: 56px;
          padding: 0 calc(20 * var(--s));
          z-index: 50;
          display: flex;
          align-items: center;
          color: #151919;
          background: #eceae7;
          font-family: var(--font-archivo), system-ui, sans-serif;
          box-shadow: 0 1px 0 rgba(21, 25, 25, 0);
          transition: box-shadow 0.3s ease;
        }

        .zn-nav.fill {
          box-shadow: 0 1px 0 rgba(21, 25, 25, 0.14);
        }

        .zn-logo {
          display: inline-flex;
          align-items: center;
          gap: calc(9 * var(--n));
          font-family: var(--font-archivo-black), var(--font-archivo), sans-serif;
          font-weight: 400;
          text-transform: uppercase;
          font-size: max(20px, calc(22 * var(--s)));
          letter-spacing: -0.01em;
          line-height: 1;
          padding: 5px 0;
          color: #151919;
          text-decoration: none;
        }

        .zn-logo-mark {
          width: max(20px, calc(24 * var(--n)));
          height: auto;
          flex-shrink: 0;
        }

        .zn-links {
          display: none;
          position: absolute;
          left: clamp(205px, calc(var(--cw) * 0.3132), 564px);
          top: 0;
          height: 100%;
          align-items: center;
          gap: clamp(16px, calc(var(--cw) * 0.029), 44px);
        }

        .zn-links a {
          position: relative;
          text-transform: uppercase;
          font-weight: 700;
          font-size: max(11px, calc(15 * var(--n)));
          letter-spacing: 0.005em;
          line-height: 1;
          padding: 8px 0;
          color: #151919;
          text-decoration: none;
          white-space: nowrap;
          transition: color 0.18s ease;
        }

        .zn-links a:hover,
        .zn-links a:focus-visible {
          color: #a92227;
        }

        .zn-links a.on::after {
          content: "";
          position: absolute;
          left: 0;
          right: 0;
          bottom: 2px;
          height: 2px;
          background: #a92227;
        }

        .zn-navr {
          margin-left: auto;
          display: flex;
          align-items: center;
          gap: calc(14 * var(--s));
        }

        .zn-icon-btn {
          display: flex;
          align-items: center;
          gap: calc(8 * var(--n));
          min-height: 32px;
          min-width: 28px;
          justify-content: center;
          color: #151919;
          background: none;
          border: 0;
          padding: 0;
          transition: color 0.18s ease;
        }

        .zn-icon-btn:hover,
        .zn-icon-btn:focus-visible {
          color: #a92227;
        }

        .zn-icon-btn svg {
          width: max(20px, calc(26 * var(--n)));
          height: auto;
          stroke: currentColor;
          fill: none;
          stroke-width: 1.8;
          stroke-linecap: round;
          stroke-linejoin: round;
        }

        .zn-count {
          font-weight: 700;
          font-size: max(11px, calc(15 * var(--n)));
          letter-spacing: 0.18em;
          line-height: 1;
          padding: 8px 0;
        }

        .zn-menu-btn {
          display: flex;
        }

        .zn-panel {
          position: fixed;
          left: 0;
          right: 0;
          top: 56px;
          z-index: 49;
          background: #eceae7;
          color: #151919;
          border-bottom: 1px solid rgba(21, 25, 25, 0.14);
          font-family: var(--font-archivo), system-ui, sans-serif;
          box-shadow: 0 18px 40px rgba(21, 25, 25, 0.08);
        }

        .zn-chamfer-btn {
          position: relative;
          display: inline-flex;
          align-items: center;
          justify-content: space-between;
          gap: 14px;
          height: 46px;
          padding: 0 20px;
          font-family: var(--font-archivo), system-ui, sans-serif;
          font-weight: 700;
          font-size: 13px;
          letter-spacing: 0.04em;
          text-transform: uppercase;
          color: #eceae7;
          background: #151919;
          clip-path: polygon(0 0, 100% 0, 100% calc(100% - 11px), calc(100% - 11px) 100%, 0 100%);
          transition: background-color 0.14s linear;
        }

        .zn-chamfer-btn:hover,
        .zn-chamfer-btn:focus-visible {
          background: #a92227;
          color: #ffffff;
        }

        @media (min-width: 900px) and (min-height: 560px) and (min-aspect-ratio: 11/10) {
          .zn-nav {
            height: calc(70 * var(--n));
            padding: 0 calc(48 * var(--n));
          }

          .zn-links {
            display: flex;
          }

          .zn-logo {
            font-size: max(17px, calc(31 * var(--n)));
          }

          .zn-navr {
            gap: calc(34 * var(--n));
          }

          .zn-menu-btn {
            display: none;
          }

          .zn-panel {
            top: calc(70 * var(--n));
          }
        }
      `}</style>

      <header
        id="nav"
        className={`zn-nav${scrolled || searchOpen || mobileOpen ? " fill" : ""}`}
      >
        {/* Left Wordmark + Crest */}
        <a
          href="#home"
          onClick={(e) => {
            setSearchOpen(false);
            setMobileOpen(false);
            if (typeof window !== "undefined" && window.scrollY < 32) {
              e.preventDefault();
              triggerLogoRevealReplay();
            }
          }}
          title="Zoooty — Bespoke Men's Tailor in Salem"
          className="zn-logo focus:outline-none focus-visible:opacity-80"
        >
          <svg
            viewBox="0 0 160 200"
            className="zn-logo-mark"
            aria-hidden="true"
          >
            <path d={SUIT_LEFT_PATH} fill="#151919" />
            <path d={SUIT_RIGHT_PATH} fill="#151919" />
            <path d={TIE_PATH} fill="#a92227" />
          </svg>
          <span>Zoooty</span>
        </a>

        {/* Center-Offset Uppercase Editorial Links (exact Kerbside geometry) */}
        <nav className="zn-links" aria-label="Main">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => {
                setSearchOpen(false);
                setMobileOpen(false);
              }}
              className={activeId === link.href ? "on" : undefined}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right Utility Icons: Search, Wishlist, Bag (0), Mobile Menu */}
        <div className="zn-navr">
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              setSearchOpen((v) => !v);
            }}
            aria-expanded={searchOpen}
            aria-label="Search garments"
            className="zn-icon-btn focus:outline-none"
          >
            <svg viewBox="0 0 26 26" aria-hidden="true">
              <circle cx="11" cy="11" r="8" />
              <path d="M17 17l7 7" />
            </svg>
          </button>

          <button
            type="button"
            onClick={() => {
              setSearchOpen(false);
              setMobileOpen(false);
              openWishlist();
            }}
            aria-label={`Saved wishlist, ${wishlist.length} items`}
            className="zn-icon-btn focus:outline-none"
          >
            <svg viewBox="0 0 26 26" aria-hidden="true">
              <path
                d="M13 22.5s-9-5.6-9-12.2A5.3 5.3 0 0 1 13 6.6a5.3 5.3 0 0 1 9 3.7c0 6.6-9 12.2-9 12.2z"
                fill={wishlist.length > 0 ? "#a92227" : "none"}
                stroke={wishlist.length > 0 ? "#a92227" : "currentColor"}
              />
            </svg>
            {wishlist.length > 0 && (
              <span className="zn-count">({wishlist.length})</span>
            )}
          </button>

          <button
            type="button"
            onClick={() => {
              setSearchOpen(false);
              setMobileOpen(false);
              openBag();
            }}
            aria-label={`Bag, ${cartCount} items`}
            className="zn-icon-btn focus:outline-none"
          >
            <svg viewBox="0 0 26 28" aria-hidden="true">
              <path d="M3 9h20l-1.5 17h-17z" />
              <path d="M8.5 9V6.5a4.5 4.5 0 0 1 9 0V9" />
            </svg>
            <span className="zn-count">({cartCount})</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setSearchOpen(false);
              setMobileOpen((v) => !v);
            }}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className="zn-icon-btn zn-menu-btn focus:outline-none"
          >
            {mobileOpen ? (
              <svg viewBox="0 0 26 26" aria-hidden="true">
                <path d="M6 6l14 14M20 6L6 20" />
              </svg>
            ) : (
              <svg viewBox="0 0 26 26" aria-hidden="true">
                <path d="M4 9h18M4 17h18" />
              </svg>
            )}
          </button>
        </div>
      </header>

      {/* Instant Garment Search Sheet */}
      {searchOpen && (
        <div className="zn-panel px-5 py-6 sm:px-12">
          <div className="mx-auto max-w-[1340px]">
            <div className="flex items-center justify-between gap-4 border-b border-[#151919]/20 pb-3">
              <input
                ref={searchInputRef}
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="SEARCH SUITS, BANDHGALAS, SHERWANIS, LINEN BLAZERS…"
                className="w-full bg-transparent text-[14px] font-bold uppercase tracking-[0.04em] text-[#151919] placeholder:text-[#565957] focus:outline-none sm:text-[16px]"
              />
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                className="text-[12px] font-bold uppercase tracking-[0.12em] text-[#565957] hover:text-[#151919]"
              >
                Close
              </button>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {filteredProducts.map((item) => (
                <a
                  key={item.id}
                  href="#the-rack"
                  onClick={(e) => {
                    e.preventDefault();
                    setActiveRackFilter(item.category);
                    setSearchOpen(false);
                    document
                      .getElementById("the-rack")
                      ?.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="group flex items-center gap-3.5 border border-[#151919]/12 bg-[#e3e0dc] p-3 transition hover:border-[#a92227]"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-14 w-14 shrink-0 bg-[#eceae7] object-contain p-1"
                  />
                  <div className="min-w-0">
                    <p className="truncate text-[12.5px] font-bold uppercase tracking-[0.01em] text-[#151919] group-hover:text-[#a92227]">
                      {item.name.replace(/^ZOOOTY\s+/i, "")}
                    </p>
                    <p className="mt-0.5 truncate text-[11.5px] font-semibold uppercase text-[#565957]">
                      {item.fabric} · {formatINR(item.price)}
                    </p>
                  </div>
                </a>
              ))}
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3 pt-1">
              <p className="text-[12px] font-bold uppercase tracking-[0.06em] text-[#565957]">
                Monty Plaza, Five Roads, Salem · Open Daily 9:30 AM – 9:00 PM
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchOpen(false);
                  openStoreModal("Header Search — Private Fitting");
                }}
                className="zn-chamfer-btn"
              >
                <span>Book a Fitting</span>
                <svg
                  viewBox="0 0 25 20"
                  className="h-3.5 w-4 stroke-current fill-none"
                  strokeWidth={2}
                >
                  <path d="M1 10h21M14 2l8 8-8 8" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Stacked / Mobile Editorial Menu Sheet */}
      {mobileOpen && (
        <div className="zn-panel px-5 py-6">
          <nav
            aria-label="Mobile navigation"
            className="flex flex-col divide-y divide-[#151919]/12"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-between py-3.5 text-[16px] font-bold uppercase tracking-[0.02em] text-[#151919] hover:text-[#a92227]"
              >
                <span>{link.label}</span>
                <span className="text-[12px] text-[#565957]">↗</span>
              </a>
            ))}
          </nav>

          <div className="mt-5 flex flex-col gap-3">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                openStoreModal("Mobile Header — Private Fitting");
              }}
              className="zn-chamfer-btn w-full"
            >
              <span>Book a Fitting</span>
              <svg
                viewBox="0 0 25 20"
                className="h-3.5 w-4 stroke-current fill-none"
                strokeWidth={2}
              >
                <path d="M1 10h21M14 2l8 8-8 8" />
              </svg>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
