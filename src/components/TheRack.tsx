"use client";

import React, { useState, useEffect } from "react";
import { ArrowLeft, ArrowRight, Heart, X, Ruler, Check } from "lucide-react";
import { RACK_CATEGORIES, RACK_PRODUCTS } from "@/data/zoooty";
import { useStore, formatINR, type SizeOption } from "@/context/StoreContext";
import type { ProductItem } from "@/types/store";

const SIZES: SizeOption[] = ["36", "38", "40", "42", "44", "Custom"];

export default function TheRack() {
  const {
    activeRackFilter,
    setActiveRackFilter,
    addToCart,
    toggleWishlist,
    isWishlisted,
    openStoreModal,
  } = useStore();

  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [selectedProduct, setSelectedProduct] = useState<ProductItem | null>(null);
  const [viewSide, setViewSide] = useState<"front" | "back">("front");
  const [selectedSize, setSelectedSize] = useState<SizeOption | null>(null);
  const [showAvailability, setShowAvailability] = useState(false);

  const filtered =
    activeRackFilter === "all"
      ? RACK_PRODUCTS
      : RACK_PRODUCTS.filter((p) => p.category === activeRackFilter);

  const hoveredItem = filtered.find((p) => p.id === hoveredId) ?? filtered[Math.floor(filtered.length / 2)] ?? null;

  const openDetail = (product: ProductItem) => {
    setSelectedProduct(product);
    setViewSide("front");
    setSelectedSize(null);
    setShowAvailability(false);
  };

  const navigateDetail = (dir: -1 | 1) => {
    if (!selectedProduct || filtered.length === 0) return;
    const idx = filtered.findIndex((p) => p.id === selectedProduct.id);
    const nextIdx = (idx + dir + filtered.length) % filtered.length;
    openDetail(filtered[nextIdx]);
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (!selectedProduct) return;
      if (e.key === "Escape") setSelectedProduct(null);
      if (e.key === "ArrowLeft") navigateDetail(-1);
      if (e.key === "ArrowRight") navigateDetail(1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  return (
    <section
      id="the-rack"
      className="relative w-full border-t border-[#d6d1cb]/60 bg-white py-20 sm:py-24 overflow-hidden"
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-10 md:px-14">
        {/* Heading */}
        <div className="text-center">
          <div className="mb-3 inline-flex items-center gap-3 text-[11px] font-semibold tracking-[0.22em] text-[#5c5654] uppercase">
            <span className="inline-block h-[1px] w-7 bg-[#a92227]" />
            <span>THE COLLECTION</span>
          </div>
          <h2 className="text-[clamp(2.2rem,4.6vw,3.7rem)] font-bold leading-[1.06] tracking-[-0.03em] text-[#161412]">
            Signature cuts,{" "}
            <span className="text-gradient-brand">tailored to order.</span>
          </h2>
        </div>

        {/* Category Filter Chips with Live Counts */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-2.5">
          {RACK_CATEGORIES.map((cat) => {
            const count =
              cat.id === "all"
                ? RACK_PRODUCTS.length
                : RACK_PRODUCTS.filter((p) => p.category === cat.id).length;
            const active = activeRackFilter === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => {
                  setActiveRackFilter(cat.id);
                  setHoveredId(null);
                }}
                className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-[13px] font-medium transition-all duration-200 ${
                  active
                    ? "border-[#231e1d] bg-[#231e1d] text-white shadow-[0_6px_20px_rgba(35,30,29,0.2)] ring-2 ring-[#a92227]/25 ring-offset-2"
                    : "border-[#d6d1cb] bg-white text-[#231e1d] hover:border-[#a92227] hover:bg-[#faf9f7]"
                }`}
              >
                <span>{cat.label}</span>
                <span
                  className={`flex h-5 min-w-[20px] items-center justify-center rounded-full px-1.5 text-[10.5px] font-bold ${
                    active ? "bg-[#a92227] text-white" : "bg-[#f4f2ef] text-[#5c5654]"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Tailored Rail Stage */}
        <div className="relative mt-14 min-h-[420px] sm:min-h-[450px]">
          <div
            className={`transition-all duration-500 ${
              selectedProduct ? "blur-md opacity-35 scale-[0.98] pointer-events-none" : ""
            }`}
          >
            {/* Silver-Stone Wardrobe Rod & Suiting Charcoal Brackets */}
            <div className="relative mx-auto max-w-[1160px] pt-2">
              <div className="relative h-[8px] w-full rounded-full bg-gradient-to-b from-[#faf9f7] via-[#d6d1cb] to-[#96908b] shadow-[0_3px_8px_rgba(22,20,18,0.14)]">
                {/* Tailored charcoal end-cap brackets */}
                <span className="absolute -left-2.5 top-1/2 h-4 w-4 -translate-y-1/2 rounded-full bg-gradient-to-br from-[#3a3331] via-[#231e1d] to-[#161412] ring-1 ring-[#d6d1cb] shadow" />
                <span className="absolute -right-2.5 top-1/2 h-4 w-4 -translate-y-1/2 rounded-full bg-gradient-to-br from-[#3a3331] via-[#231e1d] to-[#161412] ring-1 ring-[#d6d1cb] shadow" />
              </div>

              {/* Hanging Garments — apex-cropped transparent PNGs hooked directly over the rail */}
              <div className="no-scrollbar -mt-[14px] flex items-start justify-center gap-0 overflow-x-auto px-4 pb-10 pt-0 sm:gap-1 lg:gap-3">
                {filtered.map((item) => {
                  const isHovered = hoveredId === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onMouseEnter={() => setHoveredId(item.id)}
                      onMouseLeave={() => setHoveredId(null)}
                      onClick={() => openDetail(item)}
                      aria-label={`Inspect ${item.name} — ${formatINR(item.price)}`}
                      className={`group relative flex shrink-0 flex-col items-center pt-0 transition-all duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] focus:outline-none ${
                        isHovered
                          ? "z-20 scale-[1.1] translate-y-2 mx-3 sm:mx-6"
                          : hoveredId
                          ? "opacity-72 scale-[0.96]"
                          : "hover:z-20"
                      }`}
                    >
                      <div className="relative h-[265px] w-[142px] sm:h-[300px] sm:w-[164px] md:h-[325px] md:w-[178px]">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="h-full w-full object-contain object-top drop-shadow-[0_14px_20px_rgba(22,20,18,0.16)]"
                        />
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Dynamic Hover Name & Price Card */}
              <div className="mt-2 flex min-h-[36px] items-center justify-center text-center">
                {hoveredItem ? (
                  <div className="inline-flex items-center gap-2.5 rounded-full border border-[#d6d1cb]/80 bg-[#faf9f7] px-4 py-1.5 shadow-[0_2px_10px_rgba(22,20,18,0.05)] transition-all">
                    <span className="text-[12px] font-semibold tracking-[0.16em] text-[#231e1d] uppercase">
                      {hoveredItem.name}
                    </span>
                    <span className="h-1 w-1 rounded-full bg-[#a92227]" />
                    <span className="text-[12px] font-bold tracking-[0.12em] text-[#a92227]">
                      {formatINR(hoveredItem.price)}
                    </span>
                  </div>
                ) : (
                  <p className="text-[11.5px] tracking-[0.14em] text-[#5c5654] uppercase">
                    Hover a hanger to preview · Click to inspect
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Centered Lifted Hanger Detail Overlay */}
          {selectedProduct && (
            <div
              role="dialog"
              aria-modal="true"
              aria-label={selectedProduct.name}
              className="fixed inset-0 z-50 flex items-center justify-center bg-white/85 backdrop-blur-md p-4 sm:p-8"
            >
              {/* Close button top right */}
              <button
                type="button"
                onClick={() => setSelectedProduct(null)}
                className="fixed top-6 right-6 z-50 inline-flex items-center gap-2 rounded-full border border-[#d6d1cb] bg-white px-4 py-2 text-[11.5px] font-bold tracking-[0.18em] text-[#161412] uppercase shadow-sm transition hover:border-[#231e1d] hover:bg-[#231e1d] hover:text-white"
              >
                <span>Close</span>
                <X className="h-3.5 w-3.5" />
              </button>

              {/* Left / Right Rail Navigation */}
              <button
                type="button"
                onClick={() => navigateDetail(-1)}
                aria-label="Previous garment"
                className="fixed left-4 sm:left-10 top-1/2 -translate-y-1/2 z-50 flex h-11 w-11 items-center justify-center rounded-full border border-[#d6d1cb] bg-white text-[#231e1d] shadow-md transition hover:border-[#a92227] hover:bg-[#a92227] hover:text-white"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => navigateDetail(1)}
                aria-label="Next garment"
                className="fixed right-4 sm:right-10 top-1/2 -translate-y-1/2 z-50 flex h-11 w-11 items-center justify-center rounded-full border border-[#d6d1cb] bg-white text-[#231e1d] shadow-md transition hover:border-[#a92227] hover:bg-[#a92227] hover:text-white"
              >
                <ArrowRight className="h-4 w-4" />
              </button>

              {/* Center Spotlight Garment */}
              <div className="flex w-full max-w-[460px] flex-col items-center text-center">
                <div className="relative flex h-[300px] w-[260px] items-center justify-center sm:h-[340px] sm:w-[300px]">
                  {viewSide === "front" ? (
                    <img
                      src={selectedProduct.image}
                      alt={selectedProduct.name}
                      className="blend-white-stage h-full w-full object-contain drop-shadow-[0_24px_36px_rgba(22,20,18,0.18)]"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center rounded-3xl border border-[#d6d1cb] bg-[#faf9f7] p-6 text-left shadow-inner">
                      <p className="text-[10px] font-bold tracking-[0.2em] text-[#a92227] uppercase">
                        Tailoring Specification
                      </p>
                      <h4 className="mt-1 text-[16px] font-bold text-[#161412]">
                        Rear Vent & Construction
                      </h4>
                      <dl className="mt-4 w-full space-y-2.5 text-[12.5px]">
                        <div className="flex justify-between border-b border-[#d6d1cb]/70 pb-1.5">
                          <dt className="text-[#5c5654]">Cloth</dt>
                          <dd className="font-semibold text-[#161412] text-right">
                            {selectedProduct.fabric}
                          </dd>
                        </div>
                        <div className="flex justify-between border-b border-[#d6d1cb]/70 pb-1.5">
                          <dt className="text-[#5c5654]">Collar / Lapel</dt>
                          <dd className="font-semibold text-[#161412]">
                            {selectedProduct.lapelOrCollar}
                          </dd>
                        </div>
                        <div className="flex justify-between border-b border-[#d6d1cb]/70 pb-1.5">
                          <dt className="text-[#5c5654]">Silhouette</dt>
                          <dd className="font-semibold text-[#161412]">
                            {selectedProduct.fit}
                          </dd>
                        </div>
                        <div className="flex justify-between border-b border-[#d6d1cb]/70 pb-1.5">
                          <dt className="text-[#5c5654]">Turnaround</dt>
                          <dd className="font-semibold text-[#161412]">
                            {selectedProduct.leadTime}
                          </dd>
                        </div>
                      </dl>
                      <p className="mt-4 text-[12px] leading-relaxed text-[#5c5654]">
                        {selectedProduct.craftNote}
                      </p>
                    </div>
                  )}
                </div>

                <h3 className="mt-4 text-[16px] font-bold tracking-[0.12em] text-[#161412] uppercase">
                  {selectedProduct.name}
                </h3>
                <p className="mt-1 text-[14px] font-semibold text-[#a92227]">
                  {formatINR(selectedProduct.price)}.00
                </p>

                {/* Front / Specs Toggle */}
                <div className="mt-3.5 inline-flex items-center rounded-full border border-[#d6d1cb] bg-[#faf9f7] p-0.5 shadow-sm">
                  <button
                    type="button"
                    onClick={() => setViewSide("front")}
                    className={`rounded-full px-4 py-1 text-[10.5px] font-bold tracking-[0.14em] uppercase transition ${
                      viewSide === "front"
                        ? "bg-[#231e1d] text-white"
                        : "text-[#5c5654] hover:text-[#161412]"
                    }`}
                  >
                    Front
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewSide("back")}
                    className={`rounded-full px-4 py-1 text-[10.5px] font-bold tracking-[0.14em] uppercase transition ${
                      viewSide === "back"
                        ? "bg-[#231e1d] text-white"
                        : "text-[#5c5654] hover:text-[#161412]"
                    }`}
                  >
                    Details
                  </button>
                </div>

                {/* Size Chips */}
                <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
                  {SIZES.map((sz) => (
                    <button
                      key={sz}
                      type="button"
                      onClick={() => setSelectedSize(sz)}
                      className={`flex h-9 min-w-[38px] items-center justify-center rounded-full border px-3 text-[12px] font-semibold transition ${
                        selectedSize === sz
                          ? "border-[#231e1d] bg-[#231e1d] text-white shadow-sm"
                          : "border-[#d6d1cb] bg-white text-[#161412] hover:border-[#a92227] hover:text-[#a92227]"
                      }`}
                    >
                      {sz}
                    </button>
                  ))}
                </div>

                {/* Action Row */}
                <div className="mt-4 flex w-full max-w-[310px] items-center justify-center gap-2.5">
                  <button
                    type="button"
                    disabled={!selectedSize}
                    onClick={() => {
                      if (!selectedSize) return;
                      addToCart({
                        id: selectedProduct.id,
                        name: selectedProduct.name,
                        subtitle: selectedProduct.fabric,
                        price: selectedProduct.price,
                        image: selectedProduct.image,
                        size: selectedSize,
                      });
                      setSelectedProduct(null);
                    }}
                    className={`flex-1 rounded-full py-3 text-[12px] font-bold tracking-[0.16em] uppercase transition ${
                      selectedSize
                        ? "bg-[#a92227] text-white shadow-[0_10px_24px_rgba(169,34,39,0.28)] hover:bg-[#c4282e] active:bg-[#8c1b20]"
                        : "border border-[#d6d1cb] bg-[#f4f2ef] text-[#5c5654] cursor-not-allowed"
                    }`}
                  >
                    {selectedSize ? `Add to bag · ${selectedSize}` : "Select a size"}
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      toggleWishlist({
                        id: selectedProduct.id,
                        name: selectedProduct.name,
                        subtitle: selectedProduct.fabric,
                        price: selectedProduct.price,
                        image: selectedProduct.image,
                        size: selectedSize ?? undefined,
                      })
                    }
                    aria-label="Toggle wishlist"
                    className={`flex h-11 w-11 items-center justify-center rounded-full border transition ${
                      isWishlisted(selectedProduct.id)
                        ? "border-[#a92227] bg-[#fdf2f2] text-[#a92227]"
                        : "border-[#d6d1cb] bg-white text-[#231e1d] hover:border-[#a92227] hover:text-[#a92227]"
                    }`}
                  >
                    <Heart
                      className="h-4 w-4"
                      fill={isWishlisted(selectedProduct.id) ? "currentColor" : "none"}
                    />
                  </button>
                </div>

                {/* Availability & Book Measure */}
                <div className="mt-3 flex items-center gap-4">
                  <button
                    type="button"
                    onClick={() => setShowAvailability((v) => !v)}
                    className="border-b border-[#a92227]/60 pb-0.5 text-[10.5px] font-bold tracking-[0.16em] text-[#a92227] uppercase transition hover:border-[#c4282e] hover:text-[#c4282e]"
                  >
                    See availability
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      const name = selectedProduct.name;
                      setSelectedProduct(null);
                      openStoreModal(`Custom measurement for ${name}`);
                    }}
                    className="inline-flex items-center gap-1 border-b border-[#231e1d]/50 pb-0.5 text-[10.5px] font-bold tracking-[0.16em] text-[#231e1d] uppercase transition hover:border-[#a92227] hover:text-[#a92227]"
                  >
                    <Ruler className="h-3 w-3" />
                    Book Measure
                  </button>
                </div>

                {showAvailability && (
                  <div className="mt-3 flex items-center gap-2 rounded-full border border-[#d6d1cb] bg-[#f4f2ef] px-4 py-1.5 text-[11.5px] font-medium text-[#231e1d]">
                    <Check className="h-3.5 w-3.5 text-[#a92227]" />
                    <span>{selectedProduct.availability}</span>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Bottom Caption Bar */}
        <div className="mt-4 flex flex-col items-center justify-between gap-2 border-t border-[#d6d1cb]/60 pt-4 text-[10.5px] font-medium tracking-[0.16em] text-[#5c5654] uppercase sm:flex-row">
          <span>
            Explore the collection · {filtered.length}{" "}
            {filtered.length === 1 ? "piece" : "pieces"}
          </span>
          <span>Bespoke studio imagery · Salem showroom</span>
        </div>
      </div>
    </section>
  );
}
