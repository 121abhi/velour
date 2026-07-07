// app/components/ProductActions.tsx
"use client";

import { useState } from "react";
import type { Product } from "../lib/products";
import { useCart } from "../context/CartContext";

export default function ProductActions({ product }: { product: Product }) {
  const [qty, setQty]     = useState(1);
  const [added, setAdded] = useState(false);
  const { addItem } = useCart();

  function handleAddToCart() {
    addItem(product, qty);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  }

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>

      {/* Quantity */}
      <div>
        <p style={{
          fontFamily: "Inter, sans-serif",
          fontSize: "0.65rem", letterSpacing: "0.15em",
          textTransform: "uppercase", color: "#7a7269",
          marginBottom: "0.6rem",
        }}>
          Quantity
        </p>
        <div style={{ display: "flex", alignItems: "center" }}>
          <button
            onClick={() => setQty((q) => Math.max(1, q - 1))}
            disabled={qty <= 1}
            aria-label="Decrease quantity"
            style={{
              width: "48px", height: "48px",
              border: "1px solid #e5e0d8",
              background: qty <= 1 ? "#f9f7f4" : "#fff",
              cursor: qty <= 1 ? "not-allowed" : "pointer",
              fontFamily: "Inter, sans-serif", fontSize: "1.2rem",
              color: qty <= 1 ? "#c0b8b0" : "#0c0b09",
              display: "flex", alignItems: "center", justifyContent: "center",
              transition: "background 0.15s",
              flexShrink: 0,
            }}
          >
            −
          </button>

          <span
            aria-live="polite"
            aria-label={`Quantity: ${qty}`}
            style={{
              width: "56px", height: "48px",
              border: "1px solid #e5e0d8",
              borderLeft: "none", borderRight: "none",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontFamily: "Inter, sans-serif",
              fontSize: "0.9rem", fontWeight: 500,
            }}
          >
            {qty}
          </span>

          <button
            onClick={() => setQty((q) => Math.min(10, q + 1))}
            disabled={qty >= 10}
            aria-label="Increase quantity"
            style={{
              width: "48px", height: "48px",
              border: "1px solid #e5e0d8",
              background: qty >= 10 ? "#f9f7f4" : "#fff",
              cursor: qty >= 10 ? "not-allowed" : "pointer",
              fontFamily: "Inter, sans-serif", fontSize: "1.2rem",
              color: qty >= 10 ? "#c0b8b0" : "#0c0b09",
              display: "flex", alignItems: "center", justifyContent: "center",
              transition: "background 0.15s",
              flexShrink: 0,
            }}
          >
            +
          </button>
        </div>
      </div>

      {/* Add to cart */}
      <button
        onClick={handleAddToCart}
        aria-label={`Add ${qty} ${product.name} to cart`}
        style={{
          width: "100%",
          minHeight: "52px",
          padding: "0.9rem",
          fontFamily: "Inter, sans-serif",
          fontSize: "0.72rem", fontWeight: 500,
          letterSpacing: "0.18em", textTransform: "uppercase",
          color: "#faf8f5",
          background: added ? "#16a34a" : "#0c0b09",
          border: "none", cursor: "pointer",
          transition: "background 0.25s",
          borderRadius: "2px",
        }}
        onMouseEnter={(e) => {
          if (!added) (e.currentTarget as HTMLElement).style.background = "#c9a84c";
        }}
        onMouseLeave={(e) => {
          if (!added) (e.currentTarget as HTMLElement).style.background = "#0c0b09";
        }}
      >
        {added ? "Added to Cart ✓" : "Add to Cart"}
      </button>

      {/* Trust signals — wrap on mobile */}
      <div style={{
        display: "flex",
        flexDirection: "column",
        gap: "0.4rem",
        paddingTop: "0.5rem",
        borderTop: "1px solid #e5e0d8",
      }}>
        {[
          "🚚  Free delivery on orders above ₹499",
          "↩  Easy returns within 7 days",
          "✦  100% authentic fragrances",
        ].map((line) => (
          <p key={line} style={{
            fontFamily: "Inter, sans-serif",
            fontSize: "0.72rem", color: "#7a7269", lineHeight: 1.6,
          }}>
            {line}
          </p>
        ))}
      </div>
    </div>
  );
}