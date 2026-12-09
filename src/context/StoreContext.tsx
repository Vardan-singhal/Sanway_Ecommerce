"use client";

import React, { createContext, useContext, useEffect, useState, useCallback } from "react";
import type { ProductWithRating } from "@/lib/catalog";

export interface CartItem {
  productSlug: string;
  name: string;
  modelCode: string;
  categorySlug: string;
  imageUrl: string;
  priceInr: number | null;
  discountPriceInr: number | null;
  quantity: number;
}

export interface WishlistItem {
  productSlug: string;
  name: string;
  modelCode: string;
  categorySlug: string;
  imageUrl: string;
  priceInr: number | null;
  discountPriceInr: number | null;
}

interface ToastMessage {
  id: number;
  text: string;
}

interface StoreContextValue {
  cart: CartItem[];
  wishlist: WishlistItem[];
  cartCount: number;
  wishlistCount: number;
  isCartOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  quickViewProduct: ProductWithRating | null;
  openQuickView: (product: ProductWithRating) => void;
  closeQuickView: () => void;
  addToCart: (product: {
    slug: string;
    name: string;
    modelCode: string;
    categorySlug: string;
    imageUrl: string;
    priceInr: number | null;
    discountPriceInr: number | null;
  }, quantity?: number) => void;
  updateCartQty: (productSlug: string, quantity: number) => void;
  removeFromCart: (productSlug: string) => void;
  clearCart: () => void;
  toggleWishlist: (product: {
    slug: string;
    name: string;
    modelCode: string;
    categorySlug: string;
    imageUrl: string;
    priceInr: number | null;
    discountPriceInr: number | null;
  }) => void;
  isInWishlist: (productSlug: string) => boolean;
  discountCode: string;
  setDiscountCode: (code: string) => void;
  hydrated: boolean;
}

const StoreContext = createContext<StoreContextValue | undefined>(undefined);

const CART_KEY = "sanway_cart_v1";
const WISHLIST_KEY = "sanway_wishlist_v1";

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<WishlistItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<ProductWithRating | null>(null);
  const [discountCode, setDiscountCode] = useState("");
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const savedCart = localStorage.getItem(CART_KEY);
      if (savedCart) setCart(JSON.parse(savedCart));
      const savedWish = localStorage.getItem(WISHLIST_KEY);
      if (savedWish) setWishlist(JSON.parse(savedWish));
    } catch {
      // ignore storage errors
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(CART_KEY, JSON.stringify(cart));
    } catch {
      // ignore
    }
  }, [cart, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(WISHLIST_KEY, JSON.stringify(wishlist));
    } catch {
      // ignore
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
    (
      product: {
        slug: string;
        name: string;
        modelCode: string;
        categorySlug: string;
        imageUrl: string;
        priceInr: number | null;
        discountPriceInr: number | null;
      },
      quantity = 1
    ) => {
      setCart((prev) => {
        const idx = prev.findIndex((i) => i.productSlug === product.slug);
        if (idx > -1) {
          const updated = [...prev];
          updated[idx] = {
            ...updated[idx],
            quantity: updated[idx].quantity + quantity,
          };
          return updated;
        }
        return [
          ...prev,
          {
            productSlug: product.slug,
            name: product.name,
            modelCode: product.modelCode,
            categorySlug: product.categorySlug,
            imageUrl: product.imageUrl,
            priceInr: product.priceInr,
            discountPriceInr: product.discountPriceInr,
            quantity,
          },
        ];
      });
      showToast(`${product.name} added to your bag`);
      setIsCartOpen(true);
    },
    [showToast]
  );

  const updateCartQty = useCallback((productSlug: string, quantity: number) => {
    if (quantity <= 0) {
      setCart((prev) => prev.filter((i) => i.productSlug !== productSlug));
      return;
    }
    setCart((prev) =>
      prev.map((i) =>
        i.productSlug === productSlug ? { ...i, quantity: Math.min(500, quantity) } : i
      )
    );
  }, []);

  const removeFromCart = useCallback(
    (productSlug: string) => {
      setCart((prev) => prev.filter((i) => i.productSlug !== productSlug));
      showToast("Item removed from bag");
    },
    [showToast]
  );

  const clearCart = useCallback(() => {
    setCart([]);
    setDiscountCode("");
  }, []);

  const toggleWishlist = useCallback(
    (product: {
      slug: string;
      name: string;
      modelCode: string;
      categorySlug: string;
      imageUrl: string;
      priceInr: number | null;
      discountPriceInr: number | null;
    }) => {
      setWishlist((prev) => {
        const exists = prev.some((w) => w.productSlug === product.slug);
        if (exists) {
          showToast(`${product.name} removed from wishlist`);
          return prev.filter((w) => w.productSlug !== product.slug);
        }
        showToast(`${product.name} saved to wishlist`);
        return [
          ...prev,
          {
            productSlug: product.slug,
            name: product.name,
            modelCode: product.modelCode,
            categorySlug: product.categorySlug,
            imageUrl: product.imageUrl,
            priceInr: product.priceInr,
            discountPriceInr: product.discountPriceInr,
          },
        ];
      });
    },
    [showToast]
  );

  const isInWishlist = useCallback(
    (productSlug: string) => wishlist.some((w) => w.productSlug === productSlug),
    [wishlist]
  );

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const wishlistCount = wishlist.length;

  return (
    <StoreContext.Provider
      value={{
        cart,
        wishlist,
        cartCount,
        wishlistCount,
        isCartOpen,
        openCart: () => setIsCartOpen(true),
        closeCart: () => setIsCartOpen(false),
        quickViewProduct,
        openQuickView: (p) => setQuickViewProduct(p),
        closeQuickView: () => setQuickViewProduct(null),
        addToCart,
        updateCartQty,
        removeFromCart,
        clearCart,
        toggleWishlist,
        isInWishlist,
        discountCode,
        setDiscountCode,
        hydrated,
      }}
    >
      {children}

      {/* Toast stack */}
      <div className="fixed bottom-20 right-6 z-[95] flex flex-col gap-2.5 pointer-events-none">
        {toasts.map((t) => (
          <div
            key={t.id}
            className="pointer-events-auto flex items-center gap-2.5 rounded-xl border border-sanway-emerald bg-sanway-dark px-4 py-3 text-sm font-medium text-white shadow-2xl"
          >
            <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-sanway-tangerine" />
            <span>{t.text}</span>
          </div>
        ))}
      </div>
    </StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error("useStore must be used inside StoreProvider");
  }
  return ctx;
}
