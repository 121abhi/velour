// app/components/CartDrawer.tsx
"use client";

import Image from "next/image";
import Link from "next/link";
import { useCart } from "../context/CartContext";

export default function CartDrawer() {
  const { items, isOpen, itemCount, subtotal, removeItem, updateQty, clearCart, closeCart } =
    useCart();

  return (
    <>
      {/* ── BACKDROP ── */}
      <div
        aria-hidden="true"
        onClick={closeCart}
        style={{
          position: "fixed",
          inset: 0,
          background: "rgba(12,11,9,0.45)",
          backdropFilter: "blur(3px)",
          zIndex: 200,
          opacity: isOpen ? 1 : 0,
          pointerEvents: isOpen ? "auto" : "none",
          transition: "opacity 0.3s ease",
        }}
      />

      {/* ── DRAWER PANEL ── */}
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Shopping cart"
        style={{
          position: "fixed",
          top: 0,
          right: 0,
          bottom: 0,
          width: "min(420px, 100vw)",
          background: "#faf8f5",
          zIndex: 201,
          display: "flex",
          flexDirection: "column",
          transform: isOpen ? "translateX(0)" : "translateX(100%)",
          transition: "transform 0.35s cubic-bezier(0.22, 1, 0.36, 1)",
          boxShadow: "-8px 0 48px rgba(0,0,0,0.12)",
        }}
      >
        {/* ── HEADER ── */}
        <div style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "1.25rem 1.5rem",
          borderBottom: "1px solid #e5e0d8",
          flexShrink: 0,
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: "0.6rem" }}>
            <h2 style={{
              fontFamily: "Cormorant Garamond, serif",
              fontSize: "1.35rem",
              fontWeight: 300,
            }}>
              Your Cart
            </h2>
            {itemCount > 0 && (
              <span style={{
                background: "#0c0b09",
                color: "#faf8f5",
                fontFamily: "Inter, sans-serif",
                fontSize: "0.6rem",
                fontWeight: 500,
                width: "20px",
                height: "20px",
                borderRadius: "50%",
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
              }}>
                {itemCount > 99 ? "99+" : itemCount}
              </span>
            )}
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
            {/* Clear cart */}
            {items.length > 0 && (
              <button
                onClick={clearCart}
                style={{
                  fontFamily: "Inter, sans-serif",
                  fontSize: "0.65rem",
                  color: "#7a7269",
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  letterSpacing: "0.05em",
                  textDecoration: "underline",
                  textUnderlineOffset: "2px",
                  padding: "4px",
                  minHeight: "44px",
                }}
              >
                Clear all
              </button>
            )}

            {/* Close button */}
            <button
              onClick={closeCart}
              aria-label="Close cart"
              style={{
                background: "none",
                border: "1px solid #e5e0d8",
                cursor: "pointer",
                color: "#0c0b09",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                width: "36px",
                height: "36px",
                borderRadius: "50%",
                transition: "background 0.2s, border-color 0.2s",
                flexShrink: 0,
              }}
              onMouseEnter={(e) => {
                const el = e.currentTarget as HTMLElement;
                el.style.background = "#f2ede4";
                el.style.borderColor = "#d8d0c8";
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget as HTMLElement;
                el.style.background = "none";
                el.style.borderColor = "#e5e0d8";
              }}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none"
                stroke="currentColor" strokeWidth="2" strokeLinecap="round"
                aria-hidden="true">
                <line x1="18" y1="6" x2="6" y2="18"/>
                <line x1="6" y1="6" x2="18" y2="18"/>
              </svg>
            </button>
          </div>
        </div>

        {/* ── BODY ── */}
        <div style={{
          flex: 1,
          overflowY: "auto",
          overflowX: "hidden",
        }}>
          {items.length === 0 ? (
            /* Empty state */
            <div style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              height: "100%",
              padding: "2rem",
              textAlign: "center",
              gap: "1rem",
            }}>
              <div style={{
                width: "64px",
                height: "64px",
                borderRadius: "50%",
                background: "#f2ede4",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none"
                  stroke="#c9a84c" strokeWidth="1.4" strokeLinecap="round"
                  aria-hidden="true">
                  <path d="M6 2 3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/>
                  <line x1="3" y1="6" x2="21" y2="6"/>
                  <path d="M16 10a4 4 0 01-8 0"/>
                </svg>
              </div>
              <h3 style={{
                fontFamily: "Cormorant Garamond, serif",
                fontSize: "1.35rem",
                fontWeight: 300,
              }}>
                Your cart is empty
              </h3>
              <p style={{
                fontFamily: "Inter, sans-serif",
                fontSize: "0.78rem",
                color: "#7a7269",
                lineHeight: 1.7,
                maxWidth: "240px",
              }}>
                Discover your signature scent and add it here.
              </p>
              <button
                onClick={closeCart}
                style={{
                  marginTop: "0.5rem",
                  display: "inline-block",
                  background: "#0c0b09",
                  color: "#faf8f5",
                  padding: "0.8rem 2rem",
                  fontFamily: "Inter, sans-serif",
                  fontSize: "0.65rem",
                  fontWeight: 500,
                  letterSpacing: "0.18em",
                  textTransform: "uppercase",
                  border: "none",
                  cursor: "pointer",
                  transition: "background 0.2s",
                }}
                onMouseEnter={(e) =>
                  ((e.currentTarget as HTMLElement).style.background = "#c9a84c")
                }
                onMouseLeave={(e) =>
                  ((e.currentTarget as HTMLElement).style.background = "#0c0b09")
                }
              >
                Browse Collection
              </button>
            </div>
          ) : (
            /* Cart items list */
            <ul style={{ listStyle: "none", padding: "0" }}>
              {items.map((item) => (
                <CartLineItem
                  key={item.product.id}
                  item={item}
                  onRemove={() => removeItem(item.product.id)}
                  onQtyChange={(qty) => updateQty(item.product.id, qty)}
                />
              ))}
            </ul>
          )}
        </div>

        {/* ── FOOTER — only shows when cart has items ── */}
        {items.length > 0 && (
          <div style={{
            borderTop: "1px solid #e5e0d8",
            padding: "1.25rem 1.5rem",
            flexShrink: 0,
            background: "#faf8f5",
          }}>
            {/* Free delivery progress */}
            <FreeDeliveryBar subtotal={subtotal} />

            {/* Subtotal */}
            <div style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              margin: "1rem 0",
            }}>
              <span style={{
                fontFamily: "Inter, sans-serif",
                fontSize: "0.78rem",
                color: "#7a7269",
              }}>
                Subtotal ({itemCount} item{itemCount !== 1 ? "s" : ""})
              </span>
              <span style={{
                fontFamily: "Cormorant Garamond, serif",
                fontSize: "1.4rem",
                fontWeight: 400,
              }}>
                ₹{subtotal.toLocaleString("en-IN")}
              </span>
            </div>

            {/* Taxes note */}
            <p style={{
              fontFamily: "Inter, sans-serif",
              fontSize: "0.68rem",
              color: "#7a7269",
              marginBottom: "1rem",
              textAlign: "center",
            }}>
              Taxes and shipping calculated at checkout
            </p>

            {/* Checkout button */}
            <Link
              href="/checkout"
              onClick={closeCart}
              style={{
                display: "block",
                background: "#0c0b09",
                color: "#faf8f5",
                padding: "1rem",
                fontFamily: "Inter, sans-serif",
                fontSize: "0.7rem",
                fontWeight: 500,
                letterSpacing: "0.18em",
                textTransform: "uppercase",
                textDecoration: "none",
                textAlign: "center",
                transition: "background 0.2s",
                marginBottom: "0.6rem",
              }}
              onMouseEnter={(e) =>
                ((e.currentTarget as HTMLElement).style.background = "#c9a84c")
              }
              onMouseLeave={(e) =>
                ((e.currentTarget as HTMLElement).style.background = "#0c0b09")
              }
            >
              Proceed to Checkout
            </Link>

            {/* Continue shopping */}
            <button
              onClick={closeCart}
              style={{
                display: "block",
                width: "100%",
                padding: "0.75rem",
                fontFamily: "Inter, sans-serif",
                fontSize: "0.68rem",
                color: "#7a7269",
                background: "none",
                border: "none",
                cursor: "pointer",
                textAlign: "center",
                letterSpacing: "0.05em",
              }}
            >
              Continue Shopping
            </button>
          </div>
        )}
      </div>
    </>
  );
}

// ── Cart Line Item ─────────────────────────────────────────
function CartLineItem({
  item,
  onRemove,
  onQtyChange,
}: {
  item: { product: { id: string; name: string; slug: string; size: string; price: number; images: string[] }; qty: number };
  onRemove: () => void;
  onQtyChange: (qty: number) => void;
}) {
  return (
    <li style={{
      display: "flex",
      gap: "1rem",
      padding: "1.1rem 1.5rem",
      borderBottom: "1px solid #e5e0d8",
      alignItems: "flex-start",
    }}>
      {/* Product image */}
      <Link
        href={`/catalog/${item.product.slug}`}
        style={{ flexShrink: 0, display: "block" }}
        tabIndex={-1}
        aria-hidden="true"
      >
        <div style={{
          width: "72px",
          height: "88px",
          position: "relative",
          background: "#f2ede4",
          overflow: "hidden",
          flexShrink: 0,
        }}>
          <Image
            src={item.product.images[0]}
            alt={item.product.name}
            fill
            style={{ objectFit: "cover" }}
            sizes="72px"
          />
        </div>
      </Link>

      {/* Info */}
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start",
          gap: "0.5rem",
          marginBottom: "0.25rem",
        }}>
          <Link
            href={`/catalog/${item.product.slug}`}
            style={{ textDecoration: "none", color: "inherit", minWidth: 0 }}
          >
            <p style={{
              fontFamily: "Cormorant Garamond, serif",
              fontSize: "1.05rem",
              fontWeight: 400,
              color: "#0c0b09",
              whiteSpace: "nowrap",
              overflow: "hidden",
              textOverflow: "ellipsis",
            }}>
              {item.product.name}
            </p>
          </Link>

          {/* Remove */}
          <button
            onClick={onRemove}
            aria-label={`Remove ${item.product.name} from cart`}
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              color: "#7a7269",
              display: "flex",
              padding: "4px",
              flexShrink: 0,
              minHeight: "44px",
              alignItems: "center",
              transition: "color 0.2s",
            }}
            onMouseEnter={(e) =>
              ((e.currentTarget as HTMLElement).style.color = "#dc2626")
            }
            onMouseLeave={(e) =>
              ((e.currentTarget as HTMLElement).style.color = "#7a7269")
            }
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none"
              stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"
              aria-hidden="true">
              <polyline points="3 6 5 6 21 6"/>
              <path d="M19 6l-1 14a2 2 0 01-2 2H8a2 2 0 01-2-2L5 6"/>
              <path d="M10 11v6M14 11v6"/>
              <path d="M9 6V4a1 1 0 011-1h4a1 1 0 011 1v2"/>
            </svg>
          </button>
        </div>

        <p style={{
          fontFamily: "Inter, sans-serif",
          fontSize: "0.68rem",
          color: "#7a7269",
          marginBottom: "0.75rem",
          letterSpacing: "0.03em",
        }}>
          {item.product.size}
        </p>

        {/* Qty + price row */}
        <div style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}>
          {/* Qty stepper */}
          <div style={{ display: "flex", alignItems: "center" }}>
            <button
              onClick={() => onQtyChange(item.qty - 1)}
              aria-label="Decrease quantity"
              disabled={item.qty <= 1}
              style={{
                width: "30px", height: "30px",
                border: "1px solid #e5e0d8",
                background: item.qty <= 1 ? "#f9f7f4" : "#fff",
                cursor: item.qty <= 1 ? "not-allowed" : "pointer",
                color: item.qty <= 1 ? "#c0b8b0" : "#0c0b09",
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: "0.9rem",
                transition: "background 0.15s",
              }}
            >
              −
            </button>
            <span style={{
              width: "36px", height: "30px",
              border: "1px solid #e5e0d8",
              borderLeft: "none", borderRight: "none",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontFamily: "Inter, sans-serif",
              fontSize: "0.8rem", fontWeight: 500,
            }}>
              {item.qty}
            </span>
            <button
              onClick={() => onQtyChange(item.qty + 1)}
              aria-label="Increase quantity"
              disabled={item.qty >= 10}
              style={{
                width: "30px", height: "30px",
                border: "1px solid #e5e0d8",
                background: item.qty >= 10 ? "#f9f7f4" : "#fff",
                cursor: item.qty >= 10 ? "not-allowed" : "pointer",
                color: item.qty >= 10 ? "#c0b8b0" : "#0c0b09",
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: "0.9rem",
                transition: "background 0.15s",
              }}
            >
              +
            </button>
          </div>

          {/* Line total */}
          <p style={{
            fontFamily: "Inter, sans-serif",
            fontSize: "0.88rem",
            fontWeight: 500,
            color: "#0c0b09",
          }}>
            ₹{(item.product.price * item.qty).toLocaleString("en-IN")}
          </p>
        </div>
      </div>
    </li>
  );
}

// ── Free delivery progress bar ─────────────────────────────
function FreeDeliveryBar({ subtotal }: { subtotal: number }) {
  const threshold = 499;
  const remaining = Math.max(0, threshold - subtotal);
  const progress  = Math.min(100, (subtotal / threshold) * 100);
  const achieved  = subtotal >= threshold;

  return (
    <div style={{ marginBottom: "0.25rem" }}>
      <p style={{
        fontFamily: "Inter, sans-serif",
        fontSize: "0.72rem",
        color: achieved ? "#16a34a" : "#7a7269",
        marginBottom: "0.5rem",
        textAlign: "center",
      }}>
        {achieved
          ? "🎉 You've unlocked free delivery!"
          : `Add ₹${remaining.toLocaleString("en-IN")} more for free delivery`}
      </p>
      <div style={{
        height: "3px",
        background: "#e5e0d8",
        borderRadius: "100px",
        overflow: "hidden",
      }}>
        <div style={{
          height: "100%",
          width: `${progress}%`,
          background: achieved ? "#16a34a" : "#c9a84c",
          borderRadius: "100px",
          transition: "width 0.4s ease, background 0.3s ease",
        }} />
      </div>
    </div>
  );
}