// app/contact/page.tsx
import type { Metadata } from "next";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import ContactClient from "../components/ContactClient";

export const metadata: Metadata = {
  title: "Contact — Velour Perfume",
  description:
    "Get in touch with Velour Perfume. Questions about orders, fragrances, or wholesale — we're here to help.",
};

export default function ContactPage() {
  return (
    <>
      <Navbar />
      <main id="main-content" style={{ paddingTop: "72px", minHeight: "100vh", background: "#faf8f5" }}>

        {/* ── PAGE HEADER ── */}
        <div style={{
          borderBottom: "1px solid #e5e0d8",
          padding: "3.5rem 1.5rem 2.5rem",
          background: "#faf8f5",
        }}>
          <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
            <nav aria-label="Breadcrumb" style={{ marginBottom: "1.25rem" }}>
              <ol style={{
                listStyle: "none", display: "flex", gap: "0.5rem",
                alignItems: "center",
                fontFamily: "Inter, sans-serif",
                fontSize: "0.7rem", color: "#7a7269",
              }}>
                <li>
                  <a href="/" style={{ color: "#7a7269", textDecoration: "none" }}>Home</a>
                </li>
                <li aria-hidden="true" style={{ opacity: 0.4 }}>/</li>
                <li style={{ color: "#0c0b09" }} aria-current="page">Contact</li>
              </ol>
            </nav>

            <p style={{
              fontFamily: "Inter, sans-serif",
              fontSize: "0.62rem", letterSpacing: "0.3em",
              textTransform: "uppercase", color: "#c9a84c",
              marginBottom: "0.5rem",
            }}>
              Get in Touch
            </p>
            <h1 style={{
              fontFamily: "Cormorant Garamond, serif",
              fontSize: "clamp(2rem, 4vw, 2.75rem)",
              fontWeight: 300, lineHeight: 1.1,
            }}>
              We'd love to hear from you
            </h1>
          </div>
        </div>

        {/* ── BODY ── */}
        <ContactClient />

      </main>
      <Footer />
    </>
  );
}