"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { Check, Minus, Plus, X } from "lucide-react";
import { useCommerce } from "@/features/commerce/CommerceProvider";
<<<<<<< HEAD
import { showAddedToCartAlert } from "@/features/commerce/cart-feedback";
=======
>>>>>>> 6e7ddd93cbc64057bf904c11de995835a6c55005
import { formatPrice, products, type FlavorId } from "@/features/commerce/products";
import "./CommerceOverlays.css";

export default function FlavorQuickView({ productId }: { productId: FlavorId }) {
  const { addToCart, closeQuickView, openCart } = useCommerce();
  const product = products.find((item) => item.id === productId)!;
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  useEffect(() => {
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (event: KeyboardEvent) => { if (event.key === "Escape") closeQuickView(); };
    window.addEventListener("keydown", onKeyDown);
    return () => { document.body.style.overflow = previous; window.removeEventListener("keydown", onKeyDown); };
  }, [closeQuickView]);

<<<<<<< HEAD
  const handleAdd = async () => {
    addToCart(product.id, quantity);
    setAdded(true);

    const shouldOpenCart = await showAddedToCartAlert(product, quantity);

    closeQuickView();
    setAdded(false);

    if (shouldOpenCart) {
      openCart();
    }
=======
  const handleAdd = () => {
    addToCart(product.id, quantity);
    setAdded(true);
    window.setTimeout(() => { closeQuickView(); openCart(); }, 550);
>>>>>>> 6e7ddd93cbc64057bf904c11de995835a6c55005
  };

  return (
    <div className="commerce-backdrop commerce-modal-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) closeQuickView(); }}>
      <section className="flavor-modal" role="dialog" aria-modal="true" aria-labelledby="quick-view-title">
        <button className="commerce-icon-button flavor-modal-close" onClick={closeQuickView} aria-label="Close product details"><X size={21} /></button>
        <div className="flavor-modal-visual" style={{ background: product.background }}>
          <span className="flavor-modal-number">FRESCO / {product.number}</span>
          <Image src={product.image} alt={`${product.name} FRESCO juice bottle`} width={520} height={780} priority={false} sizes="(max-width: 700px) 70vw, 360px" />
<<<<<<< HEAD
        
        </div>
        <div className="flavor-modal-content">
=======
          <span className="flavor-modal-vertical">COLD-PRESSED ORIGINALS</span>
        </div>
        <div className="flavor-modal-content">
          <span className="commerce-eyebrow" style={{ color: product.color }}>{product.subtitle}</span>
>>>>>>> 6e7ddd93cbc64057bf904c11de995835a6c55005
          <h2 id="quick-view-title">{product.name}<span>.</span></h2>
          <p className="flavor-modal-description">{product.description}</p>
          <div className="flavor-modal-tags">{product.highlights.map((tag) => <span key={tag}>{tag}</span>)}</div>
          <div className="flavor-modal-detail-grid">
            <div><span>CALORIES</span><strong>{product.nutrition.calories}</strong></div>
            <div><span>TOTAL FAT</span><strong>{product.nutrition.fat}</strong></div>
            <div><span>SAT. FAT</span><strong>{product.nutrition.saturatedFat}</strong></div>
            <div><span>CHOLESTEROL</span><strong>{product.nutrition.cholesterol}</strong></div>
            <div><span>SODIUM</span><strong>{product.nutrition.sodium}</strong></div>
            <div><span>TOTAL CARBS</span><strong>{product.nutrition.carbs}</strong></div>
            <div><span>FIBER</span><strong>{product.nutrition.fiber}</strong></div>
            <div><span>TOTAL SUGARS</span><strong>{product.nutrition.sugar}</strong></div>
            <div><span>ADDED SUGARS</span><strong>{product.nutrition.addedSugar}</strong></div>
            <div><span>PROTEIN</span><strong>{product.nutrition.protein}</strong></div>
            <div><span>VITAMIN C</span><strong>{product.nutrition.vitaminC}</strong></div>
            <div><span>SERVING</span><strong>{product.nutrition.serving}</strong></div>
          </div>
          <div className="flavor-modal-ingredients"><h3>Inside the bottle</h3><p>{product.ingredients.join(" · ")}</p></div>
          <div className="flavor-modal-benefits"><h3>Why it stands out</h3><ul>{product.benefits.map((benefit) => <li key={benefit}>{benefit}</li>)}</ul></div>
          <div className="flavor-modal-purchase">
            <div className="flavor-modal-price"><strong>{formatPrice(product.price)}</strong><span>/ bottle</span></div>
<<<<<<< HEAD
            <div className="quantity-control" role="group" aria-label={`${product.name} quantity`}>
              <button type="button" onClick={() => setQuantity((n) => Math.max(1, n - 1))} aria-label="Decrease quantity"><Minus size={13} /></button>
              <span aria-live="polite" aria-atomic="true">{quantity}</span>
              <button type="button" onClick={() => setQuantity((n) => Math.min(99, n + 1))} aria-label="Increase quantity"><Plus size={13} /></button>
            </div>
            <button className="commerce-primary-button" type="button" onClick={handleAdd} disabled={added}>
              {added ? <><Check size={17} /> Added</> : <>Add to Cart</>}
            </button>
=======
            <div className="quantity-control"><button onClick={() => setQuantity((n) => Math.max(1, n - 1))} aria-label="Decrease quantity"><Minus size={13} /></button><span>{quantity}</span><button onClick={() => setQuantity((n) => Math.min(99, n + 1))} aria-label="Increase quantity"><Plus size={13} /></button></div>
            <button className="commerce-primary-button" onClick={handleAdd}>{added ? <><Check size={17} /> Added</> : <>Add to Cart </>}</button>
>>>>>>> 6e7ddd93cbc64057bf904c11de995835a6c55005
          </div>
          <p className="nutrition-disclaimer">Concept nutrition values for portfolio demonstration only. Replace with verified product and laboratory data before sale.</p>
        </div>
      </section>
    </div>
  );
}
