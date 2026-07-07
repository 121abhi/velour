// app/components/ProductCard.tsx
"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { type Product, discountPercent } from "../lib/products";
import { useCart } from "../context/CartContext";

export default function ProductCard({ product }: { product: Product }) {
  const [hovered, setHovered] = useState(false);
  const [added, setAdded]     = useState(false);
  const { addItem } = useCart();
  const discount = discountPercent(product);

  function handleAdd(e: React.MouseEvent) {
    e.preventDefault();
    addItem(product, 1);
    setAdded(true);
    setTimeout(() => setAdded(false), 2200);
  }

  return (
    <article
      className="product-card"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: "#fff",
        border: "1px solid #e5e0d8",
        transition: "transform 0.3s cubic-bezier(0.22,1,0.36,1), box-shadow 0.3s ease, border-color 0.3s",
        transform: hovered ? "translateY(-6px)" : "translateY(0)",
        boxShadow: hovered ? "0 20px 48px rgba(0,0,0,0.1)" : "none",
        borderColor: hovered ? "#d8d0c8" : "#e5e0d8",
      }}
    >
      {/* Image */}
      <Link
        href={`/catalog/${product.slug}`}
        style={{ display: "block", textDecoration: "none", position: "relative" }}
        aria-label={`View ${product.name}`}
      >
        <div style={{
          position: "relative",
          /* 4:5 on mobile, 3:4 on desktop — less tall on small screens */
          aspectRatio: "4/5",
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
            sizes="(max-width: 480px) 100vw, (max-width: 768px) 50vw, 25vw"
          />

          {/* Hover overlay — desktop only feel, still renders on mobile */}
          <div style={{
            position: "absolute", inset: 0,
            background: "rgba(12,11,9,0.3)",
            display: "flex", alignItems: "center", justifyContent: "center",
            opacity: hovered ? 1 : 0,
            transition: "opacity 0.3s ease",
          }}>
            <span style={{
              fontFamily: "Inter, sans-serif",
              fontSize: "0.62rem", letterSpacing: "0.2em",
              textTransform: "uppercase", color: "#faf8f5",
              border: "1px solid rgba(250,248,245,0.7)",
              padding: "0.6rem 1.25rem",
            }}>
              View Product
            </span>
          </div>

          {/* Badges */}
          <div style={{
            position: "absolute", top: "0.75rem", left: "0.75rem",
            display: "flex", flexDirection: "column", gap: "0.35rem",
          }}>
            {discount && (
              <span aria-label={`${discount}% off`} style={{
                background: "#0c0b09", color: "#faf8f5",
                fontFamily: "Inter, sans-serif",
                fontSize: "0.58rem", fontWeight: 500,
                letterSpacing: "0.1em", padding: "0.22rem 0.55rem",
              }}>
                -{discount}%
              </span>
            )}
            {product.badge === "Bundle" && (
              <span style={{
                background: "#c9a84c", color: "#0c0b09",
                fontFamily: "Inter, sans-serif",
                fontSize: "0.58rem", fontWeight: 600,
                letterSpacing: "0.1em", padding: "0.22rem 0.55rem",
              }}>
                Bundle
              </span>
            )}
          </div>
        </div>
      </Link>

      {/* Info */}
      <div style={{ padding: "0.9rem 0.9rem 1rem" }}>
        <Link href={`/catalog/${product.slug}`}
          style={{ textDecoration: "none", color: "inherit" }}>
          <h3 style={{
            fontFamily: "Cormorant Garamond, serif",
            fontSize: "1.1rem", fontWeight: 400,
            color: hovered ? "#c9a84c" : "#0c0b09",
            marginBottom: "0.2rem",
            transition: "color 0.25s",
          }}>
            {product.name}
          </h3>
        </Link>

        <p style={{
          fontFamily: "Inter, sans-serif", fontSize: "0.65rem",
          color: "#7a7269", letterSpacing: "0.04em", marginBottom: "0.75rem",
        }}>
          {product.size}
        </p>

        <div style={{
          display: "flex", alignItems: "baseline",
          gap: "0.5rem", marginBottom: "0.85rem",
        }}>
          <span style={{
            fontFamily: "Inter, sans-serif",
            fontSize: "0.9rem", fontWeight: 500,
          }}>
            ₹{product.price.toLocaleString("en-IN")}
          </span>
          {product.originalPrice && (
            <span aria-label={`Original price ₹${product.originalPrice}`} style={{
              fontFamily: "Inter, sans-serif", fontSize: "0.75rem",
              color: "#a09890", textDecoration: "line-through",
            }}>
              ₹{product.originalPrice.toLocaleString("en-IN")}
            </span>
          )}
        </div>

        {/* Add to cart — full width, min 44px tall for touch */}
        <button
          onClick={handleAdd}
          aria-label={`Add ${product.name} to cart`}
          style={{
            width: "100%",
            minHeight: "44px",
            padding: "0.7rem",
            fontFamily: "Inter, sans-serif",
            fontSize: "0.65rem", fontWeight: 500,
            letterSpacing: "0.18em", textTransform: "uppercase",
            color: added ? "#0c0b09" : "#faf8f5",
            background: added ? "#c9a84c" : "#0c0b09",
            border: "none", cursor: "pointer",
            transition: "background 0.25s, color 0.25s",
          }}
        >
          {added ? "Added ✓" : "Add to Cart"}
        </button>
      </div>
    </article>
  );
}