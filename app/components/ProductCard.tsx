"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { type Product, discountPercent } from "../lib/products";

export default function ProductCard({ product }: { product: Product }) {
  const [hovered, setHovered] = useState(false);
  const [added, setAdded]     = useState(false);
  const discount = discountPercent(product);

  function handleAdd(e: React.MouseEvent) {
    e.preventDefault();
    // TODO: dispatch to CartContext
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  }

  return (
    <article
      className="product-card"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Image */}
      <Link
        href={`/catalog/${product.slug}`}
        style={{ display: "block", position: "relative", textDecoration: "none" }}
        aria-label={`View ${product.name}`}
      >
        <div style={{
          position: "relative",
          aspectRatio: "3/4",
          overflow: "hidden",
          background: "#f2ede4",
        }}>
          <Image
            src={product.images[0]}
            alt={product.name}
            fill
            style={{
              objectFit: "cover",
              transition: "transform 0.5s cubic-bezier(0.22,1,0.36,1)",
              transform: hovered ? "scale(1.06)" : "scale(1)",
            }}
            sizes="(max-width: 768px) 100vw, 25vw"
          />

          {/* Overlay on hover — "View Product" */}
          <div style={{
            position: "absolute",
            inset: 0,
            background: "rgba(12,11,9,0.35)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            opacity: hovered ? 1 : 0,
            transition: "opacity 0.3s ease",
          }}>
            <span style={{
              fontFamily: "Inter, sans-serif",
              fontSize: "0.65rem",
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              color: "#faf8f5",
              border: "1px solid rgba(250,248,245,0.7)",
              padding: "0.6rem 1.25rem",
            }}>
              View Product
            </span>
          </div>

          {/* Badges */}
          <div style={{
            position: "absolute",
            top: "0.85rem",
            left: "0.85rem",
            display: "flex",
            flexDirection: "column",
            gap: "0.4rem",
          }}>
            {discount && (
              <span aria-label={`${discount}% off`} style={{
                background: "#0c0b09",
                color: "#faf8f5",
                fontFamily: "Inter, sans-serif",
                fontSize: "0.58rem",
                letterSpacing: "0.1em",
                fontWeight: 500,
                padding: "0.22rem 0.55rem",
              }}>
                -{discount}%
              </span>
            )}
            {product.badge === "Bundle" && (
              <span style={{
                background: "#c9a84c",
                color: "#0c0b09",
                fontFamily: "Inter, sans-serif",
                fontSize: "0.58rem",
                letterSpacing: "0.1em",
                fontWeight: 500,
                padding: "0.22rem 0.55rem",
              }}>
                Bundle
              </span>
            )}
          </div>
        </div>
      </Link>

      {/* Info */}
      <div style={{ padding: "1.1rem 1.1rem 1.25rem" }}>
        <Link href={`/catalog/${product.slug}`}
          style={{ textDecoration: "none", color: "inherit" }}>
          <h3 style={{
            fontFamily: "Cormorant Garamond, serif",
            fontSize: "1.2rem",
            fontWeight: 400,
            marginBottom: "0.2rem",
            transition: "color 0.2s",
            color: hovered ? "#c9a84c" : "#0c0b09",
          }}>
            {product.name}
          </h3>
        </Link>

        <p style={{
          fontFamily: "Inter, sans-serif",
          fontSize: "0.66rem",
          color: "#7a7269",
          letterSpacing: "0.05em",
          marginBottom: "0.85rem",
        }}>
          {product.size}
        </p>

        {/* Price row */}
        <div style={{
          display: "flex",
          alignItems: "baseline",
          gap: "0.65rem",
          marginBottom: "1rem",
        }}>
          <span style={{
            fontFamily: "Inter, sans-serif",
            fontSize: "0.92rem",
            fontWeight: 500,
          }}>
            ₹{product.price.toLocaleString("en-IN")}
          </span>
          {product.originalPrice && (
            <span
              aria-label={`Original price ₹${product.originalPrice}`}
              style={{
                fontFamily: "Inter, sans-serif",
                fontSize: "0.78rem",
                color: "#a09890",
                textDecoration: "line-through",
              }}
            >
              ₹{product.originalPrice.toLocaleString("en-IN")}
            </span>
          )}
        </div>

        {/* Add to cart */}
        <button
          onClick={handleAdd}
          aria-label={`Add ${product.name} to cart`}
          style={{
            width: "100%",
            padding: "0.72rem",
            fontFamily: "Inter, sans-serif",
            fontSize: "0.65rem",
            fontWeight: 500,
            letterSpacing: "0.18em",
            textTransform: "uppercase",
            color: added ? "#0c0b09" : "#faf8f5",
            background: added ? "#c9a84c" : "#0c0b09",
            border: "none",
            cursor: "pointer",
            transition: "background 0.25s, color 0.25s",
          }}
        >
          {added ? "Added ✓" : "Add to Cart"}
        </button>
      </div>
    </article>
  );
}