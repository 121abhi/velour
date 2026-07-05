// app/components/CatalogClient.tsx
"use client";

import { useState, useMemo, useCallback } from "react";
import ProductCard from "./ProductCard";
import type { Product } from "../lib/products";

// ── Types ──────────────────────────────────────────────────
type ScentFilter = "All" | "Fresh" | "Woody" | "Oriental" | "Bundle" | "Citrus";
type SortOption  = "featured" | "price-asc" | "price-desc" | "discount";

// ── Constants ──────────────────────────────────────────────
const SCENT_FILTERS: { label: ScentFilter; icon: string; color: string }[] = [
  { label: "All",      icon: "✦", color: "#c9a84c" },
  { label: "Fresh",    icon: "❄️", color: "#06b6d4" },
  { label: "Woody",    icon: "🪵", color: "#92400e" },
  { label: "Oriental", icon: "🌸", color: "#ec4899" },
  { label: "Citrus",   icon: "🍋", color: "#f59e0b" },
  { label: "Bundle",   icon: "🎁", color: "#8b5cf6" },
];

const SORT_OPTIONS: { value: SortOption; label: string }[] = [
  { value: "featured",   label: "Featured" },
  { value: "price-asc",  label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "discount",   label: "Biggest Discount" },
];

const PRICE_RANGES = [
  { label: "All prices", min: 0,   max: Infinity },
  { label: "Under ₹200", min: 0,   max: 200 },
  { label: "₹200 – ₹300", min: 200, max: 300 },
  { label: "₹300 – ₹700", min: 300, max: 700 },
  { label: "Above ₹700",  min: 700, max: Infinity },
];

// ── Intensity dots component ───────────────────────────────
function IntensityDots({ level }: { level: number }) {
  return (
    <div style={{ display: "flex", gap: "3px", alignItems: "center" }}>
      {[1, 2, 3, 4, 5].map((i) => (
        <div key={i} style={{
          width: "6px", height: "6px", borderRadius: "50%",
          background: i <= level ? "#c9a84c" : "#e5e0d8",
          transition: "background 0.2s",
        }} />
      ))}
    </div>
  );
}

// ── Main component ─────────────────────────────────────────
export default function CatalogClient({ products }: { products: Product[] }) {
  const [scent, setScent]           = useState<ScentFilter>("All");
  const [sort, setSort]             = useState<SortOption>("featured");
  const [priceIdx, setPriceIdx]     = useState(0);
  const [search, setSearch]         = useState("");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const priceRange = PRICE_RANGES[priceIdx];

  // ── Filter + sort logic (memoised — only reruns when deps change) ──
  const filtered = useMemo(() => {
    let result = [...products];

    // Search — safe: only used for display, never eval'd
    if (search.trim()) {
      const q = search.trim().toLowerCase().slice(0, 60); // cap length
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.tagline.toLowerCase().includes(q) ||
          p.scentFamily.toLowerCase().includes(q)
      );
    }

    // Scent family filter
    if (scent !== "All") {
      result = result.filter((p) => p.scentFamily === scent);
    }

    // Price range filter
    result = result.filter(
      (p) => p.price >= priceRange.min && p.price < priceRange.max
    );

    // Sort
    switch (sort) {
      case "price-asc":
        result.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        result.sort((a, b) => b.price - a.price);
        break;
      case "discount":
        result.sort((a, b) => {
          const da = a.originalPrice
            ? ((a.originalPrice - a.price) / a.originalPrice) : 0;
          const db = b.originalPrice
            ? ((b.originalPrice - b.price) / b.originalPrice) : 0;
          return db - da;
        });
        break;
      default:
        break; // featured = original order
    }

    return result;
  }, [products, scent, sort, priceRange, search]);

  // ── Reset all filters ──────────────────────────────────
  const resetFilters = useCallback(() => {
    setScent("All");
    setSort("featured");
    setPriceIdx(0);
    setSearch("");
  }, []);

  const hasActiveFilters = scent !== "All" || priceIdx !== 0 || search.trim() !== "";

  return (
    <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 1.5rem" }}>

      {/* ── SEARCH + SORT BAR ── */}
      <div style={{
        display: "flex",
        alignItems: "center",
        gap: "1rem",
        padding: "1.5rem 0",
        borderBottom: "1px solid #e5e0d8",
        flexWrap: "wrap",
      }}>
        {/* Search input */}
        <div style={{ flex: 1, minWidth: "200px", position: "relative" }}>
          <svg
            width="15" height="15" viewBox="0 0 24 24" fill="none"
            stroke="#7a7269" strokeWidth="1.8" strokeLinecap="round"
            aria-hidden="true"
            style={{ position: "absolute", left: "0.85rem", top: "50%", transform: "translateY(-50%)" }}
          >
            <circle cx="11" cy="11" r="8"/>
            <line x1="21" y1="21" x2="16.65" y2="16.65"/>
          </svg>
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value.slice(0, 60))} // cap input length
            placeholder="Search fragrances..."
            maxLength={60}
            aria-label="Search fragrances"
            style={{
              width: "100%",
              padding: "0.65rem 0.85rem 0.65rem 2.4rem",
              fontFamily: "Inter, sans-serif",
              fontSize: "0.8rem",
              background: "#fff",
              border: "1px solid #e5e0d8",
              color: "#0c0b09",
              borderRadius: "2px",
            }}
          />
        </div>

        {/* Sort dropdown */}
        <div style={{ display: "flex", alignItems: "center", gap: "0.6rem" }}>
          <label
            htmlFor="sort-select"
            style={{
              fontFamily: "Inter, sans-serif",
              fontSize: "0.68rem",
              color: "#7a7269",
              whiteSpace: "nowrap",
              letterSpacing: "0.05em",
            }}
          >
            Sort by
          </label>
          <select
            id="sort-select"
            value={sort}
            onChange={(e) => setSort(e.target.value as SortOption)}
            style={{
              fontFamily: "Inter, sans-serif",
              fontSize: "0.78rem",
              padding: "0.6rem 0.85rem",
              background: "#fff",
              border: "1px solid #e5e0d8",
              color: "#0c0b09",
              borderRadius: "2px",
              cursor: "pointer",
            }}
          >
            {SORT_OPTIONS.map((o) => (
              <option key={o.value} value={o.value}>{o.label}</option>
            ))}
          </select>
        </div>

        {/* Filter toggle — mobile */}
        <button
          onClick={() => setSidebarOpen((o) => !o)}
          aria-expanded={sidebarOpen}
          aria-controls="filter-panel"
          style={{
            display: "flex", alignItems: "center", gap: "0.5rem",
            fontFamily: "Inter, sans-serif",
            fontSize: "0.68rem", fontWeight: 500,
            letterSpacing: "0.12em", textTransform: "uppercase",
            padding: "0.6rem 1rem",
            background: sidebarOpen ? "#0c0b09" : "#fff",
            color: sidebarOpen ? "#faf8f5" : "#0c0b09",
            border: "1px solid #0c0b09",
            cursor: "pointer", borderRadius: "2px",
            transition: "all 0.2s",
          }}
          className="md:hidden"
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none"
            stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            <line x1="4" y1="6" x2="20" y2="6"/>
            <line x1="8" y1="12" x2="16" y2="12"/>
            <line x1="11" y1="18" x2="13" y2="18"/>
          </svg>
          Filters
          {hasActiveFilters && (
            <span style={{
              background: "#c9a84c", color: "#0c0b09",
              width: "16px", height: "16px", borderRadius: "50%",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: "0.55rem", fontWeight: 700,
            }}>
              !
            </span>
          )}
        </button>

        {/* Result count */}
        <p style={{
          fontFamily: "Inter, sans-serif",
          fontSize: "0.72rem", color: "#7a7269",
          whiteSpace: "nowrap",
        }}>
          {filtered.length} result{filtered.length !== 1 ? "s" : ""}
        </p>
      </div>

      {/* ── MAIN LAYOUT: SIDEBAR + GRID ── */}
      <div style={{
        display: "grid",
        gridTemplateColumns: "220px 1fr",
        gap: "2.5rem",
        paddingTop: "2rem",
        paddingBottom: "5rem",
        alignItems: "start",
      }} className="hidden md:grid">

        {/* ── SIDEBAR FILTERS (desktop) ── */}
        <aside aria-label="Filter products" style={{ position: "sticky", top: "90px" }}>
          <FilterPanel
            scent={scent}
            setScent={setScent}
            priceIdx={priceIdx}
            setPriceIdx={setPriceIdx}
            hasActiveFilters={hasActiveFilters}
            onReset={resetFilters}
          />
        </aside>

        {/* ── PRODUCT GRID ── */}
        <ProductGrid products={filtered} />
      </div>

      {/* ── MOBILE: Filter panel (collapsible) + full-width grid ── */}
      <div className="md:hidden" style={{ paddingBottom: "5rem" }}>
        {sidebarOpen && (
          <div
            id="filter-panel"
            style={{
              background: "#faf8f5",
              border: "1px solid #e5e0d8",
              borderRadius: "4px",
              padding: "1.5rem",
              margin: "1.25rem 0",
            }}
          >
            <FilterPanel
              scent={scent}
              setScent={setScent}
              priceIdx={priceIdx}
              setPriceIdx={setPriceIdx}
              hasActiveFilters={hasActiveFilters}
              onReset={resetFilters}
            />
          </div>
        )}

        {/* Scent pill filters — always visible on mobile */}
        <div style={{
          display: "flex", gap: "0.5rem",
          flexWrap: "wrap", padding: "1rem 0",
        }}>
          {SCENT_FILTERS.map((f) => (
            <button
              key={f.label}
              onClick={() => setScent(f.label)}
              aria-pressed={scent === f.label}
              style={{
                display: "flex", alignItems: "center", gap: "0.35rem",
                fontFamily: "Inter, sans-serif",
                fontSize: "0.65rem", fontWeight: 500,
                letterSpacing: "0.08em", textTransform: "uppercase",
                padding: "0.45rem 0.9rem",
                border: `1px solid ${scent === f.label ? f.color : "#e5e0d8"}`,
                background: scent === f.label ? f.color + "18" : "#fff",
                color: scent === f.label ? f.color : "#7a7269",
                borderRadius: "100px", cursor: "pointer",
                transition: "all 0.2s",
              }}
            >
              <span>{f.icon}</span> {f.label}
            </button>
          ))}
        </div>

        <ProductGrid products={filtered} />
      </div>

    </div>
  );
}

// ── Filter Panel — reused on desktop sidebar + mobile drawer ──
function FilterPanel({
  scent, setScent, priceIdx, setPriceIdx, hasActiveFilters, onReset,
}: {
  scent: ScentFilter;
  setScent: (s: ScentFilter) => void;
  priceIdx: number;
  setPriceIdx: (i: number) => void;
  hasActiveFilters: boolean;
  onReset: () => void;
}) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "2rem" }}>

      {/* Reset button */}
      {hasActiveFilters && (
        <button
          onClick={onReset}
          style={{
            fontFamily: "Inter, sans-serif",
            fontSize: "0.65rem", fontWeight: 500,
            letterSpacing: "0.1em", textTransform: "uppercase",
            color: "#c9a84c", background: "none",
            border: "none", cursor: "pointer",
            textAlign: "left", padding: 0,
            display: "flex", alignItems: "center", gap: "0.4rem",
          }}
          aria-label="Reset all filters"
        >
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none"
            stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            <polyline points="1 4 1 10 7 10"/>
            <path d="M3.51 15a9 9 0 102.13-9.36L1 10"/>
          </svg>
          Reset filters
        </button>
      )}

      {/* Scent family */}
      <div>
        <p style={{
          fontFamily: "Inter, sans-serif",
          fontSize: "0.6rem", letterSpacing: "0.22em",
          textTransform: "uppercase", color: "#7a7269",
          marginBottom: "0.85rem",
        }}>
          Scent Family
        </p>
        <div style={{ display: "flex", flexDirection: "column", gap: "0.3rem" }}>
          {SCENT_FILTERS.map((f) => (
            <button
              key={f.label}
              onClick={() => setScent(f.label)}
              aria-pressed={scent === f.label}
              style={{
                display: "flex", alignItems: "center",
                justifyContent: "space-between",
                fontFamily: "Inter, sans-serif",
                fontSize: "0.78rem",
                padding: "0.55rem 0.65rem",
                background: scent === f.label ? "#f2ede4" : "transparent",
                border: "none", cursor: "pointer",
                color: scent === f.label ? "#0c0b09" : "#7a7269",
                borderRadius: "3px",
                textAlign: "left",
                transition: "background 0.15s, color 0.15s",
                width: "100%",
              }}
              onMouseEnter={(e) => {
                if (scent !== f.label)
                  (e.currentTarget as HTMLElement).style.background = "#f9f7f4";
              }}
              onMouseLeave={(e) => {
                if (scent !== f.label)
                  (e.currentTarget as HTMLElement).style.background = "transparent";
              }}
            >
              <span style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                <span>{f.icon}</span>
                {f.label}
              </span>
              {scent === f.label && (
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none"
                  stroke="#c9a84c" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
                  <polyline points="20 6 9 17 4 12"/>
                </svg>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Divider */}
      <div style={{ height: "1px", background: "#e5e0d8" }} />

      {/* Price range */}
      <div>
        <p style={{
          fontFamily: "Inter, sans-serif",
          fontSize: "0.6rem", letterSpacing: "0.22em",
          textTransform: "uppercase", color: "#7a7269",
          marginBottom: "0.85rem",
        }}>
          Price Range
        </p>
        <div style={{ display: "flex", flexDirection: "column", gap: "0.3rem" }}>
          {PRICE_RANGES.map((range, i) => (
            <button
              key={range.label}
              onClick={() => setPriceIdx(i)}
              aria-pressed={priceIdx === i}
              style={{
                display: "flex", alignItems: "center",
                justifyContent: "space-between",
                fontFamily: "Inter, sans-serif",
                fontSize: "0.78rem",
                padding: "0.55rem 0.65rem",
                background: priceIdx === i ? "#f2ede4" : "transparent",
                border: "none", cursor: "pointer",
                color: priceIdx === i ? "#0c0b09" : "#7a7269",
                borderRadius: "3px",
                textAlign: "left",
                transition: "background 0.15s, color 0.15s",
                width: "100%",
              }}
              onMouseEnter={(e) => {
                if (priceIdx !== i)
                  (e.currentTarget as HTMLElement).style.background = "#f9f7f4";
              }}
              onMouseLeave={(e) => {
                if (priceIdx !== i)
                  (e.currentTarget as HTMLElement).style.background = "transparent";
              }}
            >
              {range.label}
              {priceIdx === i && (
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none"
                  stroke="#c9a84c" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
                  <polyline points="20 6 9 17 4 12"/>
                </svg>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Divider */}
      <div style={{ height: "1px", background: "#e5e0d8" }} />

      {/* Intensity legend */}
      <div>
        <p style={{
          fontFamily: "Inter, sans-serif",
          fontSize: "0.6rem", letterSpacing: "0.22em",
          textTransform: "uppercase", color: "#7a7269",
          marginBottom: "0.85rem",
        }}>
          Intensity Guide
        </p>
        <div style={{ display: "flex", flexDirection: "column", gap: "0.6rem" }}>
          {[
            { label: "Light",    level: 1 },
            { label: "Moderate", level: 2 },
            { label: "Medium",   level: 3 },
            { label: "Strong",   level: 4 },
            { label: "Intense",  level: 5 },
          ].map((row) => (
            <div key={row.label} style={{
              display: "flex", alignItems: "center",
              justifyContent: "space-between",
            }}>
              <span style={{
                fontFamily: "Inter, sans-serif",
                fontSize: "0.72rem", color: "#7a7269",
              }}>
                {row.label}
              </span>
              <div style={{ display: "flex", gap: "3px" }}>
                {[1,2,3,4,5].map((i) => (
                  <div key={i} style={{
                    width: "6px", height: "6px", borderRadius: "50%",
                    background: i <= row.level ? "#c9a84c" : "#e5e0d8",
                  }} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ── Product Grid ───────────────────────────────────────────
function ProductGrid({ products }: { products: Product[] }) {
  if (products.length === 0) {
    return (
      <div style={{
        textAlign: "center",
        padding: "5rem 1.5rem",
        display: "flex", flexDirection: "column",
        alignItems: "center", gap: "1rem",
      }}>
        <span style={{ fontSize: "2.5rem" }}>🔍</span>
        <h2 style={{
          fontFamily: "Cormorant Garamond, serif",
          fontSize: "1.5rem", fontWeight: 300,
          color: "#0c0b09",
        }}>
          No fragrances found
        </h2>
        <p style={{
          fontFamily: "Inter, sans-serif",
          fontSize: "0.8rem", color: "#7a7269",
          maxWidth: "280px", lineHeight: 1.7,
        }}>
          Try adjusting your filters or search term to find what you're looking for.
        </p>
      </div>
    );
  }

  return (
    <div>
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(230px, 1fr))",
        gap: "1.25rem",
      }}>
        {products.map((product) => (
          <div key={product.id} style={{
            display: "flex", flexDirection: "column", gap: "0.5rem",
          }}>
            <ProductCard product={product} />
            {/* Intensity bar below each card */}
            <div style={{
              display: "flex", alignItems: "center",
              justifyContent: "space-between",
              padding: "0 0.25rem",
            }}>
              <span style={{
                fontFamily: "Inter, sans-serif",
                fontSize: "0.62rem", color: "#7a7269",
                letterSpacing: "0.05em",
              }}>
                Intensity
              </span>
              <div style={{ display: "flex", gap: "3px" }}>
                {[1,2,3,4,5].map((i) => (
                  <div key={i} style={{
                    width: "6px", height: "6px", borderRadius: "50%",
                    background: i <= product.intensity ? "#c9a84c" : "#e5e0d8",
                    transition: "background 0.2s",
                  }} />
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}