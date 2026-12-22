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
      className="relative w-full border-t border-black/5 bg-white py-20 sm:py-24 overflow-hidden"
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-10 md:px-14">
        {/* Heading */}
        <div className="text-center">
          <div className="mb-3 inline-flex items-center gap-3 text-[11px] font-semibold tracking-[0.22em] text-[#6d655f] uppercase">
            <span className="inline-block h-[1px] w-7 bg-[#c89d4c]" />
            <span>THE COLLECTION</span>
          </div>
          <h2 className="text-[clamp(2.2rem,4.6vw,3.7rem)] font-bold leading-[1.06] tracking-[-0.03em] text-[#161412]">
            Every piece,{" "}
            <span className="text-gradient-gold-brand">on the rail.</span>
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
                    ? "border-[#c89d4c] bg-[#6b1422] text-white shadow-[0_6px_20px_rgba(107,20,34,0.28)] ring-2 ring-[#c89d4c]/40 ring-offset-2"
                    : "border-[#e6dfd3] bg-white text-[#1d1916] hover:border-[#c89d4c] hover:bg-[#faf7f2]"
                }`}
              >
                <span>{cat.label}</span>
                <span
                  className={`flex h-5 min-w-[20px] items-center justify-center rounded-full px-1.5 text-[10.5px] font-bold ${
                    active ? "bg-white text-[#5e1320]" : "bg-[#f4eee5] text-[#7a5b32]"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Chrome Rail Stage */}
        <div className="relative mt-14 min-h-[420px] sm:min-h-[450px]">
          <div
            className={`transition-all duration-500 ${
              selectedProduct ? "blur-md opacity-35 scale-[0.98] pointer-events-none" : ""
            }`}
          >
            {/* Chrome Wardrobe Rod */}
            <div className="relative mx-auto max-w-[1160px] pt-2">
              <div className="relative h-[8px] w-full rounded-full bg-gradient-to-b from-[#f3f3f3] via-[#b8b8ba] to-[#87878a] shadow-[0_3px_8px_rgba(0,0,0,0.14)]">
                {/* Chrome end-cap spheres */}
                <span className="absolute -left-2.5 top-1/2 h-4 w-4 -translate-y-1/2 rounded-full bg-gradient-to-br from-white via-[#c7c7ca] to-[#7a7a7e] shadow" />
                <span className="absolute -right-2.5 top-1/2 h-4 w-4 -translate-y-1/2 rounded-full bg-gradient-to-br from-white via-[#c7c7ca] to-[#7a7a7e] shadow" />
              </div>

              {/* Hanging Garments — apex-cropped transparent PNGs hooked directly over the chrome rod */}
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
                          className="h-full w-full object-contain object-top drop-shadow-[0_14px_20px_rgba(22,18,14,0.16)]"
                        />
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Dynamic Hover Name & Price Line */}
              <div className="mt-2 h-8 text-center">
                {hoveredItem ? (
                  <p className="text-[12px] font-semibold tracking-[0.16em] text-[#5c534c] uppercase transition-all">
                    {hoveredItem.name} ·{" "}
                    <span className="text-[#161412]">{formatINR(hoveredItem.price)}</span>
                  </p>
                ) : (
                  <p className="text-[11.5px] tracking-[0.14em] text-[#8c8279] uppercase">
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
              className="fixed inset-0 z-50 flex items-center justify-center bg-white/82 backdrop-blur-md p-4 sm:p-8"
            >
              {/* Close button top right */}
              <button
                type="button"
                onClick={() => setSelectedProduct(null)}
                className="fixed top-6 right-6 z-50 inline-flex items-center gap-2 rounded-full border border-black/15 bg-white px-4 py-2 text-[11.5px] font-bold tracking-[0.18em] text-[#161412] uppercase shadow-sm transition hover:bg-[#161412] hover:text-white"
              >
                <span>Close</span>
                <X className="h-3.5 w-3.5" />
              </button>

              {/* Left / Right Rail Navigation */}
              <button
                type="button"
                onClick={() => navigateDetail(-1)}
                aria-label="Previous garment"
                className="fixed left-4 sm:left-10 top-1/2 -translate-y-1/2 z-50 flex h-11 w-11 items-center justify-center rounded-full border border-black/15 bg-white text-[#161412] shadow-md transition hover:border-[#5e1320] hover:bg-[#5e1320] hover:text-white"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => navigateDetail(1)}
                aria-label="Next garment"
                className="fixed right-4 sm:right-10 top-1/2 -translate-y-1/2 z-50 flex h-11 w-11 items-center justify-center rounded-full border border-black/15 bg-white text-[#161412] shadow-md transition hover:border-[#5e1320] hover:bg-[#5e1320] hover:text-white"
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
                      className="blend-white-stage h-full w-full object-contain drop-shadow-[0_24px_36px_rgba(0,0,0,0.18)]"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center rounded-3xl border border-[#c89d4c]/40 bg-[#faf7f2] p-6 text-left shadow-inner">
                      <p className="text-[10px] font-bold tracking-[0.2em] text-[#8a6a2a] uppercase">
                        Tailoring Specification
                      </p>
                      <h4 className="mt-1 text-[16px] font-bold text-[#161412]">
                        Rear Vent & Construction
                      </h4>
                      <dl className="mt-4 w-full space-y-2.5 text-[12.5px]">
                        <div className="flex justify-between border-b border-black/8 pb-1.5">
                          <dt className="text-[#6d655f]">Cloth</dt>
                          <dd className="font-semibold text-[#161412] text-right">
                            {selectedProduct.fabric}
                          </dd>
                        </div>
                        <div className="flex justify-between border-b border-black/8 pb-1.5">
                          <dt className="text-[#6d655f]">Collar / Lapel</dt>
                          <dd className="font-semibold text-[#161412]">
                            {selectedProduct.lapelOrCollar}
                          </dd>
                        </div>
                        <div className="flex justify-between border-b border-black/8 pb-1.5">
                          <dt className="text-[#6d655f]">Silhouette</dt>
                          <dd className="font-semibold text-[#161412]">
                            {selectedProduct.fit}
                          </dd>
                        </div>
                        <div className="flex justify-between border-b border-black/8 pb-1.5">
                          <dt className="text-[#6d655f]">Turnaround</dt>
                          <dd className="font-semibold text-[#161412]">
                            {selectedProduct.leadTime}
                          </dd>
                        </div>
                      </dl>
                      <p className="mt-4 text-[12px] leading-relaxed text-[#5c5550]">
                        {selectedProduct.craftNote}
                      </p>
                    </div>
                  )}
                </div>

                <h3 className="mt-4 text-[16px] font-bold tracking-[0.12em] text-[#161412] uppercase">
                  {selectedProduct.name}
                </h3>
                <p className="mt-1 text-[14px] font-medium text-[#5c5550]">
                  {formatINR(selectedProduct.price)}.00
                </p>

                {/* Front / Specs Toggle */}
                <div className="mt-3.5 inline-flex items-center rounded-full border border-black/15 bg-white p-0.5 shadow-sm">
                  <button
                    type="button"
                    onClick={() => setViewSide("front")}
                    className={`rounded-full px-4 py-1 text-[10.5px] font-bold tracking-[0.14em] uppercase transition ${
                      viewSide === "front"
                        ? "bg-[#161412] text-white"
                        : "text-[#5c5550] hover:text-[#161412]"
                    }`}
                  >
                    Front
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewSide("back")}
                    className={`rounded-full px-4 py-1 text-[10.5px] font-bold tracking-[0.14em] uppercase transition ${
                      viewSide === "back"
                        ? "bg-[#161412] text-white"
                        : "text-[#5c5550] hover:text-[#161412]"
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
                          ? "border-[#5e1320] bg-[#5e1320] text-white"
                          : "border-black/15 bg-white text-[#161412] hover:border-[#5e1320]"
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
                        ? "bg-[#6b1422] text-white shadow-lg hover:bg-[#821b2c]"
                        : "bg-[#dad8d4] text-white cursor-not-allowed"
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
                        ? "border-[#5e1320] bg-[#5e1320]/10 text-[#5e1320]"
                        : "border-black/15 bg-white text-[#161412] hover:border-[#5e1320]"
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
                    className="border-b border-black/40 text-[10.5px] font-bold tracking-[0.16em] text-[#161412] uppercase hover:border-[#5e1320] hover:text-[#5e1320]"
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
                    className="inline-flex items-center gap-1 border-b border-[#c89d4c] text-[10.5px] font-bold tracking-[0.16em] text-[#7a5b1e] uppercase"
                  >
                    <Ruler className="h-3 w-3" />
                    Book Measure
                  </button>
                </div>

                {showAvailability && (
                  <div className="mt-3 flex items-center gap-2 rounded-full bg-[#f4efe5] px-4 py-1.5 text-[11.5px] font-medium text-[#3b2d1b]">
                    <Check className="h-3.5 w-3.5 text-[#1f6e4a]" />
                    <span>{selectedProduct.availability}</span>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Bottom Caption Bar */}
        <div className="mt-4 flex flex-col items-center justify-between gap-2 border-t border-black/5 pt-4 text-[10.5px] font-medium tracking-[0.16em] text-[#7d746b] uppercase sm:flex-row">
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
