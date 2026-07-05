// app/page.tsx
"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import { PRODUCTS } from "./lib/products";
import ProductCard from "./components/ProductCard";

/* Scroll-reveal hook */
function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll(".reveal");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("visible");
            observer.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
}

/* Back-to-top hook */
function useBackToTop() {
  useEffect(() => {
    const btn = document.getElementById("back-to-top");
    if (!btn) return;
    const onScroll = () => {
      if (window.scrollY > 500) btn.classList.add("visible");
      else btn.classList.remove("visible");
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
}

const TICKER_ITEMS = [
  "Free delivery on orders above ₹499",
  "✦",
  "Premium oil concentration — 30%",
  "✦",
  "2-month maturing process",
  "✦",
  "Enhanced for Indian weather",
  "✦",
  "First Try Then Buy",
  "✦",
];

export default function HomePage() {
  useReveal();
  useBackToTop();

  return (
    <>
      <Navbar />

      <main id="main-content" className="page-enter">

        {/* ── ANNOUNCEMENT TICKER ───────────────────── */}
        <div style={{
          background: "#0c0b09",
          padding: "0.6rem 0",
          overflow: "hidden",
          position: "relative",
          zIndex: 50,
          marginTop: "70px",    /* push below fixed navbar */
        }}>
          <div className="marquee-track" aria-hidden="true">
            {[...TICKER_ITEMS, ...TICKER_ITEMS].map((item, i) => (
              <span key={i} style={{
                fontFamily: "Inter, sans-serif",
                fontSize: "0.65rem",
                letterSpacing: "0.18em",
                textTransform: "uppercase",
                color: "rgba(250,248,245,0.7)",
                padding: "0 2rem",
                whiteSpace: "nowrap",
              }}>
                {item}
              </span>
            ))}
          </div>
        </div>

        {/* ── HERO ─────────────────────────────────── */}
        <section aria-label="Hero" style={{
          position: "relative",
          height: "calc(100svh - 36px)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          textAlign: "center",
          overflow: "hidden",
        }}>
          <Image
            src="https://velourperfume.com/cdn/shop/files/IMG_0742_5bf8a7b2-863e-4baa-bb61-e3566a398fef.png?v=1771789254&width=1800"
            alt=""
            fill
            priority
            style={{ objectFit: "cover", objectPosition: "center 30%" }}
            sizes="100vw"
          />
          {/* Layered overlay — more cinematic */}
          <div aria-hidden="true" style={{
            position: "absolute", inset: 0,
            background: "linear-gradient(170deg, rgba(12,11,9,0.65) 0%, rgba(12,11,9,0.3) 45%, rgba(12,11,9,0.7) 100%)",
          }} />

          {/* Decorative ring */}
          <div aria-hidden="true" style={{
            position: "absolute",
            width: "min(560px, 80vw)",
            height: "min(560px, 80vw)",
            borderRadius: "50%",
            border: "1px solid rgba(201,168,76,0.18)",
            pointerEvents: "none",
          }} />

          <div style={{ position: "relative", zIndex: 1, padding: "0 1.5rem", maxWidth: "680px" }}>
            <span className="eyebrow" style={{ color: "#c9a84c", letterSpacing: "0.38em" }}>
              Captivating Elegance
            </span>

            <h1 style={{
              fontFamily: "Cormorant Garamond, serif",
              fontSize: "clamp(3.5rem, 10vw, 7rem)",
              fontWeight: 300,
              lineHeight: 1,
              color: "#faf8f5",
              letterSpacing: "-0.01em",
              marginBottom: "1.5rem",
            }}>
              Awaken<br />
              <em style={{ fontStyle: "italic", color: "#c9a84c" }}>your senses</em>
            </h1>

            <span className="gold-bar" style={{ margin: "0 auto 1.5rem" }} />

            <p style={{
              fontFamily: "Cormorant Garamond, serif",
              fontSize: "clamp(1rem, 2.2vw, 1.2rem)",
              fontWeight: 300,
              color: "rgba(250,248,245,0.72)",
              lineHeight: 1.9,
              maxWidth: "420px",
              margin: "0 auto 2.75rem",
            }}>
              Luxurious fragrances that tell your unique story.
            </p>

            <div style={{ display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap" }}>
              <a href="#featured-products" className="btn-dark">
                Shop Collection
              </a>
              <a href="/catalog/tester-pack" className="btn-light">
                Try a Sample — ₹149
              </a>
            </div>
          </div>

          {/* Scroll indicator */}
          <div aria-hidden="true" style={{
            position: "absolute",
            bottom: "2rem",
            left: "50%",
            transform: "translateX(-50%)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "6px",
          }}>
            <span style={{
              fontFamily: "Inter, sans-serif",
              fontSize: "0.55rem",
              letterSpacing: "0.25em",
              textTransform: "uppercase",
              color: "rgba(250,248,245,0.45)",
            }}>Scroll</span>
            <div style={{
              width: "1px",
              height: "40px",
              background: "linear-gradient(to bottom, rgba(201,168,76,0.6), transparent)",
            }} />
          </div>
        </section>

        {/* ── FEATURED PRODUCTS ────────────────────── */}
        <section
          id="featured-products"
          aria-labelledby="featured-heading"
          style={{ padding: "6rem 1.5rem", maxWidth: "1200px", margin: "0 auto" }}
        >
          <div className="reveal" style={{ textAlign: "center", marginBottom: "3.5rem" }}>
            <span className="eyebrow">Our Signatures</span>
            <h2 id="featured-heading" className="section-heading">
              Featured Fragrances
            </h2>
          </div>

          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))",
            gap: "1.5rem",
          }}>
            {PRODUCTS.map((product, i) => (
              <div
                key={product.id}
                className={`reveal reveal-delay-${Math.min(i + 1, 4)}`}
              >
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        </section>

        {/* ── BRAND STORY ──────────────────────────── */}
        <section aria-labelledby="story-heading" style={{
          position: "relative",
          minHeight: "560px",
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          overflow: "hidden",
        }} className="hidden md:grid">
          {/* Left — image */}
          <div className="img-zoom" style={{ position: "relative", minHeight: "560px" }}>
            <Image
              src="https://velourperfume.com/cdn/shop/files/ChatGPT_Image_Feb_16_2026_11_06_14_PM.png?v=1771263453&width=1200"
              alt="The essence of sophistication"
              fill
              style={{ objectFit: "cover" }}
              sizes="50vw"
            />
          </div>
          {/* Right — copy */}
          <div className="reveal" style={{
            background: "#f2ede4",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            padding: "5rem 4rem",
          }}>
            <span className="eyebrow" style={{ color: "#c9a84c" }}>Our Philosophy</span>
            <h2 id="story-heading" className="section-heading" style={{ marginBottom: "1.5rem" }}>
              The essence of<br />sophistication
            </h2>
            <span className="gold-bar" style={{ marginBottom: "1.5rem" }} />
            <p style={{
              fontFamily: "Cormorant Garamond, serif",
              fontSize: "1.05rem",
              lineHeight: 1.9,
              color: "#4a4641",
              marginBottom: "2.5rem",
            }}>
              Every Velour fragrance begins with a vision — a memory, a feeling, a place in time.
              We craft each scent to be more than a perfume: it is a statement of who you are
              and the impression you leave behind.
            </p>
            <Link href="/catalog" className="btn-outline-dark" style={{ alignSelf: "flex-start" }}>
              Shop Now
            </Link>
          </div>
        </section>

        {/* Brand story — mobile version (stacked) */}
        <section aria-labelledby="story-heading-mobile" className="md:hidden"
          style={{ background: "#f2ede4", padding: "4rem 1.5rem" }}>
          <div className="reveal" style={{ textAlign: "center" }}>
            <span className="eyebrow" style={{ color: "#c9a84c" }}>Our Philosophy</span>
            <h2 id="story-heading-mobile" className="section-heading" style={{ marginBottom: "1.25rem" }}>
              The essence of sophistication
            </h2>
            <span className="gold-bar" style={{ margin: "0 auto 1.5rem" }} />
            <p style={{
              fontFamily: "Cormorant Garamond, serif",
              fontSize: "1.05rem",
              lineHeight: 1.9,
              color: "#4a4641",
              marginBottom: "2rem",
            }}>
              Every Velour fragrance begins with a vision. We craft each scent to be
              more than a perfume — it is a statement of who you are.
            </p>
            <Link href="/catalog" className="btn-outline-dark">Shop Now</Link>
          </div>
        </section>

        {/* ── FRAGRANCE NOTES EXPLAINER ────────────── */}
        <section aria-labelledby="notes-heading" style={{
          padding: "6rem 1.5rem",
          maxWidth: "1100px",
          margin: "0 auto",
        }}>
          <div className="reveal" style={{ textAlign: "center", marginBottom: "3.5rem" }}>
            <span className="eyebrow">How It Works</span>
            <h2 id="notes-heading" className="section-heading">
              The fragrance journey
            </h2>
          </div>
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
            gap: "1px",
            background: "#e5e0d8",
            border: "1px solid #e5e0d8",
          }}>
            {[
              {
                label: "Top Notes",
                sub: "0 – 30 min",
                desc: "The opening burst — light, volatile, and immediately inviting. Your first impression.",
                bg: "#faf8f5",
                delay: "reveal-delay-1",
              },
              {
                label: "Heart Notes",
                sub: "30 min – 4 hrs",
                desc: "The soul of the fragrance. Rich, full, and enduring. This is the true character.",
                bg: "#f2ede4",
                delay: "reveal-delay-2",
              },
              {
                label: "Base Notes",
                sub: "4 – 8+ hrs",
                desc: "The memory — deep, warm, and unforgettable. The trail you leave behind.",
                bg: "#0c0b09",
                delay: "reveal-delay-3",
                dark: true,
              },
            ].map((note) => (
              <div
                key={note.label}
                className={`reveal ${note.delay}`}
                style={{
                  background: note.bg,
                  padding: "2.5rem 2rem",
                }}
              >
                <p style={{
                  fontFamily: "Inter, sans-serif",
                  fontSize: "0.58rem",
                  letterSpacing: "0.22em",
                  textTransform: "uppercase",
                  color: note.dark ? "#c9a84c" : "#7a7269",
                  marginBottom: "0.65rem",
                }}>
                  {note.sub}
                </p>
                <h3 style={{
                  fontFamily: "Cormorant Garamond, serif",
                  fontSize: "1.5rem",
                  fontWeight: 400,
                  color: note.dark ? "#faf8f5" : "#0c0b09",
                  marginBottom: "0.85rem",
                }}>
                  {note.label}
                </h3>
                <p style={{
                  fontFamily: "Inter, sans-serif",
                  fontSize: "0.78rem",
                  lineHeight: 1.75,
                  color: note.dark ? "rgba(250,248,245,0.55)" : "#7a7269",
                }}>
                  {note.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* ── TIMELESS ALLURE (full-bleed editorial) ── */}
        <section aria-label="Timeless allure" style={{
          position: "relative",
          minHeight: "520px",
          display: "flex",
          alignItems: "center",
          justifyContent: "flex-end",
          overflow: "hidden",
        }}>
          <Image
            src="https://velourperfume.com/cdn/shop/files/ChatGPT_Image_Feb_22_2026_10_13_35_PM.jpg?v=1771832146&width=1800"
            alt="Timeless allure — Experience lasting sophistication"
            fill
            style={{ objectFit: "cover", objectPosition: "center" }}
            sizes="100vw"
          />
          <div aria-hidden="true" style={{
            position: "absolute", inset: 0,
            background: "linear-gradient(to left, rgba(12,11,9,0.75) 0%, rgba(12,11,9,0.15) 60%)",
          }} />
          <div className="reveal" style={{
            position: "relative",
            zIndex: 1,
            textAlign: "right",
            padding: "4rem min(8vw, 5rem) 4rem 1.5rem",
            maxWidth: "480px",
          }}>
            <span className="eyebrow" style={{ color: "#c9a84c", textAlign: "right" }}>
              Timeless Allure
            </span>
            <h2 style={{
              fontFamily: "Cormorant Garamond, serif",
              fontSize: "clamp(2rem, 4vw, 3rem)",
              fontWeight: 300,
              color: "#faf8f5",
              lineHeight: 1.15,
              marginBottom: "1.5rem",
            }}>
              Experience lasting<br />sophistication.
            </h2>
            <Link href="/catalog/zyris" className="btn-dark">
              Discover Zyris
            </Link>
          </div>
        </section>

        {/* ── TRUST STRIP ──────────────────────────── */}
        <section aria-label="Why Velour" style={{
          borderTop: "1px solid #e5e0d8",
          borderBottom: "1px solid #e5e0d8",
          padding: "3rem 1.5rem",
        }}>
          <div style={{
            maxWidth: "1100px",
            margin: "0 auto",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
            gap: "2rem",
            textAlign: "center",
          }}>
            {[
              { icon: "💧", title: "30% Oil Concentration", sub: "Strong projection, rich sillage" },
              { icon: "🌡", title: "Indian Weather Formula", sub: "Built for heat & humidity" },
              { icon: "⏳", title: "2-Month Maturing", sub: "Aged for balance & richness" },
              { icon: "✦", title: "91% Scent DNA Match", sub: "True-to-designer experience" },
            ].map((item, i) => (
              <div key={i} className={`reveal reveal-delay-${i + 1}`} style={{
                display: "flex", flexDirection: "column", alignItems: "center", gap: "0.5rem",
              }}>
                <span style={{ fontSize: "1.35rem" }}>{item.icon}</span>
                <p style={{
                  fontFamily: "Inter, sans-serif",
                  fontSize: "0.72rem",
                  fontWeight: 500,
                  letterSpacing: "0.05em",
                  color: "#0c0b09",
                }}>
                  {item.title}
                </p>
                <p style={{
                  fontFamily: "Inter, sans-serif",
                  fontSize: "0.7rem",
                  color: "#7a7269",
                  lineHeight: 1.5,
                }}>
                  {item.sub}
                </p>
              </div>
            ))}
          </div>
        </section>

      </main>

      <Footer />

      {/* ── BACK TO TOP ──────────────────────────── */}
      <button
        id="back-to-top"
        className="back-to-top"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        aria-label="Back to top"
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
          stroke="currentColor" strokeWidth="2" strokeLinecap="round"
          aria-hidden="true">
          <polyline points="18 15 12 9 6 15" />
        </svg>
      </button>
    </>
  );
}