"use client";

import { useState } from "react";
import { Minus, Plus, ShoppingBag } from "lucide-react";
import { useCommerceActions } from "@/features/commerce/CommerceProvider";
import { formatPrice, type Product } from "@/features/commerce/products";

export default function ProductCardActions({ product }: { product: Product }) {
  const [quantity, setQuantity] = useState(1);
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
    </div>
  );
}
