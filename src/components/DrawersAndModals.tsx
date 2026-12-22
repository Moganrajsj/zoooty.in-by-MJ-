"use client";

import React, { useState } from "react";
import { X, Minus, Plus, Trash2, ShoppingBag, Heart, MapPin, Phone, Clock, MessageCircle, Check } from "lucide-react";
import { useStore, formatINR } from "@/context/StoreContext";
import { BRAND } from "@/data/zoooty";

export default function DrawersAndModals() {
  const {
    cart,
    wishlist,
    isBagOpen,
    isWishlistOpen,
    isStoreModalOpen,
    storeModalContext,
    cartSubtotal,
    closeBag,
    closeWishlist,
    closeStoreModal,
    updateCartQuantity,
    removeFromCart,
    clearCart,
    toggleWishlist,
    addToCart,
    toasts,
    showToast,
  } = useStore();

  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [preferredDate, setPreferredDate] = useState("");
  const [garmentNote, setGarmentNote] = useState("");
  const [booked, setBooked] = useState(false);

  const buildWhatsAppBagLink = () => {
    const lines = cart.map(
      (item, idx) =>
        `${idx + 1}. ${item.name} (${item.size}) × ${item.quantity} — ${formatINR(item.price * item.quantity)}`
    );
    const msg = `Hello Zoooty! I would like to reserve these items for custom fitting / order:\n\n${lines.join("\n")}\n\nEstimated Total: ${formatINR(cartSubtotal)}`;
    return `https://wa.me/${BRAND.whatsappNumber}?text=${encodeURIComponent(msg)}`;
  };

  const handleBookSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setBooked(true);
    showToast("Fitting request prepared — thank you!");
  };

  return (
    <>
      {/* Shopping Bag Drawer */}
      {isBagOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-black/45 backdrop-blur-sm"
          onClick={closeBag}
        >
          <aside
            onClick={(e) => e.stopPropagation()}
            aria-label="Shopping bag"
            className="flex h-full w-full max-w-[430px] flex-col bg-white shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-black/10 px-6 py-5">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="h-5 w-5 text-[#5e1320]" />
                <h2 className="text-[17px] font-bold text-[#161412]">Your Bag</h2>
                <span className="rounded-full bg-[#f4eee5] px-2.5 py-0.5 text-[11px] font-bold text-[#5e1320]">
                  {cart.reduce((s, i) => s + i.quantity, 0)}
                </span>
              </div>
              <button
                type="button"
                onClick={closeBag}
                aria-label="Close bag"
                className="flex h-9 w-9 items-center justify-center rounded-full hover:bg-black/5"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-4">
              {cart.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center text-[#6d655f]">
                  <ShoppingBag className="mb-3 h-10 w-10 text-[#c89d4c]/60" />
                  <p className="text-[15px] font-semibold text-[#161412]">
                    Your tailoring bag is empty
                  </p>
                  <p className="mt-1 text-[13px] max-w-[260px]">
                    Explore Try the Look, Pick a Cut, or lift any piece from The Rack.
                  </p>
                </div>
              ) : (
                <ul className="divide-y divide-black/8">
                  {cart.map((item) => (
                    <li key={`${item.id}-${item.size}`} className="flex gap-4 py-4">
                      <div className="h-20 w-16 shrink-0 overflow-hidden rounded-lg border border-black/8 bg-[#faf9f6] p-1">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="blend-white-stage h-full w-full object-contain"
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-start justify-between gap-2">
                          <p className="text-[13.5px] font-semibold text-[#161412] leading-snug">
                            {item.name}
                          </p>
                          <button
                            type="button"
                            onClick={() => removeFromCart(item.id, item.size)}
                            aria-label={`Remove ${item.name}`}
                            className="text-[#8c8279] hover:text-[#5e1320]"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                        <p className="text-[11.5px] text-[#6d655f] mt-0.5">
                          Size: {item.size} · {item.subtitle}
                        </p>
                        <div className="mt-2.5 flex items-center justify-between">
                          <div className="inline-flex items-center rounded-full border border-black/15">
                            <button
                              type="button"
                              onClick={() => updateCartQuantity(item.id, item.size, -1)}
                              aria-label="Decrease quantity"
                              className="px-2.5 py-1 hover:bg-black/5 rounded-l-full"
                            >
                              <Minus className="h-3 w-3" />
                            </button>
                            <span className="px-2 text-[12px] font-semibold">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => updateCartQuantity(item.id, item.size, 1)}
                              aria-label="Increase quantity"
                              className="px-2.5 py-1 hover:bg-black/5 rounded-r-full"
                            >
                              <Plus className="h-3 w-3" />
                            </button>
                          </div>
                          <span className="text-[14px] font-bold text-[#161412]">
                            {formatINR(item.price * item.quantity)}
                          </span>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {cart.length > 0 && (
              <div className="border-t border-black/10 bg-[#faf8f4] px-6 py-5">
                <div className="flex items-center justify-between text-[14px] mb-1">
                  <span className="text-[#5c5550]">Estimated subtotal</span>
                  <span className="text-[20px] font-bold text-[#161412]">
                    {formatINR(cartSubtotal)}
                  </span>
                </div>
                <p className="text-[11.5px] text-[#7a7169] mb-4">
                  Final fabric selection & bespoke measurements confirmed at our Salem showroom.
                </p>
                <a
                  href={buildWhatsAppBagLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-[#6b1422] py-3.5 text-[13.5px] font-semibold text-white shadow-md transition hover:bg-[#821b2c]"
                >
                  <MessageCircle className="h-4 w-4 text-[#e2c580]" />
                  <span>Reserve & Send via WhatsApp</span>
                </a>
                <button
                  type="button"
                  onClick={clearCart}
                  className="mt-2.5 w-full text-center text-[12px] font-medium text-[#7a7169] hover:text-[#5e1320]"
                >
                  Clear bag
                </button>
              </div>
            )}
          </aside>
        </div>
      )}

      {/* Wishlist Drawer */}
      {isWishlistOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-black/45 backdrop-blur-sm"
          onClick={closeWishlist}
        >
          <aside
            onClick={(e) => e.stopPropagation()}
            aria-label="Saved wishlist"
            className="flex h-full w-full max-w-[400px] flex-col bg-white shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-black/10 px-6 py-5">
              <div className="flex items-center gap-2.5">
                <Heart className="h-5 w-5 text-[#5e1320]" fill="currentColor" />
                <h2 className="text-[17px] font-bold text-[#161412]">Saved Looks</h2>
              </div>
              <button
                type="button"
                onClick={closeWishlist}
                aria-label="Close wishlist"
                className="flex h-9 w-9 items-center justify-center rounded-full hover:bg-black/5"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto px-6 py-4">
              {wishlist.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center text-[#6d655f]">
                  <Heart className="mb-3 h-10 w-10 text-[#c89d4c]/60" />
                  <p className="text-[15px] font-semibold text-[#161412]">
                    No saved pieces yet
                  </p>
                  <p className="mt-1 text-[13px] max-w-[240px]">
                    Tap the heart icon on any suit, bandhgala, or groom look to save it here.
                  </p>
                </div>
              ) : (
                <ul className="divide-y divide-black/8">
                  {wishlist.map((item) => (
                    <li key={item.id} className="flex items-center gap-4 py-4">
                      <div className="h-20 w-16 shrink-0 overflow-hidden rounded-lg border border-black/8 bg-[#faf9f6] p-1">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="blend-white-stage h-full w-full object-contain"
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-[14px] font-semibold text-[#161412]">
                          {item.name}
                        </p>
                        <p className="text-[12px] text-[#6d655f]">{formatINR(item.price)}</p>
                        <div className="mt-2 flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() =>
                              addToCart({
                                id: item.id,
                                name: item.name,
                                subtitle: item.subtitle,
                                price: item.price,
                                image: item.image,
                                size: item.size ?? "Custom",
                              })
                            }
                            className="rounded-full bg-[#6b1422] px-3.5 py-1 text-[11.5px] font-semibold text-white hover:bg-[#821b2c]"
                          >
                            Move to bag
                          </button>
                          <button
                            type="button"
                            onClick={() => toggleWishlist(item)}
                            className="text-[11.5px] text-[#7a7169] hover:text-[#5e1320]"
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </aside>
        </div>
      )}

      {/* Visit the Store / Book Fitting Modal */}
      {isStoreModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
          onClick={() => {
            setBooked(false);
            closeStoreModal();
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Visit Zoooty Salem Showroom"
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-[540px] overflow-hidden rounded-3xl bg-white shadow-2xl border border-[#c89d4c]/40"
          >
            <div className="bg-[#240a10] px-7 py-6 text-white flex items-start justify-between">
              <div>
                <p className="text-[10px] font-bold tracking-[0.22em] text-[#e2c580] uppercase">
                  Zoooty Bespoke Atelier
                </p>
                <h2 className="mt-1 font-wordmark text-[28px] font-semibold">
                  Visit Our Salem Showroom
                </h2>
                {storeModalContext && (
                  <p className="mt-1 text-[12px] text-[#e2c580]/90">
                    {storeModalContext}
                  </p>
                )}
              </div>
              <button
                type="button"
                onClick={() => {
                  setBooked(false);
                  closeStoreModal();
                }}
                aria-label="Close modal"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="p-7">
              <div className="space-y-2.5 rounded-2xl bg-[#faf8f4] p-4 text-[13px] text-[#2c2520] border border-black/5">
                <p className="flex items-start gap-2.5">
                  <MapPin className="h-4 w-4 shrink-0 text-[#5e1320] mt-0.5" />
                  <span>
                    <strong>{BRAND.primaryAddress}</strong>, {BRAND.landmark}, {BRAND.cityStatePin}
                  </span>
                </p>
                <p className="flex items-center gap-2.5">
                  <Clock className="h-4 w-4 shrink-0 text-[#5e1320]" />
                  <span>{BRAND.hours}</span>
                </p>
                <p className="flex items-center gap-2.5">
                  <Phone className="h-4 w-4 shrink-0 text-[#5e1320]" />
                  <span>{BRAND.phones.join(" · ")}</span>
                </p>
              </div>

              {booked ? (
                <div className="mt-6 rounded-2xl border border-[#1f6e4a]/30 bg-[#f0f9f4] p-5 text-center">
                  <div className="mx-auto mb-2 flex h-10 w-10 items-center justify-center rounded-full bg-[#1f6e4a] text-white">
                    <Check className="h-5 w-5" />
                  </div>
                  <p className="text-[15px] font-bold text-[#143d2a]">
                    Your request is ready for {customerName || "you"}
                  </p>
                  <p className="mt-1 text-[12.5px] text-[#2b5e46]">
                    Send this directly to our Salem master tailor on WhatsApp for instant confirmation.
                  </p>
                  <a
                    href={`https://wa.me/${BRAND.whatsappNumber}?text=${encodeURIComponent(`Hi Zoooty Salem, I'd like to book a fitting.\nName: ${customerName}\nPhone: ${customerPhone}\nPreferred Date: ${preferredDate || "Flexible"}\nGarment: ${garmentNote || storeModalContext || "Bespoke Suit / Groom Wear"}`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#6b1422] px-6 py-2.5 text-[13px] font-semibold text-white hover:bg-[#821b2c]"
                  >
                    <MessageCircle className="h-4 w-4 text-[#e2c580]" />
                    Send via WhatsApp
                  </a>
                </div>
              ) : (
                <form onSubmit={handleBookSubmit} className="mt-5 space-y-3.5">
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <input
                      required
                      type="text"
                      placeholder="Your name"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      className="rounded-xl border border-black/15 px-4 py-2.5 text-[13.5px] focus:border-[#5e1320] focus:outline-none"
                    />
                    <input
                      required
                      type="tel"
                      placeholder="Mobile number"
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      className="rounded-xl border border-black/15 px-4 py-2.5 text-[13.5px] focus:border-[#5e1320] focus:outline-none"
                    />
                  </div>
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <input
                      type="date"
                      value={preferredDate}
                      onChange={(e) => setPreferredDate(e.target.value)}
                      className="rounded-xl border border-black/15 px-4 py-2.5 text-[13.5px] focus:border-[#5e1320] focus:outline-none"
                    />
                    <input
                      type="text"
                      placeholder="Suit, Bandhgala, Groom Wear..."
                      value={garmentNote}
                      onChange={(e) => setGarmentNote(e.target.value)}
                      className="rounded-xl border border-black/15 px-4 py-2.5 text-[13.5px] focus:border-[#5e1320] focus:outline-none"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full rounded-full bg-[#6b1422] py-3 text-[13.5px] font-semibold text-white shadow-md transition hover:bg-[#821b2c]"
                  >
                    Confirm Appointment Request
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Subtle Toast Stack */}
      <div className="pointer-events-none fixed bottom-6 left-1/2 z-[60] flex -translate-x-1/2 flex-col items-center gap-2">
        {toasts.map((t) => (
          <div
            key={t.id}
            className="rounded-full bg-[#1a0f0c]/95 px-5 py-2.5 text-[12.5px] font-medium text-white shadow-xl border border-[#c89d4c]/40 backdrop-blur"
          >
            {t.text}
          </div>
        ))}
      </div>
    </>
  );
}
