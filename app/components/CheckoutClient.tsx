// app/components/CheckoutClient.tsx
"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { useCart } from "../context/CartContext";

interface AddressForm {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  addressLine1: string;
  addressLine2: string;
  city: string;
  state: string;
  pincode: string;
}

interface AddressErrors {
  firstName?: string;
  lastName?: string;
  email?: string;
  phone?: string;
  addressLine1?: string;
  city?: string;
  state?: string;
  pincode?: string;
}

type CheckoutStep = "address" | "review" | "success";

const INDIAN_STATES = [
  "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar",
  "Chhattisgarh", "Goa", "Gujarat", "Haryana", "Himachal Pradesh",
  "Jharkhand", "Karnataka", "Kerala", "Madhya Pradesh", "Maharashtra",
  "Manipur", "Meghalaya", "Mizoram", "Nagaland", "Odisha", "Punjab",
  "Rajasthan", "Sikkim", "Tamil Nadu", "Telangana", "Tripura",
  "Uttar Pradesh", "Uttarakhand", "West Bengal",
  "Andaman and Nicobar Islands", "Chandigarh",
  "Dadra and Nagar Haveli and Daman and Diu",
  "Delhi", "Jammu and Kashmir", "Ladakh",
  "Lakshadweep", "Puducherry",
];

function validateAddress(form: AddressForm): AddressErrors {
  const e: AddressErrors = {};
  if (!form.firstName.trim()) e.firstName = "First name is required.";
  else if (form.firstName.trim().length > 50) e.firstName = "Too long.";
  if (!form.lastName.trim()) e.lastName = "Last name is required.";
  else if (form.lastName.trim().length > 50) e.lastName = "Too long.";
  if (!form.email.trim()) e.email = "Email is required.";
  else if (!/^[^\s@]{1,64}@[^\s@]{1,255}\.[^\s@]{2,}$/.test(form.email))
    e.email = "Enter a valid email address.";
  if (!form.phone.trim()) e.phone = "Phone number is required.";
  else if (!/^[6-9]\d{9}$/.test(form.phone.replace(/\s/g, "")))
    e.phone = "Enter a valid 10-digit Indian mobile number.";
  if (!form.addressLine1.trim()) e.addressLine1 = "Address is required.";
  else if (form.addressLine1.trim().length > 200) e.addressLine1 = "Too long.";
  if (!form.city.trim()) e.city = "City is required.";
  else if (form.city.trim().length > 60) e.city = "Too long.";
  if (!form.state) e.state = "Please select a state.";
  if (!form.pincode.trim()) e.pincode = "Pincode is required.";
  else if (!/^\d{6}$/.test(form.pincode.trim()))
    e.pincode = "Enter a valid 6-digit pincode.";
  return e;
}

function StepBar({ step }: { step: CheckoutStep }) {
  const steps: { key: CheckoutStep; label: string }[] = [
    { key: "address", label: "Address" },
    { key: "review",  label: "Review" },
    { key: "success", label: "Confirmation" },
  ];
  const current = steps.findIndex((s) => s.key === step);

  return (
    <div style={{ display: "flex", alignItems: "center", marginBottom: "2rem" }}>
      {steps.map((s, i) => (
        <div key={s.key} style={{
          display: "flex", alignItems: "center",
          flex: i < steps.length - 1 ? 1 : "none",
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
            <div style={{
              width: "28px", height: "28px", borderRadius: "50%",
              background: i <= current ? "#0c0b09" : "#e5e0d8",
              color: i <= current ? "#faf8f5" : "#7a7269",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontFamily: "Inter, sans-serif",
              fontSize: "0.65rem", fontWeight: 600,
              transition: "background 0.3s", flexShrink: 0,
            }}>
              {i < current ? (
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none"
                  stroke="currentColor" strokeWidth="3" strokeLinecap="round"
                  aria-hidden="true">
                  <polyline points="20 6 9 17 4 12"/>
                </svg>
              ) : i + 1}
            </div>
            <span style={{
              fontFamily: "Inter, sans-serif", fontSize: "0.68rem",
              color: i <= current ? "#0c0b09" : "#7a7269",
              fontWeight: i === current ? 500 : 400,
              whiteSpace: "nowrap",
            }}>
              {s.label}
            </span>
          </div>
          {i < steps.length - 1 && (
            <div style={{
              flex: 1, height: "1px",
              background: i < current ? "#0c0b09" : "#e5e0d8",
              margin: "0 0.75rem", transition: "background 0.3s",
            }} />
          )}
        </div>
      ))}
    </div>
  );
}

function Field({
  label, id, error, required, children,
}: {
  label: string; id: string; error?: string;
  required?: boolean; children: React.ReactNode;
}) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "0.35rem" }}>
      <label htmlFor={id} style={{
        fontFamily: "Inter, sans-serif", fontSize: "0.65rem",
        fontWeight: 500, letterSpacing: "0.08em", textTransform: "uppercase",
        color: "#0c0b09",
      }}>
        {label}
        {required && (
          <span aria-hidden="true" style={{ color: "#c9a84c", marginLeft: "3px" }}>*</span>
        )}
      </label>
      {children}
      {error && (
        <p role="alert" style={{
          fontFamily: "Inter, sans-serif", fontSize: "0.68rem",
          color: "#dc2626", display: "flex", alignItems: "center", gap: "0.3rem",
        }}>
          <svg width="10" height="10" viewBox="0 0 24 24" fill="none"
            stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"
            aria-hidden="true">
            <circle cx="12" cy="12" r="10"/>
            <line x1="12" y1="8" x2="12" y2="12"/>
            <line x1="12" y1="16" x2="12.01" y2="16"/>
          </svg>
          {error}
        </p>
      )}
    </div>
  );
}

function inputStyle(hasError?: boolean): React.CSSProperties {
  return {
    fontFamily: "Inter, sans-serif", fontSize: "0.85rem",
    padding: "0.75rem 0.9rem", background: "#fff",
    border: `1px solid ${hasError ? "#dc2626" : "#e5e0d8"}`,
    color: "#0c0b09", width: "100%", outline: "none",
    borderRadius: "2px", minHeight: "44px",
    transition: "border-color 0.2s, box-shadow 0.2s",
  };
}

function OrderSummary() {
  const { items, subtotal, itemCount } = useCart();
  const delivery = subtotal >= 499 ? 0 : 60;
  const total    = subtotal + delivery;

  return (
    <div style={{ background: "#fff", border: "1px solid #e5e0d8", padding: "1.5rem" }}>
      <p style={{
        fontFamily: "Inter, sans-serif", fontSize: "0.6rem",
        fontWeight: 500, letterSpacing: "0.25em", textTransform: "uppercase",
        color: "#7a7269", marginBottom: "1.25rem",
      }}>
        Order Summary
      </p>

      <div style={{ marginBottom: "1.25rem" }}>
        {items.map((item) => (
          <div key={item.product.id} style={{
            display: "flex", gap: "0.85rem",
            alignItems: "center", marginBottom: "0.85rem",
          }}>
            <div style={{ position: "relative", flexShrink: 0 }}>
              <div style={{
                width: "52px", height: "64px", position: "relative",
                background: "#f2ede4", overflow: "hidden",
              }}>
                <Image
                  src={item.product.images[0]} alt={item.product.name}
                  fill style={{ objectFit: "cover" }} sizes="52px"
                />
              </div>
              <span style={{
                position: "absolute", top: "-6px", right: "-6px",
                background: "#0c0b09", color: "#faf8f5",
                width: "18px", height: "18px", borderRadius: "50%",
                display: "flex", alignItems: "center", justifyContent: "center",
                fontFamily: "Inter, sans-serif", fontSize: "0.55rem", fontWeight: 600,
              }}>
                {item.qty}
              </span>
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <p style={{
                fontFamily: "Cormorant Garamond, serif",
                fontSize: "0.95rem", fontWeight: 400, color: "#0c0b09",
                overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap",
              }}>
                {item.product.name}
              </p>
              <p style={{ fontFamily: "Inter, sans-serif", fontSize: "0.65rem", color: "#7a7269" }}>
                {item.product.size}
              </p>
            </div>
            <p style={{
              fontFamily: "Inter, sans-serif", fontSize: "0.82rem",
              fontWeight: 500, color: "#0c0b09", flexShrink: 0,
            }}>
              ₹{(item.product.price * item.qty).toLocaleString("en-IN")}
            </p>
          </div>
        ))}
      </div>

      <div style={{ height: "1px", background: "#e5e0d8", marginBottom: "1rem" }} />

      <div style={{ display: "flex", flexDirection: "column", gap: "0.6rem" }}>
        <div style={{ display: "flex", justifyContent: "space-between" }}>
          <span style={{ fontFamily: "Inter, sans-serif", fontSize: "0.78rem", color: "#7a7269" }}>
            Subtotal ({itemCount} item{itemCount !== 1 ? "s" : ""})
          </span>
          <span style={{ fontFamily: "Inter, sans-serif", fontSize: "0.82rem", color: "#0c0b09" }}>
            ₹{subtotal.toLocaleString("en-IN")}
          </span>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between" }}>
          <span style={{ fontFamily: "Inter, sans-serif", fontSize: "0.78rem", color: "#7a7269" }}>
            Delivery
          </span>
          <span style={{
            fontFamily: "Inter, sans-serif", fontSize: "0.82rem",
            color: delivery === 0 ? "#16a34a" : "#0c0b09",
          }}>
            {delivery === 0 ? "Free" : `₹${delivery}`}
          </span>
        </div>
      </div>

      <div style={{ height: "1px", background: "#e5e0d8", margin: "1rem 0" }} />

      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span style={{ fontFamily: "Inter, sans-serif", fontSize: "0.82rem", fontWeight: 500 }}>
          Total
        </span>
        <span style={{ fontFamily: "Cormorant Garamond, serif", fontSize: "1.5rem", fontWeight: 400 }}>
          ₹{total.toLocaleString("en-IN")}
        </span>
      </div>
    </div>
  );
}

function loadRazorpayScript(): Promise<boolean> {
  return new Promise((resolve) => {
    if (document.getElementById("razorpay-script")) { resolve(true); return; }
    const script = document.createElement("script");
    script.id    = "razorpay-script";
    script.src   = "https://checkout.razorpay.com/v1/checkout.js";
    script.onload  = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
}

// ── Main component ─────────────────────────────────────────
export default function CheckoutClient() {
  const { items, subtotal, itemCount, clearCart } = useCart();

  const [step, setStep]         = useState<CheckoutStep>("address");
  const [paying, setPaying]     = useState(false);
  const [payError, setPayError] = useState("");
  const [paymentId, setPaymentId] = useState("");

  // ✅ FIX: These are now correctly inside the component
  const [couponCode, setCouponCode]   = useState("");
  const [discountAmt, setDiscountAmt] = useState(0);
  const delivery = subtotal >= 499 ? 0 : 60;
  const total    = subtotal - discountAmt + delivery;

  const [form, setForm] = useState<AddressForm>({
    firstName: "", lastName: "", email: "", phone: "",
    addressLine1: "", addressLine2: "",
    city: "", state: "", pincode: "",
  });
  const [errors, setErrors]   = useState<AddressErrors>({});
  const [touched, setTouched] = useState<Partial<Record<keyof AddressForm, boolean>>>({});

  useEffect(() => {
    if (items.length === 0 && step !== "success") {
      window.location.href = "/cart";
    }
  }, [items, step]);

  function handleChange(field: keyof AddressForm, value: string) {
    const maxLen: Record<keyof AddressForm, number> = {
      firstName: 50, lastName: 50, email: 254, phone: 10,
      addressLine1: 200, addressLine2: 200, city: 60, state: 60, pincode: 6,
    };
    setForm((f) => ({ ...f, [field]: value.slice(0, maxLen[field]) }));
    if (errors[field as keyof AddressErrors]) {
      setErrors((e) => ({ ...e, [field]: undefined }));
    }
  }

  function handleBlur(field: keyof AddressForm) {
    setTouched((t) => ({ ...t, [field]: true }));
    const errs = validateAddress(form);
    setErrors((e) => ({ ...e, [field]: errs[field as keyof AddressErrors] }));
  }

  function handleAddressSubmit(e: React.FormEvent) {
    e.preventDefault();
    const allTouched = Object.fromEntries(
      Object.keys(form).map((k) => [k, true])
    ) as Record<keyof AddressForm, boolean>;
    setTouched(allTouched);
    const errs = validateAddress(form);
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      document.getElementById(Object.keys(errs)[0])?.focus();
      return;
    }
    setStep("review");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function handlePayment() {
    setPaying(true);
    setPayError("");

    try {
      const loaded = await loadRazorpayScript();
      if (!loaded) {
        setPayError("Failed to load payment gateway. Please check your connection.");
        setPaying(false);
        return;
      }

      const orderRes = await fetch("/api/create-order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          amount: total * 100,
          currency: "INR",
          notes: {
            cart_items: items.map((i) => `${i.product.name} x${i.qty}`).join(", ").slice(0, 256),
            customer_email: form.email,
          },
        }),
      });

      if (!orderRes.ok) {
        const err = await orderRes.json();
        throw new Error(err.error ?? "Order creation failed");
      }

      const { orderId: rzpOrderId, amount, currency } = await orderRes.json();

      const options = {
        key:         process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID!,
        amount,
        currency,
        name:        "Velour Perfume",
        description: `Order for ${itemCount} item${itemCount !== 1 ? "s" : ""}`,
        order_id:    rzpOrderId,
        prefill: {
          name:    `${form.firstName} ${form.lastName}`,
          email:   form.email,
          contact: form.phone,
        },
        notes: {
          address: `${form.addressLine1}, ${form.city}, ${form.state} ${form.pincode}`,
        },
        theme: { color: "#c9a84c" },

        handler: async (response: {
          razorpay_payment_id: string;
          razorpay_order_id: string;
          razorpay_signature: string;
        }) => {
          // ✅ FIX: orderData is now defined AND passed to verifyRes
          const orderData = {
            customerName:  `${form.firstName} ${form.lastName}`,
            customerEmail: form.email,
            customerPhone: form.phone,
            items: items.map((i) => ({
              name:  i.product.name,
              size:  i.product.size,
              qty:   i.qty,
              price: i.product.price,
            })),
            subtotal,
            delivery,
            discount:  discountAmt,
            total,
            couponCode: couponCode || undefined,
            address: {
              line1:   form.addressLine1,
              line2:   form.addressLine2 || undefined,
              city:    form.city,
              state:   form.state,
              pincode: form.pincode,
            },
          };

          // ✅ FIX: orderData is now included in the request body
          const verifyRes = await fetch("/api/verify-payment", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ ...response, orderData }),
          });

          if (!verifyRes.ok) {
            setPayError("Payment verification failed. Please contact support.");
            // console.log(process.env.RAZORPAY_KEY_SECRET);
            setPaying(false);
            return;
          }

          const { paymentId: pid } = await verifyRes.json();
          setPaymentId(pid);
          clearCart();
          setStep("success");
          window.scrollTo({ top: 0, behavior: "smooth" });
        },

        modal: {
          ondismiss: () => setPaying(false),
        },
      };

      const rzp = new (window as any).Razorpay(options);
      rzp.on("payment.failed", (response: any) => {
        setPayError(response.error?.description ?? "Payment failed. Please try again.");
        setPaying(false);
      });
      rzp.open();

    } catch (err: any) {
      setPayError(err.message ?? "Something went wrong. Please try again.");
      setPaying(false);
    }
  }

  // ── Success screen ─────────────────────────────────────────
  if (step === "success") {
    return (
      <div style={{
        maxWidth: "560px", margin: "0 auto",
        padding: "4rem 1.25rem", textAlign: "center",
        display: "flex", flexDirection: "column",
        alignItems: "center", gap: "1.25rem",
      }}>
        <div style={{
          width: "72px", height: "72px", borderRadius: "50%",
          background: "#f0fdf4",
          display: "flex", alignItems: "center", justifyContent: "center",
        }}>
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none"
            stroke="#16a34a" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            <polyline points="20 6 9 17 4 12"/>
          </svg>
        </div>

        <div>
          <h2 style={{
            fontFamily: "Cormorant Garamond, serif",
            fontSize: "2rem", fontWeight: 300, marginBottom: "0.5rem",
          }}>
            Order Confirmed!
          </h2>
          <p style={{
            fontFamily: "Inter, sans-serif",
            fontSize: "0.8rem", color: "#7a7269", lineHeight: 1.75,
          }}>
            Thank you, {form.firstName}! Your order has been placed successfully.
            A confirmation email has been sent to <strong>{form.email}</strong>.
          </p>
        </div>

        {paymentId && (
          <div style={{
            background: "#f2ede4", padding: "1rem 1.5rem",
            width: "100%", borderRadius: "3px",
          }}>
            <p style={{
              fontFamily: "Inter, sans-serif", fontSize: "0.65rem",
              letterSpacing: "0.15em", textTransform: "uppercase",
              color: "#7a7269", marginBottom: "0.35rem",
            }}>
              Payment ID
            </p>
            <p style={{
              fontFamily: "Inter, sans-serif", fontSize: "0.8rem",
              fontWeight: 500, color: "#0c0b09", letterSpacing: "0.05em",
              wordBreak: "break-all",
            }}>
              {paymentId}
            </p>
          </div>
        )}

        <div style={{
          background: "#fff", border: "1px solid #e5e0d8",
          padding: "1rem 1.5rem", width: "100%",
          display: "flex", flexDirection: "column", gap: "0.5rem",
        }}>
          {[
            { icon: "📧", text: `Confirmation email sent to ${form.email}` },
            { icon: "📦", text: "Your order is being prepared" },
            { icon: "🚚", text: "Delivery in 3–7 business days" },
            { icon: "📱", text: `Tracking will be sent to +91 ${form.phone}` },
          ].map((row) => (
            <div key={row.text} style={{ display: "flex", alignItems: "flex-start", gap: "0.75rem" }}>
              <span style={{ fontSize: "1rem", flexShrink: 0 }}>{row.icon}</span>
              <p style={{
                fontFamily: "Inter, sans-serif",
                fontSize: "0.75rem", color: "#7a7269", lineHeight: 1.5,
              }}>
                {row.text}
              </p>
            </div>
          ))}
        </div>

        <Link href="/catalog" style={{
          marginTop: "0.5rem",
          display: "inline-block",
          background: "#0c0b09", color: "#faf8f5",
          padding: "0.85rem 2.5rem",
          fontFamily: "Inter, sans-serif", fontSize: "0.68rem",
          fontWeight: 500, letterSpacing: "0.18em", textTransform: "uppercase",
          textDecoration: "none", transition: "background 0.2s",
        }}
          onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.background = "#c9a84c")}
          onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.background = "#0c0b09")}
        >
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: "1100px", margin: "0 auto", padding: "2rem 1.25rem 5rem" }}>
      <StepBar step={step} />

      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 340px), 1fr))",
        gap: "2rem", alignItems: "start",
      }}>

        {/* ── LEFT ── */}
        <div>
          {step === "address" && (
            <form onSubmit={handleAddressSubmit} noValidate aria-label="Delivery address"
              style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
              <div style={{ background: "#fff", border: "1px solid #e5e0d8", padding: "1.5rem" }}>
                <p style={{
                  fontFamily: "Inter, sans-serif", fontSize: "0.6rem",
                  fontWeight: 500, letterSpacing: "0.25em", textTransform: "uppercase",
                  color: "#7a7269", marginBottom: "1.25rem",
                }}>
                  Delivery Details
                </p>

                <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                  {/* Name row */}
                  <div style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 180px), 1fr))",
                    gap: "1rem",
                  }}>
                    <Field label="First Name" id="firstName"
                      error={touched.firstName ? errors.firstName : undefined} required>
                      <input
                        id="firstName" type="text" value={form.firstName}
                        onChange={(e) => handleChange("firstName", e.target.value)}
                        onBlur={() => handleBlur("firstName")}
                        placeholder="Rahul" autoComplete="given-name"
                        maxLength={50} aria-required="true"
                        style={inputStyle(!!(touched.firstName && errors.firstName))}
                        onFocus={(e) => {
                          (e.target as HTMLElement).style.borderColor = "#0c0b09";
                          (e.target as HTMLElement).style.boxShadow = "0 0 0 1px #0c0b09";
                        }}
                        onBlurCapture={(e) => {
                          if (!errors.firstName) {
                            (e.target as HTMLElement).style.borderColor = "#e5e0d8";
                            (e.target as HTMLElement).style.boxShadow = "none";
                          }
                        }}
                      />
                    </Field>
                    <Field label="Last Name" id="lastName"
                      error={touched.lastName ? errors.lastName : undefined} required>
                      <input
                        id="lastName" type="text" value={form.lastName}
                        onChange={(e) => handleChange("lastName", e.target.value)}
                        onBlur={() => handleBlur("lastName")}
                        placeholder="Sharma" autoComplete="family-name"
                        maxLength={50} aria-required="true"
                        style={inputStyle(!!(touched.lastName && errors.lastName))}
                        onFocus={(e) => {
                          (e.target as HTMLElement).style.borderColor = "#0c0b09";
                          (e.target as HTMLElement).style.boxShadow = "0 0 0 1px #0c0b09";
                        }}
                        onBlurCapture={(e) => {
                          if (!errors.lastName) {
                            (e.target as HTMLElement).style.borderColor = "#e5e0d8";
                            (e.target as HTMLElement).style.boxShadow = "none";
                          }
                        }}
                      />
                    </Field>
                  </div>

                  {/* Email + Phone */}
                  <div style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 180px), 1fr))",
                    gap: "1rem",
                  }}>
                    <Field label="Email" id="email"
                      error={touched.email ? errors.email : undefined} required>
                      <input
                        id="email" type="email" value={form.email}
                        onChange={(e) => handleChange("email", e.target.value)}
                        onBlur={() => handleBlur("email")}
                        placeholder="rahul@email.com"
                        autoComplete="email" maxLength={254} aria-required="true"
                        style={inputStyle(!!(touched.email && errors.email))}
                        onFocus={(e) => {
                          (e.target as HTMLElement).style.borderColor = "#0c0b09";
                          (e.target as HTMLElement).style.boxShadow = "0 0 0 1px #0c0b09";
                        }}
                        onBlurCapture={(e) => {
                          if (!errors.email) {
                            (e.target as HTMLElement).style.borderColor = "#e5e0d8";
                            (e.target as HTMLElement).style.boxShadow = "none";
                          }
                        }}
                      />
                    </Field>
                    <Field label="Phone" id="phone"
                      error={touched.phone ? errors.phone : undefined} required>
                      <div style={{ position: "relative" }}>
                        <span style={{
                          position: "absolute", left: "0.9rem", top: "50%",
                          transform: "translateY(-50%)",
                          fontFamily: "Inter, sans-serif", fontSize: "0.82rem",
                          color: "#7a7269", pointerEvents: "none",
                        }}>+91</span>
                        <input
                          id="phone" type="tel" value={form.phone}
                          onChange={(e) =>
                            handleChange("phone", e.target.value.replace(/\D/g, ""))
                          }
                          onBlur={() => handleBlur("phone")}
                          placeholder="9876543210"
                          autoComplete="tel" maxLength={10}
                          inputMode="numeric" aria-required="true"
                          style={{ ...inputStyle(!!(touched.phone && errors.phone)), paddingLeft: "2.75rem" }}
                          onFocus={(e) => {
                            (e.target as HTMLElement).style.borderColor = "#0c0b09";
                            (e.target as HTMLElement).style.boxShadow = "0 0 0 1px #0c0b09";
                          }}
                          onBlurCapture={(e) => {
                            if (!errors.phone) {
                              (e.target as HTMLElement).style.borderColor = "#e5e0d8";
                              (e.target as HTMLElement).style.boxShadow = "none";
                            }
                          }}
                        />
                      </div>
                    </Field>
                  </div>

                  {/* Address line 1 */}
                  <Field label="Address Line 1" id="addressLine1"
                    error={touched.addressLine1 ? errors.addressLine1 : undefined} required>
                    <input
                      id="addressLine1" type="text" value={form.addressLine1}
                      onChange={(e) => handleChange("addressLine1", e.target.value)}
                      onBlur={() => handleBlur("addressLine1")}
                      placeholder="House/Flat no., Street, Area"
                      autoComplete="address-line1" maxLength={200} aria-required="true"
                      style={inputStyle(!!(touched.addressLine1 && errors.addressLine1))}
                      onFocus={(e) => {
                        (e.target as HTMLElement).style.borderColor = "#0c0b09";
                        (e.target as HTMLElement).style.boxShadow = "0 0 0 1px #0c0b09";
                      }}
                      onBlurCapture={(e) => {
                        if (!errors.addressLine1) {
                          (e.target as HTMLElement).style.borderColor = "#e5e0d8";
                          (e.target as HTMLElement).style.boxShadow = "none";
                        }
                      }}
                    />
                  </Field>

                  {/* Address line 2 */}
                  <Field label="Address Line 2 (optional)" id="addressLine2">
                    <input
                      id="addressLine2" type="text" value={form.addressLine2}
                      onChange={(e) => handleChange("addressLine2", e.target.value)}
                      placeholder="Landmark, Apartment"
                      autoComplete="address-line2" maxLength={200}
                      style={inputStyle()}
                      onFocus={(e) => {
                        (e.target as HTMLElement).style.borderColor = "#0c0b09";
                        (e.target as HTMLElement).style.boxShadow = "0 0 0 1px #0c0b09";
                      }}
                      onBlurCapture={(e) => {
                        (e.target as HTMLElement).style.borderColor = "#e5e0d8";
                        (e.target as HTMLElement).style.boxShadow = "none";
                      }}
                    />
                  </Field>

                  {/* City + Pincode */}
                  <div style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 150px), 1fr))",
                    gap: "1rem",
                  }}>
                    <Field label="City" id="city"
                      error={touched.city ? errors.city : undefined} required>
                      <input
                        id="city" type="text" value={form.city}
                        onChange={(e) => handleChange("city", e.target.value)}
                        onBlur={() => handleBlur("city")}
                        placeholder="Mumbai" autoComplete="address-level2"
                        maxLength={60} aria-required="true"
                        style={inputStyle(!!(touched.city && errors.city))}
                        onFocus={(e) => {
                          (e.target as HTMLElement).style.borderColor = "#0c0b09";
                          (e.target as HTMLElement).style.boxShadow = "0 0 0 1px #0c0b09";
                        }}
                        onBlurCapture={(e) => {
                          if (!errors.city) {
                            (e.target as HTMLElement).style.borderColor = "#e5e0d8";
                            (e.target as HTMLElement).style.boxShadow = "none";
                          }
                        }}
                      />
                    </Field>
                    <Field label="Pincode" id="pincode"
                      error={touched.pincode ? errors.pincode : undefined} required>
                      <input
                        id="pincode" type="text" value={form.pincode}
                        onChange={(e) =>
                          handleChange("pincode", e.target.value.replace(/\D/g, ""))
                        }
                        onBlur={() => handleBlur("pincode")}
                        placeholder="400001" autoComplete="postal-code"
                        maxLength={6} inputMode="numeric" aria-required="true"
                        style={inputStyle(!!(touched.pincode && errors.pincode))}
                        onFocus={(e) => {
                          (e.target as HTMLElement).style.borderColor = "#0c0b09";
                          (e.target as HTMLElement).style.boxShadow = "0 0 0 1px #0c0b09";
                        }}
                        onBlurCapture={(e) => {
                          if (!errors.pincode) {
                            (e.target as HTMLElement).style.borderColor = "#e5e0d8";
                            (e.target as HTMLElement).style.boxShadow = "none";
                          }
                        }}
                      />
                    </Field>
                  </div>

                  {/* State */}
                  <Field label="State" id="state"
                    error={touched.state ? errors.state : undefined} required>
                    <select
                      id="state" value={form.state}
                      onChange={(e) => handleChange("state", e.target.value)}
                      onBlur={() => handleBlur("state")}
                      aria-required="true"
                      style={{
                        ...inputStyle(!!(touched.state && errors.state)),
                        cursor: "pointer", appearance: "none",
                        backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%237a7269' stroke-width='2' stroke-linecap='round'%3E%3Cpolyline points='6 9 12 15 18 9'/%3E%3C/svg%3E")`,
                        backgroundRepeat: "no-repeat",
                        backgroundPosition: "right 1rem center",
                        backgroundSize: "12px", paddingRight: "2.5rem",
                        color: form.state ? "#0c0b09" : "#7a7269",
                      }}
                    >
                      <option value="">Select state…</option>
                      {INDIAN_STATES.map((s) => (
                        <option key={s} value={s}>{s}</option>
                      ))}
                    </select>
                  </Field>
                </div>
              </div>

              <button type="submit" style={{
                width: "100%", minHeight: "52px",
                background: "#0c0b09", color: "#faf8f5",
                fontFamily: "Inter, sans-serif", fontSize: "0.7rem",
                fontWeight: 500, letterSpacing: "0.18em", textTransform: "uppercase",
                border: "none", cursor: "pointer",
                display: "flex", alignItems: "center",
                justifyContent: "center", gap: "0.5rem",
                transition: "background 0.2s",
              }}
                onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.background = "#c9a84c")}
                onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.background = "#0c0b09")}
              >
                Continue to Review
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none"
                  stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                  <line x1="5" y1="12" x2="19" y2="12"/>
                  <polyline points="12 5 19 12 12 19"/>
                </svg>
              </button>
            </form>
          )}

          {step === "review" && (
            <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>

              <div style={{ background: "#fff", border: "1px solid #e5e0d8", padding: "1.5rem" }}>
                <div style={{
                  display: "flex", justifyContent: "space-between",
                  alignItems: "center", marginBottom: "1rem",
                }}>
                  <p style={{
                    fontFamily: "Inter, sans-serif", fontSize: "0.6rem",
                    fontWeight: 500, letterSpacing: "0.25em", textTransform: "uppercase",
                    color: "#7a7269",
                  }}>
                    Delivering To
                  </p>
                  <button onClick={() => setStep("address")} style={{
                    fontFamily: "Inter, sans-serif", fontSize: "0.68rem",
                    color: "#c9a84c", background: "none", border: "none",
                    cursor: "pointer", textDecoration: "underline",
                    textUnderlineOffset: "2px",
                  }}>
                    Edit
                  </button>
                </div>
                <p style={{
                  fontFamily: "Cormorant Garamond, serif",
                  fontSize: "1.05rem", fontWeight: 400,
                  color: "#0c0b09", marginBottom: "0.3rem",
                }}>
                  {form.firstName} {form.lastName}
                </p>
                <p style={{
                  fontFamily: "Inter, sans-serif", fontSize: "0.8rem",
                  color: "#7a7269", lineHeight: 1.7,
                }}>
                  {form.addressLine1}
                  {form.addressLine2 && `, ${form.addressLine2}`}<br />
                  {form.city}, {form.state} — {form.pincode}<br />
                  +91 {form.phone} · {form.email}
                </p>
              </div>

              {payError && (
                <div style={{
                  background: "#fef2f2", border: "1px solid #fecaca",
                  padding: "0.85rem 1rem", borderRadius: "3px",
                  display: "flex", gap: "0.5rem", alignItems: "flex-start",
                }}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
                    stroke="#dc2626" strokeWidth="2" strokeLinecap="round"
                    style={{ flexShrink: 0, marginTop: "1px" }} aria-hidden="true">
                    <circle cx="12" cy="12" r="10"/>
                    <line x1="12" y1="8" x2="12" y2="12"/>
                    <line x1="12" y1="16" x2="12.01" y2="16"/>
                  </svg>
                  <p style={{ fontFamily: "Inter, sans-serif", fontSize: "0.78rem", color: "#dc2626", lineHeight: 1.5 }}>
                    {payError}
                  </p>
                </div>
              )}

              <button
                onClick={handlePayment}
                disabled={paying}
                style={{
                  width: "100%", minHeight: "56px",
                  background: paying ? "#7a7269" : "#0c0b09", color: "#faf8f5",
                  fontFamily: "Inter, sans-serif", fontSize: "0.72rem",
                  fontWeight: 500, letterSpacing: "0.18em", textTransform: "uppercase",
                  border: "none", cursor: paying ? "not-allowed" : "pointer",
                  display: "flex", alignItems: "center",
                  justifyContent: "center", gap: "0.6rem",
                  transition: "background 0.2s",
                }}
                onMouseEnter={(e) => {
                  if (!paying) (e.currentTarget as HTMLElement).style.background = "#c9a84c";
                }}
                onMouseLeave={(e) => {
                  if (!paying) (e.currentTarget as HTMLElement).style.background = "#0c0b09";
                }}
                aria-busy={paying}
              >
                {paying ? (
                  <>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
                      stroke="currentColor" strokeWidth="2" strokeLinecap="round"
                      aria-hidden="true"
                      style={{ animation: "spin 0.8s linear infinite" }}>
                      <path d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" opacity="0.25"/>
                      <path d="M21 12a9 9 0 00-9-9"/>
                    </svg>
                    Processing…
                  </>
                ) : (
                  <>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none"
                      stroke="currentColor" strokeWidth="2" strokeLinecap="round"
                      aria-hidden="true">
                      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
                    </svg>
                    Pay ₹{total.toLocaleString("en-IN")} Securely
                  </>
                )}
              </button>

              <Link href="/cart" style={{
                display: "flex", alignItems: "center", gap: "0.4rem",
                justifyContent: "center",
                fontFamily: "Inter, sans-serif", fontSize: "0.7rem",
                color: "#7a7269", textDecoration: "none", letterSpacing: "0.05em",
                transition: "color 0.2s",
              }}
                onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.color = "#0c0b09")}
                onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.color = "#7a7269")}
              >
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none"
                  stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                  <line x1="19" y1="12" x2="5" y2="12"/>
                  <polyline points="12 19 5 12 12 5"/>
                </svg>
                Back to Cart
              </Link>
            </div>
          )}
        </div>

        {/* ── RIGHT ── */}
        <div style={{ position: "sticky", top: "86px" }}>
          <OrderSummary />
        </div>

      </div>

      <style>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to   { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}