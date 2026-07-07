// app/catalog/[slug]/page.tsx
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import { getProductBySlug, getRelated, PRODUCTS } from "../../lib/products";
import ProductGallery from "../../components/ProductGallery";
import ProductActions from "../../components/ProductActions";
import ProductCard from "../../components/ProductCard";

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return { title: "Product not found — Velour Perfume" };
  return {
    title: `${product.name} — Velour Perfume`,
    description: product.description,
    openGraph: {
      title: `${product.name} — Velour Perfume`,
      description: product.description,
      images: [{ url: product.images[0] }],
      type: "website",
    },
  };
}

// ── Section heading helper ──────────────────────────────────
function SectionHeading({ emoji, title }: { emoji: string; title: string }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: "0.6rem", marginBottom: "1.25rem" }}>
      <span style={{ fontSize: "1.1rem" }}>{emoji}</span>
      <h2 style={{
        fontFamily: "Cormorant Garamond, serif",
        fontSize: "1.35rem",
        fontWeight: 400,
        color: "#0c0b09",
      }}>
        {title}
      </h2>
    </div>
  );
}

// ── Divider ─────────────────────────────────────────────────
function GoldDivider() {
  return (
    <div style={{
      width: "36px",
      height: "1px",
      background: "#c9a84c",
      margin: "2rem 0",
    }} />
  );
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  const related = getRelated(slug);
  const discount = product.originalPrice
    ? Math.round(
        ((product.originalPrice - product.price) / product.originalPrice) * 100
      )
    : null;

  return (
    <>
      <Navbar />
      <main id="main-content" style={{ paddingTop: "72px" }}>

        {/* ── BREADCRUMB ── */}
        <nav
          aria-label="Breadcrumb"
          style={{ maxWidth: "1200px", margin: "0 auto", padding: "1rem 1.25rem 0" }}
        >
          <ol style={{
            listStyle: "none",
            display: "flex",
            gap: "0.5rem",
            alignItems: "center",
            fontFamily: "Inter, sans-serif",
            fontSize: "0.7rem",
            color: "#7a7269",
          }}>
            <li><a href="/" style={{ color: "#7a7269", textDecoration: "none" }}>Home</a></li>
            <li aria-hidden="true" style={{ opacity: 0.4 }}>/</li>
            <li><a href="/catalog" style={{ color: "#7a7269", textDecoration: "none" }}>Catalog</a></li>
            <li aria-hidden="true" style={{ opacity: 0.4 }}>/</li>
            <li style={{ color: "#0c0b09" }} aria-current="page">{product.name}</li>
          </ol>
        </nav>

        {/* ── PRODUCT HERO: IMAGE + BUY BOX ── */}
        <div style={{
          maxWidth: "800px",
          margin: "0 auto",
          padding: "0 1.25rem clamp(3rem, 6vw, 5rem)",
          // display: "grid",
          // gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
          // gap: "4rem",
          // alignItems: "start",
        }}>
          {/* LEFT — Gallery */}
          <ProductGallery images={product.images} name={product.name} />

          {/* RIGHT — Buy box */}
          <div>
            {/* Badge */}
            {product.badge && (
              <span style={{
                display: "inline-block",
                background: product.badge === "Bundle" ? "#c9a84c" : "#0c0b09",
                color: product.badge === "Bundle" ? "#0c0b09" : "#faf8f5",
                fontFamily: "Inter, sans-serif",
                fontSize: "0.6rem",
                fontWeight: 500,
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                padding: "0.25rem 0.75rem",
                marginBottom: "1rem",
                // display: "block",
                width: "fit-content",
              }}>
                {product.badge}
              </span>
            )}

            {/* Title */}
            <h1 style={{
              fontFamily: "Cormorant Garamond, serif",
              fontSize: "clamp(1.8rem, 4vw, 2.75rem)",
              fontWeight: 300,
              lineHeight: 1.15,
              marginBottom: "0.5rem",
            }}>
              {product.name}
            </h1>

            {/* Tagline */}
            <p style={{
              fontFamily: "Cormorant Garamond, serif",
              fontSize: "1rem",
              fontStyle: "italic",
              color: "#7a7269",
              marginBottom: "0.75rem",
              lineHeight: 1.6,
            }}>
              {product.tagline}
            </p>

            {/* Size */}
            <p style={{
              fontFamily: "Inter, sans-serif",
              fontSize: "0.72rem",
              color: "#7a7269",
              letterSpacing: "0.06em",
              marginBottom: "1.25rem",
            }}>
              {product.size}
            </p>

            {/* Price */}
            <div style={{
              display: "flex",
              alignItems: "baseline",
              gap: "0.85rem",
              marginBottom: "1.75rem",
            }}>
              <span style={{
                fontFamily: "Inter, sans-serif",
                fontSize: "1.6rem",
                fontWeight: 500,
              }}>
                ₹{product.price.toLocaleString("en-IN")}
              </span>
              {product.originalPrice && (
                <>
                  <span
                    aria-label={`Original price ₹${product.originalPrice}`}
                    style={{
                      fontFamily: "Inter, sans-serif",
                      fontSize: "1rem",
                      color: "#a09890",
                      textDecoration: "line-through",
                    }}
                  >
                    ₹{product.originalPrice.toLocaleString("en-IN")}
                  </span>
                  {discount && (
                    <span style={{
                      fontFamily: "Inter, sans-serif",
                      fontSize: "0.72rem",
                      fontWeight: 500,
                      color: "#16a34a",
                    }}>
                      {discount}% off
                    </span>
                  )}
                </>
              )}
            </div>

            {/* Fragrance notes pill row */}
            {product.notes && (
              <div style={{
                background: "#f2ede4",
                padding: "1rem 1.25rem",
                marginBottom: "1.75rem",
              }}>
                <p style={{
                  fontFamily: "Inter, sans-serif",
                  fontSize: "0.6rem",
                  letterSpacing: "0.2em",
                  textTransform: "uppercase",
                  color: "#c9a84c",
                  marginBottom: "0.75rem",
                }}>
                  Fragrance Notes
                </p>
                <div style={{ display: "flex", flexDirection: "column", gap: "0.4rem" }}>
                  {[
                    { label: "Top", value: product.notes.top },
                    { label: "Heart", value: product.notes.heart },
                    { label: "Base", value: product.notes.base },
                  ].map((note) => (
                    <div key={note.label} style={{ display: "flex", gap: "0.75rem", alignItems: "baseline" }}>
                      <span style={{
                        fontFamily: "Inter, sans-serif",
                        fontSize: "0.68rem",
                        fontWeight: 500,
                        color: "#0c0b09",
                        minWidth: "36px",
                      }}>
                        {note.label}
                      </span>
                      <span style={{
                        fontFamily: "Inter, sans-serif",
                        fontSize: "0.72rem",
                        color: "#7a7269",
                      }}>
                        {note.value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Qty + Add to cart */}
            <ProductActions product={product} />
          </div>
        </div>

        {/* ── DETAILED CONTENT SECTIONS ── */}
        <div style={{
          maxWidth: "800px",
          margin: "0 auto",
          padding: "0 1.5rem 5rem",
        }}>

          {/* Description */}
          <p style={{
            fontFamily: "Cormorant Garamond, serif",
            fontSize: "1.1rem",
            lineHeight: 1.9,
            color: "#2a2520",
            marginBottom: "0",
          }}>
            {product.description}
          </p>

          {/* Simple highlights (tester pack / trio) */}
          {product.highlights && (
            <>
              <GoldDivider />
              <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "0.75rem" }}>
                {product.highlights.map((h, i) => (
                  <li key={i} style={{
                    display: "flex",
                    gap: "0.75rem",
                    alignItems: "flex-start",
                    fontFamily: "Inter, sans-serif",
                    fontSize: "0.85rem",
                    lineHeight: 1.7,
                    color: "#3a342e",
                  }}>
                    <span style={{ color: "#c9a84c", flexShrink: 0, marginTop: "3px" }}>✦</span>
                    {h}
                  </li>
                ))}
              </ul>
            </>
          )}

          {/* Fragrance story (Savage / Zyris) */}
          {product.fragranceStory && (
            <>
              <GoldDivider />
              <SectionHeading emoji="✨" title="Fragrance Story" />
              <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
                {[
                  { label: "Opening", text: product.fragranceStory.opening },
                  { label: "Heart", text: product.fragranceStory.heart },
                  { label: "Base", text: product.fragranceStory.base },
                ].map((stage) => (
                  <div key={stage.label} style={{ display: "flex", gap: "1rem", alignItems: "flex-start" }}>
                    <div style={{
                      minWidth: "60px",
                      fontFamily: "Inter, sans-serif",
                      fontSize: "0.62rem",
                      fontWeight: 500,
                      letterSpacing: "0.12em",
                      textTransform: "uppercase",
                      color: "#c9a84c",
                      paddingTop: "3px",
                    }}>
                      {stage.label}
                    </div>
                    <p style={{
                      fontFamily: "Cormorant Garamond, serif",
                      fontSize: "1.05rem",
                      lineHeight: 1.8,
                      color: "#2a2520",
                    }}>
                      {stage.text}
                    </p>
                  </div>
                ))}
                <p style={{
                  fontFamily: "Cormorant Garamond, serif",
                  fontSize: "1rem",
                  fontStyle: "italic",
                  color: "#7a7269",
                  paddingLeft: "4.5rem",
                  lineHeight: 1.7,
                }}>
                  {product.fragranceStory.summary}
                </p>
              </div>
            </>
          )}

          {/* Why choose */}
          {product.whyChoose && (
            <>
              <GoldDivider />
              <SectionHeading emoji="⭐" title={`Why Choose Velour Perfume ${product.name}?`} />
              <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
                {product.whyChoose.map((item, i) => (
                  <div key={i} style={{
                    borderLeft: "2px solid #c9a84c",
                    paddingLeft: "1.25rem",
                  }}>
                    <p style={{
                      fontFamily: "Inter, sans-serif",
                      fontSize: "0.8rem",
                      fontWeight: 500,
                      color: "#0c0b09",
                      marginBottom: "0.3rem",
                    }}>
                      {item.title}
                    </p>
                    <p style={{
                      fontFamily: "Inter, sans-serif",
                      fontSize: "0.78rem",
                      color: "#7a7269",
                      lineHeight: 1.7,
                    }}>
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </>
          )}

          {/* Perfect for */}
          {product.perfectFor && (
            <>
              <GoldDivider />
              <SectionHeading emoji="🕴" title="Perfect For" />
              <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                {product.perfectFor.map((item, i) => (
                  <li key={i} style={{
                    display: "flex",
                    gap: "0.75rem",
                    alignItems: "center",
                    fontFamily: "Inter, sans-serif",
                    fontSize: "0.82rem",
                    color: "#3a342e",
                    lineHeight: 1.6,
                  }}>
                    <span style={{
                      width: "6px",
                      height: "6px",
                      borderRadius: "50%",
                      background: "#c9a84c",
                      flexShrink: 0,
                    }} />
                    {item}
                  </li>
                ))}
              </ul>
            </>
          )}

          {/* How to use */}
          {product.howToUse && (
            <>
              <GoldDivider />
              <SectionHeading emoji="💧" title="How to Use" />
              <p style={{
                fontFamily: "Inter, sans-serif",
                fontSize: "0.8rem",
                color: "#7a7269",
                marginBottom: "0.85rem",
                lineHeight: 1.6,
              }}>
                Apply generously on pulse points:
              </p>
              <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "0.45rem" }}>
                {product.howToUse.map((tip, i) => (
                  <li key={i} style={{
                    display: "flex",
                    gap: "0.75rem",
                    alignItems: "center",
                    fontFamily: "Inter, sans-serif",
                    fontSize: "0.82rem",
                    color: "#3a342e",
                  }}>
                    <span style={{
                      width: "6px",
                      height: "6px",
                      borderRadius: "50%",
                      background: "#c9a84c",
                      flexShrink: 0,
                    }} />
                    {tip}
                  </li>
                ))}
              </ul>
              <p style={{
                fontFamily: "Inter, sans-serif",
                fontSize: "0.78rem",
                color: "#7a7269",
                marginTop: "0.85rem",
                lineHeight: 1.6,
              }}>
                For best performance in Indian weather, use 6–8 sprays.
              </p>
            </>
          )}

          {/* Closing line */}
          {product.closingLine && (
            <>
              <GoldDivider />
              <p style={{
                fontFamily: "Cormorant Garamond, serif",
                fontSize: "1.1rem",
                fontStyle: "italic",
                color: "#0c0b09",
                lineHeight: 1.8,
                textAlign: "center",
              }}>
                {product.closingLine}
              </p>
            </>
          )}
        </div>

        {/* ── YOU MAY ALSO LIKE ── */}
        {related.length > 0 && (
          <section
            aria-labelledby="related-heading"
            style={{ background: "#f2ede4", padding: "4rem 1.5rem" }}
          >
            <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
              <div style={{ textAlign: "center", marginBottom: "2.5rem" }}>
                <p style={{
                  fontFamily: "Inter, sans-serif",
                  fontSize: "0.62rem",
                  letterSpacing: "0.28em",
                  textTransform: "uppercase",
                  color: "#c9a84c",
                  marginBottom: "0.5rem",
                }}>
                  Explore More
                </p>
                <h2
                  id="related-heading"
                  style={{
                    fontFamily: "Cormorant Garamond, serif",
                    fontSize: "clamp(1.6rem, 3vw, 2.25rem)",
                    fontWeight: 300,
                  }}
                >
                  You May Also Like
                </h2>
              </div>
              <div style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fill, minmax(230px, 1fr))",
                gap: "1.5rem",
              }}>
                {related.map((p) => (
                  <ProductCard key={p.id} product={p} />
                ))}
              </div>
            </div>
          </section>
        )}

      </main>
      <Footer />
    </>
  );
}