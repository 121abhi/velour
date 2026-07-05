// app/components/Footer.tsx
"use client";

import Link from "next/link";
import { useState } from "react";

export default function Footer() {
  const [email, setEmail]         = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [error, setError]         = useState("");

  function handleSubscribe(e: React.FormEvent) {
    e.preventDefault();
    const emailRegex = /^[^\s@]{1,64}@[^\s@]{1,255}\.[^\s@]{2,}$/;
    if (!emailRegex.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }
    setError("");
    setSubmitted(true);
    setEmail("");
  }

  return (
    <footer style={{ background: "#0c0b09", color: "#faf8f5" }}>
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          padding: "4rem 1.5rem 2rem",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: "3rem",
        }}
      >
        {/* ── Brand ── */}
        <div>
          <p style={{
            fontFamily: "Cormorant Garamond, serif",
            fontSize: "1.75rem",
            fontWeight: 300,
            letterSpacing: "0.28em",
            textTransform: "uppercase",
            marginBottom: "1rem",
          }}>
            Velour
          </p>
          <p style={{
            fontFamily: "Inter, sans-serif",
            fontSize: "0.78rem",
            lineHeight: 1.85,
            color: "rgba(250,248,245,0.5)",
            maxWidth: "240px",
          }}>
            Awaken your senses with luxurious fragrances that tell your unique story.
          </p>
        </div>

        {/* ── Navigation ── */}
        <div>
          <p style={{
            fontFamily: "Inter, sans-serif",
            fontSize: "0.62rem",
            letterSpacing: "0.22em",
            textTransform: "uppercase",
            color: "#c9a84c",
            marginBottom: "1.25rem",
          }}>
            Navigate
          </p>
          <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "0.8rem" }}>
            {[
              { label: "Home",           href: "/" },
              { label: "Catalog",        href: "/catalog" },
              { label: "Contact",        href: "/contact" },
              { label: "Privacy Policy", href: "/privacy" },
            ].map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  style={{
                    fontFamily: "Inter, sans-serif",
                    fontSize: "0.78rem",
                    color: "rgba(250,248,245,0.6)",
                    textDecoration: "none",
                    transition: "color 0.2s",
                  }}
                  onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.color = "#c9a84c")}
                  onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.color = "rgba(250,248,245,0.6)")}
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* ── Connect ── */}
        <div>
  <p
    style={{
      fontFamily: "Inter, sans-serif",
      fontSize: "0.62rem",
      letterSpacing: "0.22em",
      textTransform: "uppercase",
      color: "#c9a84c",
      marginBottom: "1.25rem",
    }}
  >
    Connect
  </p>

  {/* Social icons */}
  <div style={{ display: "flex", gap: "1rem", marginBottom: "2rem" }}>
    
    {/* Instagram */}
    <a
      href="https://www.instagram.com/velour_perfume26"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Velour Perfume on Instagram"
      style={{
        color: "rgba(250,248,245,0.6)",
        transition: "color 0.2s",
        display: "flex",
      }}
      onMouseEnter={(e) =>
        ((e.currentTarget as HTMLElement).style.color = "#c9a84c")
      }
      onMouseLeave={(e) =>
        ((e.currentTarget as HTMLElement).style.color =
          "rgba(250,248,245,0.6)")
      }
    >
      <svg
        width="19"
        height="19"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.4}
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
        <circle cx="12" cy="12" r="4" />
        <circle
          cx="17.5"
          cy="6.5"
          r="0.5"
          fill="currentColor"
          stroke="none"
        />
      </svg>
    </a>

    {/* Facebook */}
    <a
      href="https://facebook.com"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Velour Perfume on Facebook"
      style={{
        color: "rgba(250,248,245,0.6)",
        transition: "color 0.2s",
        display: "flex",
      }}
      onMouseEnter={(e) =>
        ((e.currentTarget as HTMLElement).style.color = "#c9a84c")
      }
      onMouseLeave={(e) =>
        ((e.currentTarget as HTMLElement).style.color =
          "rgba(250,248,245,0.6)")
      }
    >
      <svg
        width="19"
        height="19"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.4}
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" />
      </svg>
    </a>

  </div>


          {/* Newsletter */}
          <p style={{
            fontFamily: "Inter, sans-serif",
            fontSize: "0.62rem",
            letterSpacing: "0.22em",
            textTransform: "uppercase",
            color: "#c9a84c",
            marginBottom: "0.75rem",
          }}>
            Join our fragrance family
          </p>

          {submitted ? (
            <p style={{
              fontFamily: "Inter, sans-serif",
              fontSize: "0.8rem",
              color: "rgba(250,248,245,0.7)",
            }}>
              Thank you for subscribing ✦
            </p>
          ) : (
            <form onSubmit={handleSubscribe} noValidate aria-label="Newsletter signup">
              <div style={{ display: "flex" }}>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email address"
                  required
                  maxLength={254}
                  autoComplete="email"
                  aria-label="Email address for newsletter"
                  aria-describedby={error ? "footer-email-error" : undefined}
                  style={{
                    flex: 1,
                    padding: "0.65rem 0.85rem",
                    fontFamily: "Inter, sans-serif",
                    fontSize: "0.75rem",
                    background: "rgba(255,255,255,0.06)",
                    border: "1px solid rgba(255,255,255,0.14)",
                    borderRight: "none",
                    color: "#faf8f5",
                    outline: "none",
                  }}
                />
                <button
                  type="submit"
                  style={{
                    padding: "0.65rem 1.1rem",
                    fontFamily: "Inter, sans-serif",
                    fontSize: "0.62rem",
                    letterSpacing: "0.12em",
                    textTransform: "uppercase",
                    fontWeight: 500,
                    background: "#c9a84c",
                    color: "#0c0b09",
                    border: "none",
                    cursor: "pointer",
                    flexShrink: 0,
                  }}
                >
                  Join
                </button>
              </div>
              {error && (
                <p
                  id="footer-email-error"
                  role="alert"
                  style={{
                    fontFamily: "Inter, sans-serif",
                    fontSize: "0.72rem",
                    color: "#f87171",
                    marginTop: "0.4rem",
                  }}
                >
                  {error}
                </p>
              )}
            </form>
          )}
        </div>
      </div>

      {/* ── Bottom bar ── */}
      <div style={{
        maxWidth: "1200px",
        margin: "0 auto",
        padding: "1.5rem",
        borderTop: "1px solid rgba(255,255,255,0.08)",
        display: "flex",
        flexWrap: "wrap",
        gap: "1rem",
        justifyContent: "space-between",
        alignItems: "center",
      }}>
        <p style={{
          fontFamily: "Inter, sans-serif",
          fontSize: "0.7rem",
          color: "rgba(250,248,245,0.3)",
        }}>
          © {new Date().getFullYear()} Velour Perfume. All rights reserved.
        </p>
        <p style={{
          fontFamily: "Inter, sans-serif",
          fontSize: "0.7rem",
          color: "rgba(250,248,245,0.3)",
        }}>
          Made in Mumbai, India
        </p>
      </div>
    </footer>
  );
}