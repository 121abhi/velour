// app/catalog/page.tsx
import type { Metadata } from "next";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import CatalogClient from "../components/CatalogClient";
import { PRODUCTS } from "../lib/products";

export const metadata: Metadata = {
  title: "Catalog — Velour Perfume",
  description:
    "Shop all Velour fragrances — Aqua, Savage, Zyris, Summer Trio Pack and the 3ml Tester Pack. Filter by scent family, sort by price.",
};

export default function CatalogPage() {
  return (
    <>
      <Navbar />
      <main id="main-content" style={{ paddingTop: "72px", minHeight: "100vh" }}>

        {/* ── PAGE HEADER ── */}
        <div style={{
          borderBottom: "1px solid #e5e0d8",
          padding: "3.5rem 1.5rem 2.5rem",
          background: "#faf8f5",
        }}>
          <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
            {/* Breadcrumb */}
            <nav aria-label="Breadcrumb" style={{ marginBottom: "1.25rem" }}>
              <ol style={{
                listStyle: "none", display: "flex", gap: "0.5rem",
                alignItems: "center",
                fontFamily: "Inter, sans-serif",
                fontSize: "0.7rem", color: "#7a7269",
              }}>
                <li><a href="/" style={{ color: "#7a7269", textDecoration: "none" }}>Home</a></li>
                <li aria-hidden="true" style={{ opacity: 0.4 }}>/</li>
                <li style={{ color: "#0c0b09" }} aria-current="page">Catalog</li>
              </ol>
            </nav>

            <div style={{
              display: "flex", alignItems: "flex-end",
              justifyContent: "space-between", flexWrap: "wrap", gap: "1rem",
            }}>
              <div>
                <p style={{
                  fontFamily: "Inter, sans-serif",
                  fontSize: "0.62rem", letterSpacing: "0.3em",
                  textTransform: "uppercase", color: "#c9a84c",
                  marginBottom: "0.5rem",
                }}>
                  All Fragrances
                </p>
                <h1 style={{
                  fontFamily: "Cormorant Garamond, serif",
                  fontSize: "clamp(2rem, 4vw, 2.75rem)",
                  fontWeight: 300, lineHeight: 1.1,
                }}>
                  The Collection
                </h1>
              </div>
              <p style={{
                fontFamily: "Inter, sans-serif",
                fontSize: "0.75rem", color: "#7a7269",
              }}>
                {PRODUCTS.length} products
              </p>
            </div>
          </div>
        </div>

        {/* ── FILTERS + GRID — all interactivity lives in client component ── */}
        <CatalogClient products={PRODUCTS} />

      </main>
      <Footer />
    </>
  );
}