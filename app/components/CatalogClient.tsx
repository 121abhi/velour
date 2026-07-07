// app/components/CatalogClient.tsx
"use client";

import { useState, useMemo, useCallback } from "react";
import ProductCard from "./ProductCard";
import type { Product } from "../lib/products";

type ScentFilter = "All" | "Fresh" | "Woody" | "Oriental" | "Bundle" | "Citrus";
type SortOption  = "featured" | "price-asc" | "price-desc" | "discount";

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
  { value: "price-asc",  label: "Price: Low → High" },
  { value: "price-desc", label: "Price: High → Low" },
  { value: "discount",   label: "Biggest Discount" },
];

const PRICE_RANGES = [
  { label: "All prices",  min: 0,   max: Infinity },
  { label: "Under ₹200", min: 0,   max: 200 },
  { label: "₹200 – ₹300", min: 200, max: 300 },
  { label: "₹300 – ₹700", min: 300, max: 700 },
  { label: "Above ₹700",  min: 700, max: Infinity },
];

function Checkmark() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none"
      stroke="#c9a84c" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
      <polyline points="20 6 9 17 4 12"/>
    </svg>
  );
}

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
    <div style={{ display: "flex", flexDirection: "column", gap: "1.75rem" }}>

      {hasActiveFilters && (
        <button onClick={onReset} aria-label="Reset all filters" style={{
          fontFamily: "Inter, sans-serif",
          fontSize: "0.65rem", fontWeight: 500,
          letterSpacing: "0.1em", textTransform: "uppercase",
          color: "#c9a84c", background: "none", border: "none",
          cursor: "pointer", textAlign: "left", padding: 0,
          display: "flex", alignItems: "center", gap: "0.4rem",
          minHeight: "44px",
        }}>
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
          marginBottom: "0.75rem",
        }}>
          Scent Family
        </p>
        <div style={{ display: "flex", flexDirection: "column", gap: "0.2rem" }}>
          {SCENT_FILTERS.map((f) => (
            <button
              key={f.label}
              onClick={() => setScent(f.label)}
              aria-pressed={scent === f.label}
              style={{
                display: "flex", alignItems: "center",
                justifyContent: "space-between",
                fontFamily: "Inter, sans-serif", fontSize: "0.8rem",
                padding: "0.55rem 0.65rem",
                minHeight: "44px",
                background: scent === f.label ? "#f2ede4" : "transparent",
                border: "none", cursor: "pointer",
                color: scent === f.label ? "#0c0b09" : "#7a7269",
                borderRadius: "3px", textAlign: "left",
                transition: "background 0.15s, color 0.15s", width: "100%",
              }}
            >
              <span style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                <span>{f.icon}</span>{f.label}
              </span>
              {scent === f.label && <Checkmark />}
            </button>
          ))}
        </div>
      </div>

      <div style={{ height: "1px", background: "#e5e0d8" }} />

      {/* Price */}
      <div>
        <p style={{
          fontFamily: "Inter, sans-serif",
          fontSize: "0.6rem", letterSpacing: "0.22em",
          textTransform: "uppercase", color: "#7a7269",
          marginBottom: "0.75rem",
        }}>
          Price Range
        </p>
        <div style={{ display: "flex", flexDirection: "column", gap: "0.2rem" }}>
          {PRICE_RANGES.map((range, i) => (
            <button
              key={range.label}
              onClick={() => setPriceIdx(i)}
              aria-pressed={priceIdx === i}
              style={{
                display: "flex", alignItems: "center",
                justifyContent: "space-between",
                fontFamily: "Inter, sans-serif", fontSize: "0.8rem",
                padding: "0.55rem 0.65rem",
                minHeight: "44px",
                background: priceIdx === i ? "#f2ede4" : "transparent",
                border: "none", cursor: "pointer",
                color: priceIdx === i ? "#0c0b09" : "#7a7269",
                borderRadius: "3px", textAlign: "left",
                transition: "background 0.15s, color 0.15s", width: "100%",
              }}
            >
              {range.label}
              {priceIdx === i && <Checkmark />}
            </button>
          ))}
        </div>
      </div>

      <div style={{ height: "1px", background: "#e5e0d8" }} />

      {/* Intensity legend */}
      <div>
        <p style={{
          fontFamily: "Inter, sans-serif",
          fontSize: "0.6rem", letterSpacing: "0.22em",
          textTransform: "uppercase", color: "#7a7269",
          marginBottom: "0.75rem",
        }}>
          Intensity Guide
        </p>
        {[
          { label: "Light",    level: 1 },
          { label: "Moderate", level: 2 },
          { label: "Medium",   level: 3 },
          { label: "Strong",   level: 4 },
          { label: "Intense",  level: 5 },
        ].map((row) => (
          <div key={row.label} style={{
            display: "flex", alignItems: "center",
            justifyContent: "space-between", padding: "0.3rem 0",
          }}>
            <span style={{ fontFamily: "Inter, sans-serif", fontSize: "0.72rem", color: "#7a7269" }}>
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
  );
}

function ProductGrid({ products }: { products: Product[] }) {
  if (products.length === 0) {
    return (
      <div style={{
        textAlign: "center", padding: "4rem 1rem",
        display: "flex", flexDirection: "column",
        alignItems: "center", gap: "1rem",
      }}>
        <span style={{ fontSize: "2.5rem" }}>🔍</span>
        <h2 style={{
          fontFamily: "Cormorant Garamond, serif",
          fontSize: "1.5rem", fontWeight: 300,
        }}>
          No fragrances found
        </h2>
        <p style={{
          fontFamily: "Inter, sans-serif",
          fontSize: "0.8rem", color: "#7a7269",
          maxWidth: "260px", lineHeight: 1.7,
        }}>
          Try adjusting your filters or search term.
        </p>
      </div>
    );
  }

  return (
    <div style={{
      display: "grid",
      /* 2 columns on mobile, auto-fill on larger screens */
      gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 200px), 1fr))",
      gap: "1rem",
    }}>
      {products.map((product) => (
        <div key={product.id} style={{ display: "flex", flexDirection: "column", gap: "0.4rem" }}>
          <ProductCard product={product} />
          {/* Intensity dots */}
          <div style={{
            display: "flex", alignItems: "center",
            justifyContent: "space-between", padding: "0 0.2rem",
          }}>
            <span style={{
              fontFamily: "Inter, sans-serif",
              fontSize: "0.6rem", color: "#7a7269",
            }}>
              Intensity
            </span>
            <div style={{ display: "flex", gap: "3px" }}>
              {[1,2,3,4,5].map((i) => (
                <div key={i} style={{
                  width: "5px", height: "5px", borderRadius: "50%",
                  background: i <= product.intensity ? "#c9a84c" : "#e5e0d8",
                }} />
              ))}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default function CatalogClient({ products }: { products: Product[] }) {
  const [scent, setScent]             = useState<ScentFilter>("All");
  const [sort, setSort]               = useState<SortOption>("featured");
  const [priceIdx, setPriceIdx]       = useState(0);
  const [search, setSearch]           = useState("");
  const [filtersOpen, setFiltersOpen] = useState(false);

  const priceRange = PRICE_RANGES[priceIdx];

  const filtered = useMemo(() => {
    let result = [...products];
    if (search.trim()) {
      const q = search.trim().toLowerCase().slice(0, 60);
      result = result.filter((p) =>
        p.name.toLowerCase().includes(q) ||
        p.tagline.toLowerCase().includes(q) ||
        p.scentFamily.toLowerCase().includes(q)
      );
    }
    if (scent !== "All") result = result.filter((p) => p.scentFamily === scent);
    result = result.filter((p) => p.price >= priceRange.min && p.price < priceRange.max);

    switch (sort) {
      case "price-asc":  result.sort((a, b) => a.price - b.price); break;
      case "price-desc": result.sort((a, b) => b.price - a.price); break;
      case "discount":
        result.sort((a, b) => {
          const da = a.originalPrice ? (a.originalPrice - a.price) / a.originalPrice : 0;
          const db = b.originalPrice ? (b.originalPrice - b.price) / b.originalPrice : 0;
          return db - da;
        });
        break;
    }
    return result;
  }, [products, scent, sort, priceRange, search]);

  const resetFilters = useCallback(() => {
    setScent("All"); setSort("featured"); setPriceIdx(0); setSearch("");
  }, []);

  const hasActiveFilters = scent !== "All" || priceIdx !== 0 || search.trim() !== "";

  return (
    <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 1.25rem" }}>

      {/* ── SEARCH + SORT + FILTER TOGGLE BAR ── */}
      <div style={{
        display: "flex", alignItems: "center",
        gap: "0.75rem", padding: "1.25rem 0",
        borderBottom: "1px solid #e5e0d8",
        flexWrap: "wrap",
      }}>
        {/* Search */}
        <div style={{ flex: "1 1 160px", minWidth: "0", position: "relative" }}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none"
            stroke="#7a7269" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true"
            style={{ position: "absolute", left: "0.75rem", top: "50%", transform: "translateY(-50%)" }}>
            <circle cx="11" cy="11" r="8"/>
            <line x1="21" y1="21" x2="16.65" y2="16.65"/>
          </svg>
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value.slice(0, 60))}
            placeholder="Search…"
            maxLength={60}
            aria-label="Search fragrances"
            style={{
              width: "100%", minHeight: "44px",
              padding: "0.6rem 0.75rem 0.6rem 2.25rem",
              fontFamily: "Inter, sans-serif", fontSize: "0.8rem",
              background: "#fff", border: "1px solid #e5e0d8",
              color: "#0c0b09", borderRadius: "2px", outline: "none",
            }}
          />
        </div>

        {/* Sort */}
        <select
          value={sort}
          onChange={(e) => setSort(e.target.value as SortOption)}
          aria-label="Sort products"
          style={{
            fontFamily: "Inter, sans-serif", fontSize: "0.75rem",
            padding: "0 0.75rem",
            minHeight: "44px",
            background: "#fff", border: "1px solid #e5e0d8",
            color: "#0c0b09", borderRadius: "2px", cursor: "pointer",
            flex: "0 0 auto",
          }}
        >
          {SORT_OPTIONS.map((o) => (
            <option key={o.value} value={o.value}>{o.label}</option>
          ))}
        </select>

        {/* Filter toggle — visible on mobile */}
        <button
          onClick={() => setFiltersOpen((o) => !o)}
          aria-expanded={filtersOpen}
          aria-controls="mobile-filters"
          style={{
            display: "flex", alignItems: "center", gap: "0.4rem",
            fontFamily: "Inter, sans-serif",
            fontSize: "0.68rem", fontWeight: 500,
            letterSpacing: "0.1em", textTransform: "uppercase",
            minHeight: "44px", padding: "0 1rem",
            background: filtersOpen ? "#0c0b09" : "#fff",
            color: filtersOpen ? "#faf8f5" : "#0c0b09",
            border: "1px solid #0c0b09",
            cursor: "pointer", borderRadius: "2px",
            transition: "all 0.2s", flexShrink: 0,
          }}
          className="md:hidden"
        >
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none"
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
              display: "inline-flex", alignItems: "center", justifyContent: "center",
              fontSize: "0.55rem", fontWeight: 700,
            }}>!</span>
          )}
        </button>

        {/* Result count */}
        <p style={{
          fontFamily: "Inter, sans-serif",
          fontSize: "0.7rem", color: "#7a7269",
          whiteSpace: "nowrap", marginLeft: "auto",
        }}>
          {filtered.length} result{filtered.length !== 1 ? "s" : ""}
        </p>
      </div>

      {/* ── MOBILE: Scent pill chips — always visible ── */}
      <div className="md:hidden" style={{
        display: "flex", gap: "0.4rem",
        overflowX: "auto", padding: "1rem 0",
        /* Hide scrollbar but keep scrollability */
        scrollbarWidth: "none",
        msOverflowStyle: "none",
      }}>
        {SCENT_FILTERS.map((f) => (
          <button
            key={f.label}
            onClick={() => setScent(f.label)}
            aria-pressed={scent === f.label}
            style={{
              display: "inline-flex", alignItems: "center", gap: "0.3rem",
              fontFamily: "Inter, sans-serif",
              fontSize: "0.62rem", fontWeight: 500,
              letterSpacing: "0.06em", textTransform: "uppercase",
              padding: "0.4rem 0.85rem",
              minHeight: "36px",
              border: `1px solid ${scent === f.label ? f.color : "#e5e0d8"}`,
              background: scent === f.label ? f.color + "18" : "#fff",
              color: scent === f.label ? f.color : "#7a7269",
              borderRadius: "100px", cursor: "pointer",
              transition: "all 0.2s",
              whiteSpace: "nowrap", flexShrink: 0,
            }}
          >
            <span>{f.icon}</span>{f.label}
          </button>
        ))}
      </div>

      {/* ── MOBILE: Collapsible filter panel ── */}
      <div
        id="mobile-filters"
        className="md:hidden"
        style={{
          maxHeight: filtersOpen ? "800px" : "0",
          overflow: "hidden",
          transition: "max-height 0.35s ease",
        }}
      >
        <div style={{
          background: "#fff",
          border: "1px solid #e5e0d8",
          padding: "1.5rem",
          marginBottom: "1rem",
          borderRadius: "4px",
        }}>
          <FilterPanel
            scent={scent} setScent={setScent}
            priceIdx={priceIdx} setPriceIdx={setPriceIdx}
            hasActiveFilters={hasActiveFilters} onReset={resetFilters}
          />
        </div>
      </div>

      {/* ── DESKTOP: Sidebar + Grid ── */}
      <div style={{
        display: "grid",
        gridTemplateColumns: "200px 1fr",
        gap: "2.5rem",
        paddingTop: "1.5rem",
        paddingBottom: "5rem",
        alignItems: "start",
      }} className="hidden md:grid">
        <aside aria-label="Filter products" style={{ position: "sticky", top: "86px" }}>
          <FilterPanel
            scent={scent} setScent={setScent}
            priceIdx={priceIdx} setPriceIdx={setPriceIdx}
            hasActiveFilters={hasActiveFilters} onReset={resetFilters}
          />
        </aside>
        <ProductGrid products={filtered} />
      </div>

      {/* ── MOBILE: Full-width grid ── */}
      <div className="md:hidden" style={{ paddingBottom: "4rem" }}>
        <ProductGrid products={filtered} />
      </div>

    </div>
  );
}