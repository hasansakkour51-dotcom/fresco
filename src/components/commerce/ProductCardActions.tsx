"use client";

import { useState } from "react";
import { Minus, Plus, ShoppingBag } from "lucide-react";
<<<<<<< HEAD

import { useCommerceActions } from "@/features/commerce/CommerceProvider";
import { showAddedToCartAlert } from "@/features/commerce/cart-feedback";
=======
import { useCommerceActions } from "@/features/commerce/CommerceProvider";
>>>>>>> 6e7ddd93cbc64057bf904c11de995835a6c55005
import { formatPrice, type Product } from "@/features/commerce/products";

export default function ProductCardActions({ product }: { product: Product }) {
  const [quantity, setQuantity] = useState(1);
<<<<<<< HEAD
  const [isAdding, setIsAdding] = useState(false);
  const { addToCart, openQuickView, openCart } = useCommerceActions();

  const handleAddToCart = async () => {
    if (isAdding) return;

    setIsAdding(true);
    addToCart(product.id, quantity);

    try {
      const shouldOpenCart = await showAddedToCartAlert(product, quantity);

      if (shouldOpenCart) {
        openCart();
      }
    } finally {
      setIsAdding(false);
    }
  };

  return (
    <div className="collection-commerce">
      <div className="collection-price">
        <strong>{formatPrice(product.price)}</strong>
        <span>/ bottle</span>
      </div>

      <div className="collection-commerce-row">
        <div
          className="quantity-control collection-quantity"
          role="group"
          aria-label={`${product.name} quantity`}
        >
          <button
            type="button"
            onClick={() => setQuantity((current) => Math.max(1, current - 1))}
            aria-label={`Decrease ${product.name} quantity`}
          >
            <Minus size={12} />
          </button>

          <span aria-live="polite" aria-atomic="true">{quantity}</span>

          <button
            type="button"
            onClick={() => setQuantity((current) => Math.min(99, current + 1))}
            aria-label={`Increase ${product.name} quantity`}
          >
            <Plus size={12} />
          </button>
        </div>

        <button
          type="button"
          className="collection-add-button"
          onClick={handleAddToCart}
          disabled={isAdding}
          aria-busy={isAdding}
        >
          <ShoppingBag size={15} />
          {isAdding ? "Adding..." : "Add to Cart"}
        </button>
      </div>

      <button
        type="button"
        className="collection-quick-view"
        onClick={() => openQuickView(product.id)}
      >
        Discover this flavor
      </button>
=======
  const { addToCart, openQuickView } = useCommerceActions();
  return (
    <div className="collection-commerce">
      <div className="collection-price"><strong>{formatPrice(product.price)}</strong><span>/ bottle</span></div>
      <div className="collection-commerce-row">
        <div className="quantity-control collection-quantity" aria-label={`${product.name} quantity`}>
          <button type="button" onClick={() => setQuantity((n) => Math.max(1, n - 1))} aria-label={`Decrease ${product.name} quantity`}><Minus size={12} /></button>
          <span>{quantity}</span>
          <button type="button" onClick={() => setQuantity((n) => Math.min(99, n + 1))} aria-label={`Increase ${product.name} quantity`}><Plus size={12} /></button>
        </div>
        <button type="button" className="collection-add-button" onClick={() => addToCart(product.id, quantity)}><ShoppingBag size={15} /> Add to Cart</button>
      </div>
      <button type="button" className="collection-quick-view" onClick={() => openQuickView(product.id)}>Discover this flavor </button>
>>>>>>> 6e7ddd93cbc64057bf904c11de995835a6c55005
    </div>
  );
}
