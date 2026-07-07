// app/catalog/page.tsx
import type { Metadata } from "next";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import CatalogClient from "../components/CatalogClient";
import { PRODUCTS } from "../lib/products";

export const metadata: Metadata = {
  title: "Catalog — Velour Perfume",
  description:
    "Shop all Velour fragrances — Aqua, Savage, Zyris, Summer Trio Pack and the 3ml Tester Pack.",
};

export default function CatalogPage() {
  return (
    <>
      <Navbar />
      <main id="main-content" style={{ paddingTop: "70px", minHeight: "100vh", background: "#faf8f5" }}>

        {/* ── PAGE HEADER ── */}
        <div style={{
          borderBottom: "1px solid #e5e0d8",
          padding: "clamp(2rem, 5vw, 3.5rem) 1.25rem clamp(1.5rem, 3vw, 2.5rem)",
          background: "#faf8f5",
        }}>
          <div style={{ maxWidth: "1200px", margin: "0 auto" }}>

            {/* Breadcrumb */}
            <nav aria-label="Breadcrumb" style={{ marginBottom: "1rem" }}>
              <ol style={{
                listStyle: "none", display: "flex", gap: "0.5rem",
                alignItems: "center",
                fontFamily: "Inter, sans-serif",
                fontSize: "0.68rem", color: "#7a7269",
                flexWrap: "wrap",
              }}>
                <li>
                  <a href="/" style={{ color: "#7a7269", textDecoration: "none" }}>Home</a>
                </li>
                <li aria-hidden="true" style={{ opacity: 0.4 }}>/</li>
                <li style={{ color: "#0c0b09" }} aria-current="page">Catalog</li>
              </ol>
            </nav>

            <div style={{
              display: "flex",
              alignItems: "flex-end",
              justifyContent: "space-between",
              flexWrap: "wrap",
              gap: "0.75rem",
            }}>
              <div>
                <p style={{
                  fontFamily: "Inter, sans-serif",
                  fontSize: "0.6rem", letterSpacing: "0.28em",
                  textTransform: "uppercase", color: "#c9a84c",
                  marginBottom: "0.4rem",
                }}>
                  All Fragrances
                </p>
                <h1 style={{
                  fontFamily: "Cormorant Garamond, serif",
                  fontSize: "clamp(1.75rem, 5vw, 2.75rem)",
                  fontWeight: 300, lineHeight: 1.1,
                }}>
                  The Collection
                </h1>
              </div>
              <p style={{
                fontFamily: "Inter, sans-serif",
                fontSize: "0.72rem", color: "#7a7269",
              }}>
                {PRODUCTS.length} products
              </p>
            </div>
          </div>
        </div>

        <CatalogClient products={PRODUCTS} />

      </main>
      <Footer />
    </>
  );
}