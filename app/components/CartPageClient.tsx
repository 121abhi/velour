// app/components/CartPageClient.tsx
"use client";

import Image from "next/image";
import Link from "next/link";
import { useCart } from "../context/CartContext";
import type { CartItem } from "../context/CartContext";

// ── Free delivery threshold ────────────────────────────────
const FREE_DELIVERY_THRESHOLD = 499;
const ESTIMATED_DELIVERY_DAYS = "3–7 business days";

// ── Coupon codes — in production these live server-side ────
// Never put real discount logic purely client-side.
// This is a UI-only placeholder; actual validation should
// happen in the checkout API route.
const VALID_COUPONS: Record<string, { type: "flat" | "percent"; value: number; label: string }> = {
  VELOUR10:  { type: "percent", value: 10,  label: "10% off" },
  FIRST50:   { type: "flat",    value: 50,  label: "₹50 off" },
  SAVAGE20:  { type: "percent", value: 20,  label: "20% off" },
};

function applyDiscount(subtotal: number, code: string): number {
  const coupon = VALID_COUPONS[code.toUpperCase()];
  if (!coupon) return 0;
  if (coupon.type === "percent") return Math.round(subtotal * coupon.value / 100);
  return Math.min(coupon.value, subtotal); // flat discount can't exceed subtotal
}

// ── Section label ──────────────────────────────────────────
function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <p style={{
      fontFamily: "Inter, sans-serif",
      fontSize: "0.6rem",
      fontWeight: 500,
      letterSpacing: "0.25em",
      textTransform: "uppercase",
      color: "#7a7269",
      marginBottom: "1rem",
    }}>
      {children}
    </p>
  );
}

// ── Divider ────────────────────────────────────────────────
function Divider() {
  return <div style={{ height: "1px", background: "#e5e0d8", margin: "1.1rem 0" }} />;
}

// ── Qty stepper ────────────────────────────────────────────
function QtyStepper({
  qty,
  onDecrement,
  onIncrement,
}: {
  qty: number;
  onDecrement: () => void;
  onIncrement: () => void;
}) {
  const btnBase: React.CSSProperties = {
    width: "32px", height: "32px",
    border: "1px solid #e5e0d8",
    background: "#fff",
    cursor: "pointer",
    fontFamily: "Inter, sans-serif",
    fontSize: "1rem",
    display: "flex", alignItems: "center", justifyContent: "center",
    transition: "background 0.15s, color 0.15s",
    flexShrink: 0,
  };

  return (
    <div style={{ display: "flex", alignItems: "center" }}>
      <button
        onClick={onDecrement}
        disabled={qty <= 1}
        aria-label="Decrease quantity"
        style={{
          ...btnBase,
          color: qty <= 1 ? "#c0b8b0" : "#0c0b09",
          cursor: qty <= 1 ? "not-allowed" : "pointer",
          background: qty <= 1 ? "#f9f7f4" : "#fff",
        }}
      >
        −
      </button>
      <span style={{
        width: "40px", height: "32px",
        border: "1px solid #e5e0d8",
        borderLeft: "none", borderRight: "none",
        display: "flex", alignItems: "center", justifyContent: "center",
        fontFamily: "Inter, sans-serif",
        fontSize: "0.82rem", fontWeight: 500,
      }}>
        {qty}
      </span>
      <button
        onClick={onIncrement}
        disabled={qty >= 10}
        aria-label="Increase quantity"
        style={{
          ...btnBase,
          color: qty >= 10 ? "#c0b8b0" : "#0c0b09",
          cursor: qty >= 10 ? "not-allowed" : "pointer",
          background: qty >= 10 ? "#f9f7f4" : "#fff",
        }}
      >
        +
      </button>
    </div>
  );
}

// ── Cart line item ─────────────────────────────────────────
function CartLine({
  item,
  onRemove,
  onQtyChange,
}: {
  item: CartItem;
  onRemove: () => void;
  onQtyChange: (qty: number) => void;
}) {
  const lineTotal = item.product.price * item.qty;

  return (
    <div style={{
      display: "grid",
      gridTemplateColumns: "88px 1fr",
      gap: "1rem",
      padding: "1.25rem 0",
      borderBottom: "1px solid #e5e0d8",
      alignItems: "start",
    }}>
      {/* Image */}
      <Link
        href={`/catalog/${item.product.slug}`}
        style={{ display: "block", textDecoration: "none", flexShrink: 0 }}
        tabIndex={-1}
        aria-hidden="true"
      >
        <div style={{
          width: "88px", height: "108px",
          position: "relative",
          background: "#f2ede4",
          overflow: "hidden",
        }}>
          <Image
            src={item.product.images[0]}
            alt={item.product.name}
            fill
            style={{ objectFit: "cover" }}
            sizes="88px"
          />
        </div>
      </Link>

      {/* Info */}
      <div style={{ minWidth: 0 }}>
        {/* Name + remove */}
        <div style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start",
          gap: "0.5rem",
          marginBottom: "0.2rem",
        }}>
          <Link
            href={`/catalog/${item.product.slug}`}
            style={{ textDecoration: "none", color: "inherit", minWidth: 0 }}
          >
            <h3 style={{
              fontFamily: "Cormorant Garamond, serif",
              fontSize: "1.15rem", fontWeight: 400,
              color: "#0c0b09", lineHeight: 1.2,
            }}>
              {item.product.name}
            </h3>
          </Link>

          <button
            onClick={onRemove}
            aria-label={`Remove ${item.product.name}`}
            style={{
              background: "none", border: "none",
              cursor: "pointer", color: "#7a7269",
              display: "flex", padding: "4px",
              minHeight: "44px", alignItems: "center",
              transition: "color 0.2s", flexShrink: 0,
            }}
            onMouseEnter={(e) =>
              ((e.currentTarget as HTMLElement).style.color = "#dc2626")
            }
            onMouseLeave={(e) =>
              ((e.currentTarget as HTMLElement).style.color = "#7a7269")
            }
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none"
              stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"
              aria-hidden="true">
              <polyline points="3 6 5 6 21 6"/>
              <path d="M19 6l-1 14a2 2 0 01-2 2H8a2 2 0 01-2-2L5 6"/>
              <path d="M10 11v6M14 11v6"/>
              <path d="M9 6V4a1 1 0 011-1h4a1 1 0 011 1v2"/>
            </svg>
          </button>
        </div>

        {/* Size */}
        <p style={{
          fontFamily: "Inter, sans-serif",
          fontSize: "0.68rem", color: "#7a7269",
          marginBottom: "0.85rem", letterSpacing: "0.03em",
        }}>
          {item.product.size}
        </p>

        {/* Unit price */}
        <p style={{
          fontFamily: "Inter, sans-serif",
          fontSize: "0.72rem", color: "#7a7269",
          marginBottom: "0.85rem",
        }}>
          ₹{item.product.price.toLocaleString("en-IN")} each
          {item.product.originalPrice && (
            <span style={{
              marginLeft: "0.5rem",
              textDecoration: "line-through",
              color: "#b0a89e",
              fontSize: "0.68rem",
            }}>
              ₹{item.product.originalPrice.toLocaleString("en-IN")}
            </span>
          )}
        </p>

        {/* Qty + line total */}
        <div style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: "0.5rem",
        }}>
          <QtyStepper
            qty={item.qty}
            onDecrement={() => onQtyChange(item.qty - 1)}
            onIncrement={() => onQtyChange(item.qty + 1)}
          />
          <p style={{
            fontFamily: "Inter, sans-serif",
            fontSize: "0.95rem", fontWeight: 500,
            color: "#0c0b09",
          }}>
            ₹{lineTotal.toLocaleString("en-IN")}
          </p>
        </div>
      </div>
    </div>
  );
}

// ── Free delivery bar ──────────────────────────────────────
function FreeDeliveryBar({ subtotal }: { subtotal: number }) {
  const remaining = Math.max(0, FREE_DELIVERY_THRESHOLD - subtotal);
  const progress  = Math.min(100, (subtotal / FREE_DELIVERY_THRESHOLD) * 100);
  const achieved  = subtotal >= FREE_DELIVERY_THRESHOLD;

  return (
    <div style={{
      background: achieved ? "#f0fdf4" : "#f2ede4",
      border: `1px solid ${achieved ? "#bbf7d0" : "#e5e0d8"}`,
      padding: "0.85rem 1rem",
      borderRadius: "3px",
      marginBottom: "1.5rem",
      transition: "background 0.3s, border-color 0.3s",
    }}>
      <p style={{
        fontFamily: "Inter, sans-serif",
        fontSize: "0.75rem",
        color: achieved ? "#15803d" : "#7a7269",
        marginBottom: "0.5rem",
        fontWeight: achieved ? 500 : 400,
      }}>
        {achieved
          ? "🎉 You've unlocked free delivery!"
          : `Add ₹${remaining.toLocaleString("en-IN")} more for free delivery`}
      </p>
      <div style={{
        height: "4px", background: "#e5e0d8",
        borderRadius: "100px", overflow: "hidden",
      }}>
        <div style={{
          height: "100%",
          width: `${progress}%`,
          background: achieved ? "#16a34a" : "#c9a84c",
          borderRadius: "100px",
          transition: "width 0.4s ease, background 0.3s",
        }} />
      </div>
    </div>
  );
}

// ── Coupon input ───────────────────────────────────────────
function CouponField({
  onApply,
}: {
  onApply: (code: string, discount: number, label: string) => void;
}) {
  const [code, setCode]       = useState("");
  const [error, setError]     = useState("");
  const [applied, setApplied] = useState(false);

  function handleApply() {
    const trimmed = code.trim().toUpperCase().slice(0, 20);
    if (!trimmed) { setError("Please enter a coupon code."); return; }
    const coupon = VALID_COUPONS[trimmed];
    if (!coupon) { setError("Invalid coupon code. Please try again."); return; }
    setError("");
    setApplied(true);
    onApply(trimmed, 0, coupon.label); // discount amount computed in parent
  }

  function handleRemove() {
    setApplied(false);
    setCode("");
    setError("");
    onApply("", 0, "");
  }

  return (
    <div>
      {applied ? (
        <div style={{
          display: "flex", alignItems: "center",
          justifyContent: "space-between",
          background: "#f0fdf4",
          border: "1px solid #bbf7d0",
          padding: "0.65rem 0.85rem",
          borderRadius: "3px",
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none"
              stroke="#16a34a" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
              <polyline points="20 6 9 17 4 12"/>
            </svg>
            <span style={{
              fontFamily: "Inter, sans-serif",
              fontSize: "0.75rem", color: "#15803d", fontWeight: 500,
            }}>
              {code.toUpperCase()} applied
            </span>
          </div>
          <button
            onClick={handleRemove}
            style={{
              fontFamily: "Inter, sans-serif",
              fontSize: "0.68rem", color: "#7a7269",
              background: "none", border: "none",
              cursor: "pointer", textDecoration: "underline",
              textUnderlineOffset: "2px",
            }}
          >
            Remove
          </button>
        </div>
      ) : (
        <div>
          <div style={{ display: "flex", gap: "0" }}>
            <input
              type="text"
              value={code}
              onChange={(e) => {
                setCode(e.target.value.slice(0, 20)); // cap input length
                if (error) setError("");
              }}
              onKeyDown={(e) => { if (e.key === "Enter") handleApply(); }}
              placeholder="Enter coupon code"
              maxLength={20}
              aria-label="Coupon code"
              aria-describedby={error ? "coupon-error" : undefined}
              style={{
                flex: 1,
                padding: "0.7rem 0.85rem",
                fontFamily: "Inter, sans-serif",
                fontSize: "0.8rem",
                background: "#fff",
                border: `1px solid ${error ? "#dc2626" : "#e5e0d8"}`,
                borderRight: "none",
                color: "#0c0b09",
                outline: "none",
                letterSpacing: "0.05em",
                textTransform: "uppercase",
                borderRadius: "2px 0 0 2px",
                minHeight: "44px",
              }}
            />
            <button
              onClick={handleApply}
              style={{
                padding: "0.7rem 1.1rem",
                fontFamily: "Inter, sans-serif",
                fontSize: "0.65rem", fontWeight: 500,
                letterSpacing: "0.14em", textTransform: "uppercase",
                background: "#0c0b09", color: "#faf8f5",
                border: "none", cursor: "pointer",
                borderRadius: "0 2px 2px 0",
                transition: "background 0.2s",
                minHeight: "44px", flexShrink: 0,
              }}
              onMouseEnter={(e) =>
                ((e.currentTarget as HTMLElement).style.background = "#c9a84c")
              }
              onMouseLeave={(e) =>
                ((e.currentTarget as HTMLElement).style.background = "#0c0b09")
              }
            >
              Apply
            </button>
          </div>
          {error && (
            <p id="coupon-error" role="alert" style={{
              fontFamily: "Inter, sans-serif",
              fontSize: "0.7rem", color: "#dc2626",
              marginTop: "0.35rem",
              display: "flex", alignItems: "center", gap: "0.3rem",
            }}>
              <svg width="11" height="11" viewBox="0 0 24 24" fill="none"
                stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"
                aria-hidden="true">
                <circle cx="12" cy="12" r="10"/>
                <line x1="12" y1="8" x2="12" y2="12"/>
                <line x1="12" y1="16" x2="12.01" y2="16"/>
              </svg>
              {error}
            </p>
          )}
          <p style={{
            fontFamily: "Inter, sans-serif",
            fontSize: "0.66rem", color: "#7a7269",
            marginTop: "0.4rem",
          }}>
            Try: VELOUR10 · FIRST50 · SAVAGE20
          </p>
        </div>
      )}
    </div>
  );
}

// ── Order summary row ──────────────────────────────────────
function SummaryRow({
  label,
  value,
  highlight,
  large,
  green,
  strike,
}: {
  label: string;
  value: string;
  highlight?: boolean;
  large?: boolean;
  green?: boolean;
  strike?: boolean;
}) {
  return (
    <div style={{
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
    }}>
      <span style={{
        fontFamily: "Inter, sans-serif",
        fontSize: large ? "0.85rem" : "0.78rem",
        fontWeight: large ? 500 : 400,
        color: large ? "#0c0b09" : "#7a7269",
      }}>
        {label}
      </span>
      <span style={{
        fontFamily: large ? "Cormorant Garamond, serif" : "Inter, sans-serif",
        fontSize: large ? "1.4rem" : "0.82rem",
        fontWeight: large ? 400 : highlight ? 500 : 400,
        color: green ? "#16a34a" : "#0c0b09",
        textDecoration: strike ? "line-through" : "none",
        letterSpacing: large ? "0" : "0",
      }}>
        {value}
      </span>
    </div>
  );
}

// ── Main client component ──────────────────────────────────
import { useState } from "react";

export default function CartPageClient() {
  const { items, itemCount, subtotal, removeItem, updateQty, clearCart } = useCart();

  const [couponCode,    setCouponCode]    = useState("");
  const [couponLabel,   setCouponLabel]   = useState("");
  const [discountAmt,   setDiscountAmt]   = useState(0);

  function handleCouponApply(code: string, _: number, label: string) {
    setCouponCode(code);
    setCouponLabel(label);
    if (code) {
      setDiscountAmt(applyDiscount(subtotal, code));
    } else {
      setDiscountAmt(0);
    }
  }

  const delivery   = subtotal >= FREE_DELIVERY_THRESHOLD || subtotal === 0 ? 0 : 60;
  const orderTotal = Math.max(0, subtotal - discountAmt + delivery);

  // ── Empty cart ──
  if (items.length === 0) {
    return (
      <div style={{
        maxWidth: "560px", margin: "0 auto",
        padding: "5rem 1.25rem",
        textAlign: "center",
        display: "flex", flexDirection: "column",
        alignItems: "center", gap: "1.25rem",
      }}>
        <div style={{
          width: "72px", height: "72px", borderRadius: "50%",
          background: "#f2ede4",
          display: "flex", alignItems: "center", justifyContent: "center",
        }}>
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none"
            stroke="#c9a84c" strokeWidth="1.4" strokeLinecap="round"
            aria-hidden="true">
            <path d="M6 2 3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/>
            <line x1="3" y1="6" x2="21" y2="6"/>
            <path d="M16 10a4 4 0 01-8 0"/>
          </svg>
        </div>
        <h2 style={{
          fontFamily: "Cormorant Garamond, serif",
          fontSize: "1.75rem", fontWeight: 300,
        }}>
          Your cart is empty
        </h2>
        <p style={{
          fontFamily: "Inter, sans-serif",
          fontSize: "0.8rem", color: "#7a7269",
          lineHeight: 1.75, maxWidth: "300px",
        }}>
          Discover your signature scent and add it to your cart.
        </p>
        <Link href="/catalog" style={{
          display: "inline-block",
          marginTop: "0.5rem",
          background: "#0c0b09", color: "#faf8f5",
          padding: "0.85rem 2.5rem",
          fontFamily: "Inter, sans-serif",
          fontSize: "0.68rem", fontWeight: 500,
          letterSpacing: "0.18em", textTransform: "uppercase",
          textDecoration: "none",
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
        </Link>
      </div>
    );
  }

  return (
    <div style={{
      maxWidth: "1100px", margin: "0 auto",
      padding: "2rem 1.25rem 5rem",
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 340px), 1fr))",
      gap: "2rem",
      alignItems: "start",
    }}>

      {/* ── LEFT: Cart items ── */}
      <div>

        {/* Items header */}
        <div style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "0.25rem",
        }}>
          <SectionLabel>
            {itemCount} Item{itemCount !== 1 ? "s" : ""}
          </SectionLabel>
          <button
            onClick={clearCart}
            style={{
              fontFamily: "Inter, sans-serif",
              fontSize: "0.65rem", color: "#7a7269",
              background: "none", border: "none",
              cursor: "pointer", textDecoration: "underline",
              textUnderlineOffset: "2px", letterSpacing: "0.03em",
              padding: "4px", minHeight: "44px",
              transition: "color 0.2s",
            }}
            onMouseEnter={(e) =>
              ((e.currentTarget as HTMLElement).style.color = "#dc2626")
            }
            onMouseLeave={(e) =>
              ((e.currentTarget as HTMLElement).style.color = "#7a7269")
            }
          >
            Clear cart
          </button>
        </div>

        {/* Line items */}
        <div>
          {items.map((item) => (
            <CartLine
              key={item.product.id}
              item={item}
              onRemove={() => removeItem(item.product.id)}
              onQtyChange={(qty) => updateQty(item.product.id, qty)}
            />
          ))}
        </div>

        {/* Continue shopping */}
        <div style={{ marginTop: "1.5rem" }}>
          <Link href="/catalog" style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "0.4rem",
            fontFamily: "Inter, sans-serif",
            fontSize: "0.7rem", color: "#7a7269",
            textDecoration: "none",
            letterSpacing: "0.05em",
            transition: "color 0.2s",
          }}
            onMouseEnter={(e) =>
              ((e.currentTarget as HTMLElement).style.color = "#0c0b09")
            }
            onMouseLeave={(e) =>
              ((e.currentTarget as HTMLElement).style.color = "#7a7269")
            }
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none"
              stroke="currentColor" strokeWidth="2" strokeLinecap="round"
              aria-hidden="true">
              <line x1="19" y1="12" x2="5" y2="12"/>
              <polyline points="12 19 5 12 12 5"/>
            </svg>
            Continue Shopping
          </Link>
        </div>
      </div>

      {/* ── RIGHT: Order summary ── */}
      <div style={{
        background: "#fff",
        border: "1px solid #e5e0d8",
        padding: "1.75rem",
        position: "sticky",
        top: "86px",
      }}>
        <SectionLabel>Order Summary</SectionLabel>

        {/* Free delivery bar */}
        <FreeDeliveryBar subtotal={subtotal} />

        {/* Price rows */}
        <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
          <SummaryRow
            label={`Subtotal (${itemCount} item${itemCount !== 1 ? "s" : ""})`}
            value={`₹${subtotal.toLocaleString("en-IN")}`}
          />

          {discountAmt > 0 && (
            <SummaryRow
              label={`Coupon (${couponLabel})`}
              value={`-₹${discountAmt.toLocaleString("en-IN")}`}
              green
            />
          )}

          <SummaryRow
            label="Delivery"
            value={delivery === 0 ? "Free" : `₹${delivery}`}
            green={delivery === 0}
          />
        </div>

        <Divider />

        <SummaryRow
          label="Total"
          value={`₹${orderTotal.toLocaleString("en-IN")}`}
          large
        />

        {discountAmt > 0 && (
          <p style={{
            fontFamily: "Inter, sans-serif",
            fontSize: "0.72rem",
            color: "#16a34a",
            marginTop: "0.4rem",
            textAlign: "right",
          }}>
            You save ₹{discountAmt.toLocaleString("en-IN")}
          </p>
        )}

        <Divider />

        {/* Coupon field */}
        <div style={{ marginBottom: "1.25rem" }}>
          <SectionLabel>Coupon Code</SectionLabel>
          <CouponField onApply={handleCouponApply} />
        </div>

        <Divider />

        {/* Checkout CTA */}
        <Link
          href="/checkout"
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "0.5rem",
            background: "#0c0b09",
            color: "#faf8f5",
            padding: "1rem",
            fontFamily: "Inter, sans-serif",
            fontSize: "0.7rem", fontWeight: 500,
            letterSpacing: "0.18em", textTransform: "uppercase",
            textDecoration: "none", textAlign: "center",
            marginBottom: "0.75rem",
            transition: "background 0.2s",
            minHeight: "52px",
          }}
          onMouseEnter={(e) =>
            ((e.currentTarget as HTMLElement).style.background = "#c9a84c")
          }
          onMouseLeave={(e) =>
            ((e.currentTarget as HTMLElement).style.background = "#0c0b09")
          }
        >
          Proceed to Checkout
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none"
            stroke="currentColor" strokeWidth="2" strokeLinecap="round"
            aria-hidden="true">
            <line x1="5" y1="12" x2="19" y2="12"/>
            <polyline points="12 5 19 12 12 19"/>
          </svg>
        </Link>

        {/* Trust signals */}
        <div style={{
          display: "flex",
          flexDirection: "column",
          gap: "0.45rem",
          paddingTop: "0.75rem",
          borderTop: "1px solid #e5e0d8",
        }}>
          {[
            { icon: "🔒", text: "Secure checkout via Razorpay" },
            { icon: "🚚", text: `Estimated delivery: ${ESTIMATED_DELIVERY_DAYS}` },
            { icon: "↩",  text: "Easy returns within 7 days" },
          ].map((t) => (
            <div key={t.text} style={{
              display: "flex", alignItems: "center", gap: "0.5rem",
            }}>
              <span style={{ fontSize: "0.8rem", flexShrink: 0 }}>{t.icon}</span>
              <p style={{
                fontFamily: "Inter, sans-serif",
                fontSize: "0.7rem", color: "#7a7269", lineHeight: 1.5,
              }}>
                {t.text}
              </p>
            </div>
          ))}
        </div>

        {/* Payment icons */}
        <div style={{
          marginTop: "1rem",
          paddingTop: "0.75rem",
          borderTop: "1px solid #e5e0d8",
        }}>
          <p style={{
            fontFamily: "Inter, sans-serif",
            fontSize: "0.6rem", color: "#b0a89e",
            letterSpacing: "0.1em", textTransform: "uppercase",
            marginBottom: "0.6rem", textAlign: "center",
          }}>
            We accept
          </p>
          <div style={{
            display: "flex", gap: "0.5rem",
            justifyContent: "center", flexWrap: "wrap",
          }}>
            {["UPI", "Visa", "Mastercard", "NetBanking", "COD"].map((method) => (
              <span key={method} style={{
                fontFamily: "Inter, sans-serif",
                fontSize: "0.6rem", fontWeight: 500,
                letterSpacing: "0.05em",
                padding: "0.25rem 0.6rem",
                border: "1px solid #e5e0d8",
                color: "#7a7269",
                borderRadius: "3px",
                background: "#faf8f5",
              }}>
                {method}
              </span>
            ))}
          </div>
        </div>
      </div>

    </div>
  );
}