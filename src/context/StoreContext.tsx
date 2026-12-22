"use client";

import React, { createContext, useContext, useState, useEffect, useCallback } from "react";
import type { CartItem, WishlistItem, GarmentCategory, SizeOption } from "@/types/store";

interface ToastMessage {
  id: number;
  text: string;
}

interface StoreContextValue {
  cart: CartItem[];
  wishlist: WishlistItem[];
  isBagOpen: boolean;
  isWishlistOpen: boolean;
  isStoreModalOpen: boolean;
  storeModalContext: string | null;
  activeRackFilter: GarmentCategory;
  toasts: ToastMessage[];
  cartCount: number;
  cartSubtotal: number;
  addToCart: (item: Omit<CartItem, "quantity"> & { quantity?: number }) => void;
  addBundleToCart: (bundleName: string, items: Omit<CartItem, "quantity">[], discountRate: number) => void;
  updateCartQuantity: (id: string, size: CartItem["size"], delta: number) => void;
  removeFromCart: (id: string, size: CartItem["size"]) => void;
  clearCart: () => void;
  toggleWishlist: (item: WishlistItem) => void;
  isWishlisted: (id: string) => boolean;
  openBag: () => void;
  closeBag: () => void;
  openWishlist: () => void;
  closeWishlist: () => void;
  openStoreModal: (contextNote?: string) => void;
  closeStoreModal: () => void;
  setActiveRackFilter: (cat: GarmentCategory) => void;
  showToast: (text: string) => void;
}

const StoreContext = createContext<StoreContextValue | null>(null);

const CART_KEY = "zoooty_bag_v1";
const WISH_KEY = "zoooty_wishlist_v1";

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<WishlistItem[]>([]);
  const [hydrated, setHydrated] = useState(false);
  const [isBagOpen, setIsBagOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [isStoreModalOpen, setIsStoreModalOpen] = useState(false);
  const [storeModalContext, setStoreModalContext] = useState<string | null>(null);
  const [activeRackFilter, setActiveRackFilter] = useState<GarmentCategory>("wedding-suits");
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  useEffect(() => {
    try {
      const savedCart = localStorage.getItem(CART_KEY);
      const savedWish = localStorage.getItem(WISH_KEY);
      if (savedCart) setCart(JSON.parse(savedCart));
      if (savedWish) setWishlist(JSON.parse(savedWish));
    } catch {
      // Ignore storage errors
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(CART_KEY, JSON.stringify(cart));
    } catch {
      // Ignore
    }
  }, [cart, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(WISH_KEY, JSON.stringify(wishlist));
    } catch {
      // Ignore
    }
  }, [wishlist, hydrated]);

  const showToast = useCallback((text: string) => {
    const id = Date.now() + Math.random();
    setToasts((prev) => [...prev.slice(-2), { id, text }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 2800);
  }, []);

  const addToCart = useCallback(
    (item: Omit<CartItem, "quantity"> & { quantity?: number }) => {
      const qty = item.quantity ?? 1;
      setCart((prev) => {
        const idx = prev.findIndex((c) => c.id === item.id && c.size === item.size);
        if (idx >= 0) {
          const next = [...prev];
          next[idx] = { ...next[idx], quantity: next[idx].quantity + qty };
          return next;
        }
        return [...prev, { ...item, quantity: qty }];
      });
      showToast(`Added ${item.name} to bag`);
    },
    [showToast]
  );

  const addBundleToCart = useCallback(
    (bundleName: string, items: Omit<CartItem, "quantity">[], discountRate: number) => {
      const bundleId = `bundle-${bundleName.toLowerCase().replace(/\s+/g, "-")}`;
      const rawTotal = items.reduce((sum, it) => sum + it.price, 0);
      const discounted = Math.round(rawTotal * (1 - discountRate));
      const heroImage = items[0]?.image ?? "/images/look-01-midnight-suit.png";
      setCart((prev) => {
        const idx = prev.findIndex((c) => c.id === bundleId);
        if (idx >= 0) {
          const next = [...prev];
          next[idx] = { ...next[idx], quantity: next[idx].quantity + 1 };
          return next;
        }
        return [
          ...prev,
          {
            id: bundleId,
            name: `${bundleName} — Full Look`,
            subtitle: `${items.length} curated pieces (${Math.round(discountRate * 100)}% off)`,
            price: discounted,
            image: heroImage,
            size: "Bundle",
            quantity: 1,
            bundleGroup: bundleName,
          },
        ];
      });
      showToast(`Added full "${bundleName}" look to bag`);
      setIsBagOpen(true);
    },
    [showToast]
  );

  const updateCartQuantity = useCallback(
    (id: string, size: CartItem["size"], delta: number) => {
      setCart((prev) =>
        prev
          .map((item) =>
            item.id === id && item.size === size
              ? { ...item, quantity: item.quantity + delta }
              : item
          )
          .filter((item) => item.quantity > 0)
      );
    },
    []
  );

  const removeFromCart = useCallback((id: string, size: CartItem["size"]) => {
    setCart((prev) => prev.filter((item) => !(item.id === id && item.size === size)));
  }, []);

  const clearCart = useCallback(() => setCart([]), []);

  const toggleWishlist = useCallback(
    (item: WishlistItem) => {
      setWishlist((prev) => {
        const exists = prev.some((w) => w.id === item.id);
        if (exists) {
          showToast(`Removed ${item.name} from wishlist`);
          return prev.filter((w) => w.id !== item.id);
        }
        showToast(`Saved ${item.name} to wishlist`);
        return [...prev, item];
      });
    },
    [showToast]
  );

  const isWishlisted = useCallback(
    (id: string) => wishlist.some((w) => w.id === id),
    [wishlist]
  );

  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);
  const cartSubtotal = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);

  return (
    <StoreContext.Provider
      value={{
        cart,
        wishlist,
        isBagOpen,
        isWishlistOpen,
        isStoreModalOpen,
        storeModalContext,
        activeRackFilter,
        toasts,
        cartCount,
        cartSubtotal,
        addToCart,
        addBundleToCart,
        updateCartQuantity,
        removeFromCart,
        clearCart,
        toggleWishlist,
        isWishlisted,
        openBag: () => setIsBagOpen(true),
        closeBag: () => setIsBagOpen(false),
        openWishlist: () => setIsWishlistOpen(true),
        closeWishlist: () => setIsWishlistOpen(false),
        openStoreModal: (note?: string) => {
          setStoreModalContext(note ?? null);
          setIsStoreModalOpen(true);
        },
        closeStoreModal: () => {
          setIsStoreModalOpen(false);
          setStoreModalContext(null);
        },
        setActiveRackFilter,
        showToast,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used inside StoreProvider");
  return ctx;
}

export function formatINR(amount: number): string {
  return `₹${amount.toLocaleString("en-IN")}`;
}

export type { SizeOption };
