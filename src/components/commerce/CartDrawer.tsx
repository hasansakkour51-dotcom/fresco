"use client";

import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import { Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import { useCommerce } from "@/features/commerce/CommerceProvider";
import { formatPrice, products } from "@/features/commerce/products";
import "./CommerceOverlays.css";

export default function CartDrawer() {
  const { cart, closeCart, updateQuantity, removeFromCart } = useCommerce();
  const [toast, setToast] = useState("");
  const lines = useMemo(() => cart.map((line) => ({
    ...line,
    product: products.find((product) => product.id === line.productId)!,
  })), [cart]);
  const subtotal = lines.reduce((sum, line) => sum + line.product.price * line.quantity, 0);

  useEffect(() => {
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (event: KeyboardEvent) => { if (event.key === "Escape") closeCart(); };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [closeCart]);

  const checkout = () => {
    setToast("Your demo order is ready — checkout is not connected yet.");
    window.setTimeout(() => setToast(""), 3200);
  };

  return (
    <div className="commerce-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) closeCart(); }}>
      <aside className="cart-drawer" role="dialog" aria-modal="true" aria-labelledby="cart-title">
        <header className="commerce-panel-header">
<<<<<<< HEAD
          <div><h2 id="cart-title">Shopping bag <span>({cart.reduce((n, line) => n + line.quantity, 0)})</span></h2></div>
=======
          <div><span className="commerce-eyebrow">YOUR SELECTION</span><h2 id="cart-title">Shopping bag <span>({cart.reduce((n, line) => n + line.quantity, 0)})</span></h2></div>
>>>>>>> 6e7ddd93cbc64057bf904c11de995835a6c55005
          <button className="commerce-icon-button" onClick={closeCart} aria-label="Close cart"><X size={21} /></button>
        </header>

        {lines.length ? <>
          <div className="cart-lines">
            {lines.map(({ product, quantity }) => (
              <article className="cart-line" key={product.id}>
                <div className="cart-line-image" style={{ background: product.background }}><Image src={product.image} alt={`${product.name} bottle`} width={88} height={132} /></div>
                <div className="cart-line-content">
                  <div className="cart-line-heading"><div><span>{product.subtitle}</span><h3>{product.name}</h3></div><strong>{formatPrice(product.price * quantity)}</strong></div>
                  <div className="cart-line-controls">
                    <div className="quantity-control" aria-label={`${product.name} quantity`}>
                      <button onClick={() => updateQuantity(product.id, quantity - 1)} aria-label="Decrease quantity"><Minus size={13} /></button>
                      <span>{quantity}</span>
                      <button onClick={() => updateQuantity(product.id, quantity + 1)} aria-label="Increase quantity"><Plus size={13} /></button>
                    </div>
                    <button className="cart-remove" onClick={() => removeFromCart(product.id)}><Trash2 size={14} /> Remove</button>
                  </div>
                </div>
              </article>
            ))}
          </div>
          <footer className="cart-summary">
            <div className="cart-subtotal"><span>Subtotal</span><strong>{formatPrice(subtotal)}</strong></div>
            <p>Shipping and taxes calculated at checkout.</p>
            <button className="commerce-primary-button" onClick={checkout}>Proceed to checkout <span>↗</span></button>
            <span className="cart-demo-note">DEMO CHECKOUT · NO PAYMENT WILL BE TAKEN</span>
          </footer>
<<<<<<< HEAD
        </> : <div className="cart-empty"><ShoppingBag size={34} strokeWidth={1.2} /><h3>Your bag is taking a breather.</h3><p>Choose a fresh favorite and it will appear here.</p><button className="commerce-primary-button" onClick={closeCart}>Explore the flavors</button></div>}
=======
        </> : <div className="cart-empty"><ShoppingBag size={34} strokeWidth={1.2} /><h3>Your bag is taking a breather.</h3><p>Choose a fresh favorite and it will appear here.</p><button className="commerce-primary-button" onClick={closeCart}>Explore the flavors <span>↗</span></button></div>}
>>>>>>> 6e7ddd93cbc64057bf904c11de995835a6c55005
        {toast && <div className="commerce-toast" role="status">{toast}</div>}
      </aside>
    </div>
  );
}
