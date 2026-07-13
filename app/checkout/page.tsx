// app/checkout/page.tsx
import type { Metadata } from "next";
import Navbar from "../components/Navbar";
import CheckoutClient from "../components/CheckoutClient";

export const metadata: Metadata = {
  title: "Checkout — Velour Perfume",
  description: "Complete your order securely.",
};

export default function CheckoutPage() {
  return (
    <>
      <Navbar />
      <main
        id="main-content"
        style={{ paddingTop: "70px", minHeight: "100vh", background: "#faf8f5" }}
      >
        {/* Header */}
        <div style={{
          borderBottom: "1px solid #e5e0d8",
          padding: "clamp(2rem, 5vw, 3rem) 1.25rem clamp(1.5rem, 3vw, 2rem)",
        }}>
          <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
            <nav aria-label="Breadcrumb">
              <ol style={{
                listStyle: "none", display: "flex", gap: "0.5rem",
                alignItems: "center", flexWrap: "wrap",
                fontFamily: "Inter, sans-serif",
                fontSize: "0.68rem", color: "#7a7269",
              }}>
                <li><a href="/" style={{ color: "#7a7269", textDecoration: "none" }}>Home</a></li>
                <li aria-hidden="true" style={{ opacity: 0.4 }}>/</li>
                <li><a href="/cart" style={{ color: "#7a7269", textDecoration: "none" }}>Cart</a></li>
                <li aria-hidden="true" style={{ opacity: 0.4 }}>/</li>
                <li style={{ color: "#0c0b09" }} aria-current="page">Checkout</li>
              </ol>
            </nav>

            <div style={{
              display: "flex", alignItems: "center",
              justifyContent: "space-between", flexWrap: "wrap",
              gap: "1rem", marginTop: "1rem",
            }}>
              <h1 style={{
                fontFamily: "Cormorant Garamond, serif",
                fontSize: "clamp(1.75rem, 5vw, 2.75rem)",
                fontWeight: 300, lineHeight: 1.1,
              }}>
                Checkout
              </h1>
              {/* Security badge */}
              <div style={{
                display: "flex", alignItems: "center", gap: "0.4rem",
              }}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none"
                  stroke="#16a34a" strokeWidth="2" strokeLinecap="round"
                  aria-hidden="true">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
                </svg>
                <span style={{
                  fontFamily: "Inter, sans-serif",
                  fontSize: "0.68rem", color: "#16a34a", fontWeight: 500,
                }}>
                  Secure Checkout
                </span>
              </div>
            </div>
          </div>
        </div>

        <CheckoutClient />
      </main>
    </>
  );
}