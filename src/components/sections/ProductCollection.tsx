
import type { CSSProperties } from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { products } from "@/features/commerce/products";
import ProductCardActions from "@/components/commerce/ProductCardActions";
import "./ProductCollection.css";
import ProductCollectionMotion from "./ProductCollectionMotion";

export default function ProductCollection() {
  return (
    <section
      className="collection-section"
      id="collection"
    >
      <ProductCollectionMotion />
      <div className="collection-container">
        <header className="collection-header">
          <div className="collection-heading-group">
            
            <h2 className="collection-heading">
              MEET YOUR
              <br />
              <span>NEW FAVORITE.</span>
            </h2>
          </div>

          <p className="collection-description">
            Three carefully composed blends, each with its own character —
            from deep and tangy to bright, crisp and green.
          </p>
        </header>

        <div className="collection-grid">
          {products.map((product) => (
            <article
              className="collection-card"
              key={product.number}
              style={
                {
                  "--product-color": product.color,
                  "--product-background": product.background,
                } as CSSProperties
              }
            >
              <div className="collection-card-visual">
                <div className="collection-card-number">
                  {product.number}
                </div>

                <span className="collection-card-label">
                  FRESCO / ORIGINALS
                </span>

                <div className="collection-image-wrap">
                  <Image
                    src={product.image}
                    alt={`${product.name} FRESCO juice bottle`}
                    width={600}
                    height={900}
                    quality={70}
                    className="collection-product-image"
                    sizes="(max-width: 700px) 76vw, (max-width: 1050px) 38vw, 27vw"
                  />
                </div>

                <span className="collection-vertical-text">
                  PRESSED WITH PURPOSE
                </span>

                <div className="collection-flavor-mark" />
              </div>

              <div className="collection-card-info">
                <div className="collection-card-title-row">
                  <div>
                    <span className="collection-subtitle">
                      {product.subtitle}
                    </span>
                    <h3>{product.name}</h3>
                  </div>

                  <span className="collection-arrow" aria-hidden="true">
                    <ArrowUpRight size={20} strokeWidth={1.6} />
                  </span>
                </div>

                <p className="collection-product-description">
                  {product.description}
                </p>

                <ul className="collection-ingredients" aria-label={`${product.name} ingredients`}>
                  {product.ingredients.map((ingredient) => <li key={ingredient}>{ingredient}</li>)}
                </ul>
                <details className="collection-nutrition">
                  <summary>Nutrition &amp; product notes</summary>
                  <div className="collection-nutrition-content">
                    <span>{product.nutrition.calories} CAL</span>
                    <span>VIT C {product.nutrition.vitaminC}</span>
                    <span>{product.highlights[0].toUpperCase()}</span>
                    <span>Serving: {product.nutrition.serving}</span>
                  </div>
                </details>
                <ProductCardActions product={product} />
              </div>
            </article>
          ))}
        </div>

        <div className="collection-bottom-note">
          <span>THREE BLENDS, THREE DISTINCT PERSONALITIES.</span>
          <span>FIND YOUR EVERYDAY FAVORITE.</span>
        </div>
      </div>
    </section>
  );
}
