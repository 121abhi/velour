// app/page.tsx
"use client";

import { useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import { PRODUCTS } from "./lib/products";
import ProductCard from "./components/ProductCard";

const SCENT_PROFILES = [
  { label: "Floral",  color: "#EC4899", icon: "🌸" },
  { label: "Woody",   color: "#92400E", icon: "🪵" },
  { label: "Citrus",  color: "#F59E0B", icon: "🍋" },
  { label: "Fresh",   color: "#06B6D4", icon: "❄️" },
];

const TICKER = [
  "Free delivery above ₹499", "✦",
  "30% Oil Concentration", "✦",
  "91% Scent DNA", "✦",
  "2-Month Maturing", "✦",
  "Made for India", "✦",
];

function useScrollReveal() {
  useEffect(() => {
    const els = document.querySelectorAll(".reveal");
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("visible");
          obs.unobserve(e.target);
        }
      }),
      { threshold: 0.08 }
    );
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);
}

function useBackToTop() {
  useEffect(() => {
    const btn = document.getElementById("btt");
    if (!btn) return;
    const fn = () => btn.classList.toggle("visible", window.scrollY > 500);
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);
}

export default function HomePage() {
  useScrollReveal();
  useBackToTop();

  return (
    <>
      <Navbar />
      <main id="main-content" className="page-enter">

        {/* ── TICKER ── */}
        <div style={{
          background: "#0c0b09",
          padding: "0.5rem 0",
          overflow: "hidden",
          marginTop: "70px",
          position: "relative",
          zIndex: 50,
        }}>
          <div className="marquee-track" aria-hidden="true">
            {[...TICKER, ...TICKER].map((t, i) => (
              <span key={i} style={{
                fontFamily: "Inter, sans-serif",
                fontSize: "0.58rem",
                fontWeight: 500,
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                color: i % 2 === 0
                  ? "rgba(250,248,245,0.6)"
                  : "#c9a84c",
                padding: "0 1.5rem",
                whiteSpace: "nowrap",
              }}>
                {t}
              </span>
            ))}
          </div>
        </div>

        {/* ── HERO ── */}
        <section aria-label="Hero" style={{
          position: "relative",
          minHeight: "100svh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          textAlign: "center",
          overflow: "hidden",
          background: "#0c0b09",
        }}>
          <Image
            src="https://velourperfume.com/cdn/shop/files/IMG_0742_5bf8a7b2-863e-4baa-bb61-e3566a398fef.png?v=1771789254&width=1800"
            alt=""
            fill
            priority
            style={{ objectFit: "cover", objectPosition: "center 30%", opacity: 0.55 }}
            sizes="100vw"
          />
          <div aria-hidden="true" style={{
            position: "absolute", inset: 0,
            background: "linear-gradient(180deg, rgba(12,11,9,0.3) 0%, rgba(12,11,9,0.7) 100%)",
          }} />

          {/* Decorative ring — hidden on small screens */}
          <div aria-hidden="true" style={{
            position: "absolute",
            width: "min(520px, 80vw)",
            height: "min(520px, 80vw)",
            borderRadius: "50%",
            border: "1px solid rgba(201,168,76,0.18)",
            pointerEvents: "none",
          }} />

          <div style={{
            position: "relative",
            zIndex: 1,
            padding: "2rem 1.25rem",
            maxWidth: "680px",
            width: "100%",
          }}>
            <p style={{
              fontFamily: "Inter, sans-serif",
              fontSize: "0.6rem",
              letterSpacing: "0.35em",
              textTransform: "uppercase",
              color: "#c9a84c",
              marginBottom: "1rem",
            }}>
              Captivating Elegance
            </p>

            <h1 style={{
              fontFamily: "Cormorant Garamond, serif",
              fontSize: "clamp(2.8rem, 12vw, 7rem)",
              fontWeight: 300,
              lineHeight: 1.05,
              color: "#faf8f5",
              letterSpacing: "-0.01em",
              marginBottom: "1.25rem",
            }}>
              Awaken<br />
              <em style={{ fontStyle: "italic", color: "#c9a84c" }}>your senses</em>
            </h1>

            <span className="gold-bar" style={{ margin: "0 auto 1.25rem" }} />

            <p style={{
              fontFamily: "Cormorant Garamond, serif",
              fontSize: "clamp(0.95rem, 3vw, 1.2rem)",
              fontWeight: 300,
              color: "rgba(250,248,245,0.72)",
              lineHeight: 1.85,
              maxWidth: "400px",
              margin: "0 auto 2rem",
            }}>
              Luxurious fragrances that tell your unique story.
            </p>

            {/* Buttons — stack on very small screens */}
            <div style={{
              display: "flex",
              gap: "0.75rem",
              justifyContent: "center",
              flexWrap: "wrap",
              padding: "0 0.5rem",
            }}>
              <a href="#featured-products" className="btn-dark" style={{ flex: "1 1 auto", maxWidth: "220px", textAlign: "center" }}>
                Shop Collection
              </a>
              <a href="/catalog/tester-pack" className="btn-light" style={{ flex: "1 1 auto", maxWidth: "220px", textAlign: "center" }}>
                Try a Sample — ₹149
              </a>
            </div>
          </div>

          {/* Scroll cue */}
          <div aria-hidden="true" style={{
            position: "absolute",
            bottom: "1.5rem",
            left: "50%",
            transform: "translateX(-50%)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "6px",
          }}>
            <span style={{
              fontFamily: "Inter, sans-serif",
              fontSize: "0.5rem",
              letterSpacing: "0.25em",
              textTransform: "uppercase",
              color: "rgba(250,248,245,0.35)",
            }}>Scroll</span>
            <div style={{
              width: "1px",
              height: "36px",
              background: "linear-gradient(to bottom, rgba(201,168,76,0.6), transparent)",
            }} />
          </div>
        </section>

        {/* ── FEATURED PRODUCTS ── */}
        <section
          id="featured-products"
          aria-labelledby="featured-heading"
          style={{ padding: "4rem 1.25rem 5rem", maxWidth: "1200px", margin: "0 auto" }}
        >
          <div className="reveal" style={{ textAlign: "center", marginBottom: "3rem" }}>
            <span className="eyebrow">Our Signatures</span>
            <h2 id="featured-heading" className="section-heading">
              Featured Fragrances
            </h2>
          </div>

          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 220px), 1fr))",
            gap: "1rem",
          }}>
            {PRODUCTS.map((product, i) => (
              <div key={product.id} className={`reveal reveal-delay-${Math.min(i + 1, 4)}`}>
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        </section>

        {/* ── BRAND STORY — desktop: side by side, mobile: stacked ── */}
        <section aria-labelledby="story-heading" style={{ background: "#f2ede4" }}>
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 340px), 1fr))",
          }}>
            {/* Image */}
            <div style={{ position: "relative", minHeight: "320px" }}>
              <Image
                src="https://velourperfume.com/cdn/shop/files/ChatGPT_Image_Feb_16_2026_11_06_14_PM.png?v=1771263453&width=1200"
                alt="The essence of sophistication"
                fill
                style={{ objectFit: "cover" }}
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>

            {/* Copy */}
            <div className="reveal" style={{
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              padding: "clamp(2.5rem, 6vw, 5rem) clamp(1.5rem, 5vw, 4rem)",
            }}>
              <span className="eyebrow">Our Philosophy</span>
              <h2 id="story-heading" className="section-heading" style={{ marginBottom: "1.25rem" }}>
                The essence of<br />sophistication
              </h2>
              <span className="gold-bar" style={{ marginBottom: "1.25rem" }} />
              <p style={{
                fontFamily: "Cormorant Garamond, serif",
                fontSize: "clamp(1rem, 2.5vw, 1.1rem)",
                lineHeight: 1.9,
                color: "#4a4641",
                marginBottom: "2rem",
              }}>
                Every Velour fragrance begins with a vision — a memory, a feeling, a place in time.
                We craft each scent to be more than a perfume: it is a statement of who you are
                and the impression you leave behind.
              </p>
              <Link href="/catalog" className="btn-dark" style={{ alignSelf: "flex-start" }}>
                Shop Now
              </Link>
            </div>
          </div>
        </section>

        {/* ── FRAGRANCE NOTES ── */}
        <section aria-labelledby="notes-heading" style={{
          padding: "4rem 1.25rem",
          maxWidth: "1100px",
          margin: "0 auto",
        }}>
          <div className="reveal" style={{ textAlign: "center", marginBottom: "3rem" }}>
            <span className="eyebrow">How It Works</span>
            <h2 id="notes-heading" className="section-heading">
              The fragrance journey
            </h2>
          </div>

          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 240px), 1fr))",
            gap: "1px",
            background: "#e5e0d8",
            border: "1px solid #e5e0d8",
            overflow: "hidden",
          }}>
            {[
              {
                label: "Top Notes",
                sub: "0 – 30 min",
                desc: "The opening burst — light, volatile, immediately inviting. Your first impression.",
                bg: "#faf8f5",
                dark: false,
                delay: "reveal-delay-1",
              },
              {
                label: "Heart Notes",
                sub: "30 min – 4 hrs",
                desc: "The soul of the fragrance. Rich, full, and enduring. The true character.",
                bg: "#f2ede4",
                dark: false,
                delay: "reveal-delay-2",
              },
              {
                label: "Base Notes",
                sub: "4 – 8+ hrs",
                desc: "The memory — deep, warm, and unforgettable. The trail you leave behind.",
                bg: "#0c0b09",
                dark: true,
                delay: "reveal-delay-3",
              },
            ].map((note) => (
              <div key={note.label} className={`reveal ${note.delay}`}
                style={{ background: note.bg, padding: "clamp(1.5rem, 4vw, 2.5rem) clamp(1.25rem, 3vw, 2rem)" }}>
                <p style={{
                  fontFamily: "Inter, sans-serif",
                  fontSize: "0.58rem",
                  letterSpacing: "0.2em",
                  textTransform: "uppercase",
                  color: note.dark ? "#c9a84c" : "#7a7269",
                  marginBottom: "0.6rem",
                }}>
                  {note.sub}
                </p>
                <h3 style={{
                  fontFamily: "Cormorant Garamond, serif",
                  fontSize: "clamp(1.25rem, 3vw, 1.5rem)",
                  fontWeight: 400,
                  color: note.dark ? "#faf8f5" : "#0c0b09",
                  marginBottom: "0.75rem",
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

        {/* ── EDITORIAL CLOSER ── */}
        <section aria-label="Timeless allure" style={{
          position: "relative",
          minHeight: "420px",
          display: "flex",
          alignItems: "center",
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
            background: "linear-gradient(to right, rgba(12,11,9,0.85) 0%, rgba(12,11,9,0.3) 70%)",
          }} />
          <div className="reveal" style={{
            position: "relative",
            zIndex: 1,
            padding: "3rem clamp(1.25rem, 8vw, 5rem)",
            maxWidth: "520px",
          }}>
            <span className="eyebrow">Timeless Allure</span>
            <h2 style={{
              fontFamily: "Cormorant Garamond, serif",
              fontSize: "clamp(1.75rem, 5vw, 3rem)",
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

        {/* ── TRUST STRIP ── */}
        <section aria-label="Why Velour" style={{
          borderTop: "1px solid #e5e0d8",
          borderBottom: "1px solid #e5e0d8",
          padding: "2.5rem 1.25rem",
          background: "#faf8f5",
        }}>
          <div style={{
            maxWidth: "1100px",
            margin: "0 auto",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 160px), 1fr))",
            gap: "1.5rem",
            textAlign: "center",
          }}>
            {[
              { icon: "💧", title: "30% Oil",          sub: "Strong projection & sillage" },
              { icon: "🌡", title: "India Formula",     sub: "Built for heat & humidity" },
              { icon: "⏳", title: "2-Month Matured",   sub: "Aged for balance & richness" },
              { icon: "✦",  title: "91% Scent DNA",     sub: "True-to-designer experience" },
            ].map((item, i) => (
              <div key={i} className={`reveal reveal-delay-${i + 1}`} style={{
                display: "flex", flexDirection: "column", alignItems: "center", gap: "0.4rem",
              }}>
                <span style={{ fontSize: "1.25rem" }}>{item.icon}</span>
                <p style={{
                  fontFamily: "Inter, sans-serif",
                  fontSize: "0.7rem", fontWeight: 500,
                  letterSpacing: "0.05em", color: "#0c0b09",
                }}>
                  {item.title}
                </p>
                <p style={{
                  fontFamily: "Inter, sans-serif",
                  fontSize: "0.68rem", color: "#7a7269", lineHeight: 1.5,
                }}>
                  {item.sub}
                </p>
              </div>
            ))}
          </div>
        </section>

      </main>

      <Footer />

      <button
        id="btt"
        className="back-to-top"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        aria-label="Back to top"
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
          stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
          <polyline points="18 15 12 9 6 15"/>
        </svg>
      </button>
    </>
  );
}