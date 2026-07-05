// app/components/ProductActions.tsx
"use client";

import { useState } from "react";
import type { Product } from "../lib/products";

export default function ProductActions({ product }: { product: Product }) {
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  function decrement() {
    setQty((q) => Math.max(1, q - 1));
  }

  function increment() {
    // Cap at 10 per order — prevents absurd quantities
    setQty((q) => Math.min(10, q + 1));
  }

  function handleAddToCart() {
    // TODO: dispatch to CartContext with { product, qty }
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  }

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>

      {/* Quantity selector */}
      <div>
        <p style={{
          fontFamily: "Inter, sans-serif",
          fontSize: "0.65rem",
          letterSpacing: "0.15em",
          textTransform: "uppercase",
          color: "#7a7269",
          marginBottom: "0.6rem",
        }}>
          Quantity
        </p>
        <div style={{ display: "flex", alignItems: "center", gap: "0" }}>
          <button
            onClick={decrement}
            disabled={qty <= 1}
            aria-label="Decrease quantity"
            style={{
              width: "42px",
              height: "42px",
              border: "1px solid #e5e0d8",
              background: qty <= 1 ? "#f9f7f4" : "#fff",
              cursor: qty <= 1 ? "not-allowed" : "pointer",
              fontFamily: "Inter, sans-serif",
              fontSize: "1.1rem",
              color: qty <= 1 ? "#c0b8b0" : "#0c0b09",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              transition: "background 0.15s",
            }}
          >
            −
          </button>

          <span
            aria-live="polite"
            aria-label={`Quantity: ${qty}`}
            style={{
              width: "52px",
              height: "42px",
              border: "1px solid #e5e0d8",
              borderLeft: "none",
              borderRight: "none",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontFamily: "Inter, sans-serif",
              fontSize: "0.875rem",
              fontWeight: 500,
            }}
          >
            {qty}
          </span>

          <button
            onClick={increment}
            disabled={qty >= 10}
            aria-label="Increase quantity"
            style={{
              width: "42px",
              height: "42px",
              border: "1px solid #e5e0d8",
              background: qty >= 10 ? "#f9f7f4" : "#fff",
              cursor: qty >= 10 ? "not-allowed" : "pointer",
              fontFamily: "Inter, sans-serif",
              fontSize: "1.1rem",
              color: qty >= 10 ? "#c0b8b0" : "#0c0b09",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              transition: "background 0.15s",
            }}
          >
            +
          </button>
        </div>
      </div>

      {/* Add to cart */}
      <button
        onClick={handleAddToCart}
        className="btn-dark"
        style={{
          width: "100%",
          padding: "1rem",
          fontSize: "0.72rem",
          textAlign: "center",
          background: added ? "#16a34a" : "#0c0b09",
          borderColor: added ? "#16a34a" : "#0c0b09",
          transition: "background 0.25s, border-color 0.25s",
        }}
        aria-label={`Add ${qty} ${product.name} to cart`}
      >
        {added ? "Added to Cart ✓" : "Add to Cart"}
      </button>

      {/* Trust signals */}
      <div style={{
        display: "flex",
        flexDirection: "column",
        gap: "0.45rem",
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
            fontSize: "0.72rem",
            color: "#7a7269",
            lineHeight: 1.5,
          }}>
            {line}
          </p>
        ))}
      </div>
    </div>
  );
}