"use client";

import dynamic from "next/dynamic";
import { createContext, useCallback, useContext, useMemo, useState } from "react";
import type { ReactNode } from "react";
import type { FlavorId } from "./products";

const CartDrawer = dynamic(() => import("@/components/commerce/CartDrawer"));
const FlavorQuickView = dynamic(() => import("@/components/commerce/FlavorQuickView"));

type CartLine = { productId: FlavorId; quantity: number };
type CommerceActions = {
  addToCart: (productId: FlavorId, quantity?: number) => void;
  updateQuantity: (productId: FlavorId, quantity: number) => void;
  removeFromCart: (productId: FlavorId) => void;
  openCart: () => void;
  closeCart: () => void;
  openQuickView: (productId: FlavorId) => void;
  closeQuickView: () => void;
};
type CommerceCartState = {
  cart: CartLine[];
  itemCount: number;
  isCartOpen: boolean;
  quickViewId: FlavorId | null;
};

const CommerceActionsContext = createContext<CommerceActions | null>(null);
const CommerceCartContext = createContext<CommerceCartState | null>(null);

export function CommerceProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartLine[]>([]);
  const [isCartOpen, setCartOpen] = useState(false);
  const [quickViewId, setQuickViewId] = useState<FlavorId | null>(null);

  const addToCart = useCallback((productId: FlavorId, quantity = 1) => {
    const safeQuantity = Math.max(1, Math.min(99, Math.floor(quantity)));
    setCart((current) => {
      const existing = current.find((line) => line.productId === productId);
      return existing
        ? current.map((line) => line.productId === productId ? { ...line, quantity: Math.min(99, line.quantity + safeQuantity) } : line)
        : [...current, { productId, quantity: safeQuantity }];
    });
  }, []);

  const updateQuantity = useCallback((productId: FlavorId, quantity: number) => {
    if (quantity <= 0) {
      setCart((current) => current.filter((line) => line.productId !== productId));
      return;
    }
    setCart((current) => current.map((line) => line.productId === productId ? { ...line, quantity: Math.min(99, Math.floor(quantity)) } : line));
  }, []);

  const removeFromCart = useCallback((productId: FlavorId) => {
    setCart((current) => current.filter((line) => line.productId !== productId));
  }, []);
  const openCart = useCallback(() => setCartOpen(true), []);
  const closeCart = useCallback(() => setCartOpen(false), []);
  const openQuickView = useCallback((id: FlavorId) => setQuickViewId(id), []);
  const closeQuickView = useCallback(() => setQuickViewId(null), []);

  const actions = useMemo<CommerceActions>(() => ({
    addToCart, updateQuantity, removeFromCart, openCart, closeCart, openQuickView, closeQuickView,
  }), [addToCart, updateQuantity, removeFromCart, openCart, closeCart, openQuickView, closeQuickView]);
  const cartState = useMemo<CommerceCartState>(() => ({
    cart,
    itemCount: cart.reduce((total, line) => total + line.quantity, 0),
    isCartOpen,
    quickViewId,
  }), [cart, isCartOpen, quickViewId]);

  return (
    <CommerceActionsContext.Provider value={actions}>
      <CommerceCartContext.Provider value={cartState}>
        {children}
        {isCartOpen && <CartDrawer />}
        {quickViewId && <FlavorQuickView productId={quickViewId} />}
      </CommerceCartContext.Provider>
    </CommerceActionsContext.Provider>
  );
}

export function useCommerceActions() {
  const context = useContext(CommerceActionsContext);
  if (!context) throw new Error("useCommerceActions must be used within CommerceProvider");
  return context;
}

export function useCommerceCart() {
  const context = useContext(CommerceCartContext);
  if (!context) throw new Error("useCommerceCart must be used within CommerceProvider");
  return context;
}

export function useCommerce() {
  return { ...useCommerceActions(), ...useCommerceCart() };
}
