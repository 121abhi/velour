// app/cart/page.tsx
import type { Metadata } from "next";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import CartPageClient from "../components/CartPageClient";

export const metadata: Metadata = {
  title: "Your Cart — Velour Perfume",
  description: "Review your cart and proceed to checkout.",
};

export default function CartPage() {
  return (
    <>
      <Navbar />
      <main
        id="main-content"
        style={{ paddingTop: "70px", minHeight: "100vh", background: "#faf8f5" }}
      >
        {/* ── PAGE HEADER ── */}
        <div style={{
          borderBottom: "1px solid #e5e0d8",
          padding: "clamp(2rem, 5vw, 3.5rem) 1.25rem clamp(1.5rem, 3vw, 2.5rem)",
          background: "#faf8f5",
        }}>
          <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
            <nav aria-label="Breadcrumb" style={{ marginBottom: "1rem" }}>
              <ol style={{
                listStyle: "none", display: "flex", gap: "0.5rem",
                alignItems: "center", flexWrap: "wrap",
                fontFamily: "Inter, sans-serif",
                fontSize: "0.68rem", color: "#7a7269",
              }}>
                <li>
                  <a href="/" style={{ color: "#7a7269", textDecoration: "none" }}>Home</a>
                </li>
                <li aria-hidden="true" style={{ opacity: 0.4 }}>/</li>
                <li style={{ color: "#0c0b09" }} aria-current="page">Cart</li>
              </ol>
            </nav>
            <h1 style={{
              fontFamily: "Cormorant Garamond, serif",
              fontSize: "clamp(1.75rem, 5vw, 2.75rem)",
              fontWeight: 300, lineHeight: 1.1,
            }}>
              Your Cart
            </h1>
          </div>
        </div>

        <CartPageClient />
      </main>
      <Footer />
    </>
  );
}