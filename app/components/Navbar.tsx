// app/components/Navbar.tsx
"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useCart } from "../context/CartContext";

const NAV_LINKS = [
  { label: "Home",    href: "/" },
  { label: "Catalog", href: "/catalog" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled]  = useState(false);
  const { itemCount, openCart }  = useCart();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setMenuOpen(false); };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  return (
    <>
      <header style={{
        position: "fixed",
        top: 0, left: 0, right: 0,
        zIndex: 100,
        background: scrolled
          ? "rgba(250,248,245,0.95)"
          : "rgba(250,248,245,0.7)",
        backdropFilter: "blur(16px)",
        WebkitBackdropFilter: "blur(16px)",
        borderBottom: scrolled
          ? "1px solid rgba(229,224,216,0.9)"
          : "1px solid transparent",
        transition: "background 0.35s ease, border-color 0.35s ease",
      }}>
        <nav aria-label="Main navigation" style={{
          maxWidth: "1200px",
          margin: "0 auto",
          padding: "0 1.25rem",
          height: scrolled ? "58px" : "70px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          transition: "height 0.35s ease",
        }}>

          {/* Logo */}
          <Link href="/" aria-label="Velour Perfume — home" style={{
            fontFamily: "Cormorant Garamond, serif",
            fontSize: scrolled ? "1.25rem" : "1.45rem",
            fontWeight: 300,
            letterSpacing: "0.3em",
            textTransform: "uppercase",
            color: "#0c0b09",
            textDecoration: "none",
            transition: "font-size 0.35s ease",
          }}>
            Velour
          </Link>

          {/* Desktop nav */}
          <ul style={{ display: "flex", gap: "2.5rem", listStyle: "none", alignItems: "center" }}
            className="hidden md:flex">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link href={link.href} style={{
                  fontFamily: "Inter, sans-serif",
                  fontSize: "0.64rem", fontWeight: 400,
                  letterSpacing: "0.2em", textTransform: "uppercase",
                  color: "#0c0b09", textDecoration: "none",
                  opacity: 0.65,
                  transition: "opacity 0.2s, color 0.2s",
                }}
                  onMouseEnter={(e) => {
                    const el = e.currentTarget as HTMLElement;
                    el.style.opacity = "1";
                    el.style.color = "#c9a84c";
                  }}
                  onMouseLeave={(e) => {
                    const el = e.currentTarget as HTMLElement;
                    el.style.opacity = "0.65";
                    el.style.color = "#0c0b09";
                  }}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          {/* Right icons */}
          <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>

            {/* Cart button with badge */}
            <button
              onClick={openCart}
              aria-label={`Open cart${itemCount > 0 ? `, ${itemCount} item${itemCount !== 1 ? "s" : ""}` : ""}`}
              style={{
                position: "relative",
                background: "none",
                border: "none",
                cursor: "pointer",
                color: "#0c0b09",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                padding: "8px",
                minWidth: "44px",
                minHeight: "44px",
                transition: "color 0.2s",
              }}
              onMouseEnter={(e) =>
                ((e.currentTarget as HTMLElement).style.color = "#c9a84c")
              }
              onMouseLeave={(e) =>
                ((e.currentTarget as HTMLElement).style.color = "#0c0b09")
              }
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none"
                stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"
                strokeLinejoin="round" aria-hidden="true">
                <path d="M6 2 3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/>
                <line x1="3" y1="6" x2="21" y2="6"/>
                <path d="M16 10a4 4 0 01-8 0"/>
              </svg>

              {/* Badge — animates in when count > 0 */}
              {itemCount > 0 && (
                <span
                  aria-hidden="true"
                  style={{
                    position: "absolute",
                    top: "2px",
                    right: "2px",
                    background: "#c9a84c",
                    color: "#0c0b09",
                    fontFamily: "Inter, sans-serif",
                    fontSize: "0.5rem",
                    fontWeight: 700,
                    minWidth: "16px",
                    height: "16px",
                    borderRadius: "100px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    padding: "0 3px",
                    lineHeight: 1,
                    animation: "badgePop 0.25s cubic-bezier(0.34, 1.56, 0.64, 1)",
                  }}
                >
                  {itemCount > 99 ? "99+" : itemCount}
                </span>
              )}
            </button>

            {/* Hamburger — mobile */}
            <button
              className="md:hidden"
              onClick={() => setMenuOpen((o) => !o)}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              style={{
                background: "none", border: "none",
                cursor: "pointer", color: "#0c0b09",
                display: "flex", padding: "8px",
                minWidth: "44px", minHeight: "44px",
                alignItems: "center", justifyContent: "center",
              }}
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none"
                stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"
                aria-hidden="true">
                {menuOpen ? (
                  <>
                    <line x1="18" y1="6" x2="6" y2="18"/>
                    <line x1="6" y1="6" x2="18" y2="18"/>
                  </>
                ) : (
                  <>
                    <line x1="3" y1="6" x2="21" y2="6"/>
                    <line x1="3" y1="12" x2="21" y2="12"/>
                    <line x1="3" y1="18" x2="21" y2="18"/>
                  </>
                )}
              </svg>
            </button>
          </div>
        </nav>
      </header>

      {/* Badge pop animation */}
      <style>{`
        @keyframes badgePop {
          from { transform: scale(0); opacity: 0; }
          to   { transform: scale(1); opacity: 1; }
        }
      `}</style>

      {/* Mobile menu */}
      <div role="dialog" aria-label="Navigation" aria-modal="true" className="md:hidden"
        style={{
          position: "fixed", inset: 0, zIndex: 99,
          background: "#faf8f5",
          display: "flex", flexDirection: "column",
          justifyContent: "center", padding: "2rem 2.5rem",
          opacity: menuOpen ? 1 : 0,
          pointerEvents: menuOpen ? "auto" : "none",
          transition: "opacity 0.3s ease",
        }}>
        <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "0.25rem" }}>
          {NAV_LINKS.map((link, i) => (
            <li key={link.href} style={{
              opacity: menuOpen ? 1 : 0,
              transform: menuOpen ? "translateX(0)" : "translateX(-24px)",
              transition: `opacity 0.4s ease ${i * 0.07}s, transform 0.4s ease ${i * 0.07}s`,
            }}>
              <Link href={link.href} onClick={() => setMenuOpen(false)} style={{
                fontFamily: "Cormorant Garamond, serif",
                fontSize: "3rem", fontWeight: 300,
                color: "#0c0b09", textDecoration: "none",
                display: "block", padding: "0.35rem 0",
                borderBottom: "1px solid #e5e0d8",
                transition: "color 0.2s",
              }}
                onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.color = "#c9a84c")}
                onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.color = "#0c0b09")}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
        <a href="https://www.instagram.com/velour_perfume26" target="_blank"
          rel="noopener noreferrer"
          style={{
            marginTop: "3rem",
            fontFamily: "Inter, sans-serif", fontSize: "0.62rem",
            letterSpacing: "0.2em", textTransform: "uppercase",
            color: "#7a7269", textDecoration: "none",
            opacity: menuOpen ? 1 : 0,
            transition: "opacity 0.4s ease 0.3s",
          }}>
          Instagram ↗
        </a>
      </div>
    </>
  );
}