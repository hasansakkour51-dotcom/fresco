
import type { CSSProperties } from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";


import "./ProductCollection.css";
import ProductCollectionMotion from "./ProductCollectionMotion";

const products = [
  {
    number: "01",
    name: "Pomegranate",
    subtitle: "THE BOLD ONE",
    description:
      "Deep, vibrant and unapologetically bold. A rich fruit experience with a refreshing finish.",
    image: "/images/hero-pomegranate.webp",
    color: "#b91f42",
    background: "#f5e1df",
    ingredients: "POMEGRANATE",
  },
  {
    number: "02",
    name: "Citrus",
    subtitle: "THE BRIGHT ONE",
    description:
      "A lively burst of citrus character. Bright, zesty and made to bring a little sunshine.",
    image: "/images/hero-citrus.webp",
    color: "#e97820",
    background: "#f8e9d7",
    ingredients: "CITRUS BLEND",
  },
  {
    number: "03",
    name: "Green Blend",
    subtitle: "THE FRESH ONE",
    description:
      "A crisp combination inspired by fresh greens. Light, refreshing and full of character.",
    image: "/images/hero-green-transparent.webp",
    color: "#63852c",
    background: "#e8eddc",
    ingredients: "MINT · CUCUMBER · LIME",
  },
];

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
            <span className="collection-eyebrow">
              A WORLD OF FRESH FLAVOR
            </span>

            <h2 className="collection-heading">
              MEET YOUR
              <br />
              <span>NEW FAVORITE.</span>
            </h2>
          </div>

          <p className="collection-description">
            Three distinctive blends. One simple idea:
            let nature do what it does best.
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
                    height={700}
                    className="collection-product-image"
                    sizes="(max-width: 700px) 85vw, (max-width: 1050px) 45vw, 30vw"
                  />
                </div>

                <span className="collection-vertical-text">
                  PURE BY NATURE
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

                <div className="collection-card-footer">
                  <span>{product.ingredients}</span>
                  <span>FRESCO ORIGINALS</span>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="collection-bottom-note">
          <span>THREE FLAVORS. ENDLESS FRESHNESS.</span>
          <span>CRAFTED AROUND NATURE.</span>
        </div>
      </div>
    </section>
  );
}
