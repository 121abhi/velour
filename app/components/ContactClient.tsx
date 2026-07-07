// app/components/ContactClient.tsx
"use client";

import { useState } from "react";

type FormField = "name" | "email" | "subject" | "message";

interface FormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

function validate(data: FormData): FormErrors {
  const errors: FormErrors = {};

  const name = data.name.trim();
  if (!name) errors.name = "Name is required.";
  else if (name.length < 2) errors.name = "Name must be at least 2 characters.";
  else if (name.length > 80) errors.name = "Name must be under 80 characters.";

  const email = data.email.trim();
  if (!email) errors.email = "Email is required.";
  else if (!/^[^\s@]{1,64}@[^\s@]{1,255}\.[^\s@]{2,}$/.test(email))
    errors.email = "Please enter a valid email address.";

  const subject = data.subject.trim();
  if (!subject) errors.subject = "Please select a subject.";

  const message = data.message.trim();
  if (!message) errors.message = "Message is required.";
  else if (message.length < 10) errors.message = "Message must be at least 10 characters.";
  else if (message.length > 2000) errors.message = "Message must be under 2000 characters.";

  return errors;
}

const SUBJECTS = [
  { value: "",          label: "Select a subject…" },
  { value: "order",     label: "Order / Delivery query" },
  { value: "product",   label: "Product question" },
  { value: "return",    label: "Return / Refund" },
  { value: "wholesale", label: "Wholesale enquiry" },
  { value: "other",     label: "Other" },
];

const FAQS = [
  {
    q: "How long does delivery take?",
    a: "We ship across India within 3–7 business days. You will receive a tracking link once your order is dispatched.",
  },
  {
    q: "Can I return or exchange a product?",
    a: "We accept returns within 7 days of delivery if the product is unused and in its original packaging. Contact us with your order details to initiate a return.",
  },
  {
    q: "What is the 3ml Tester Pack?",
    a: "The Tester Pack lets you sample all three signature fragrances — Aqua, Savage, and Zyris — in compact 3ml vials before committing to a full bottle.",
  },
  {
    q: "Are your fragrances suitable for Indian weather?",
    a: "Yes — every Velour fragrance is specially formulated with fixatives and enhanced base notes to perform in heat and humidity. We recommend 6–8 sprays for best performance.",
  },
  {
    q: "Do you offer wholesale or bulk orders?",
    a: "Yes, we welcome wholesale enquiries. Please reach out via the contact form with details about your requirements and we'll get back to you within 48 hours.",
  },
];

function Field({
  label, id, error, required, children,
}: {
  label: string;
  id: string;
  error?: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "0.4rem" }}>
      <label htmlFor={id} style={{
        fontFamily: "Inter, sans-serif",
        fontSize: "0.68rem", fontWeight: 500,
        letterSpacing: "0.08em", textTransform: "uppercase",
        color: "#0c0b09",
      }}>
        {label}
        {required && <span aria-hidden="true" style={{ color: "#c9a84c", marginLeft: "3px" }}>*</span>}
      </label>
      {children}
      {error && (
        <p role="alert" id={`${id}-error`} style={{
          fontFamily: "Inter, sans-serif", fontSize: "0.7rem",
          color: "#dc2626", display: "flex", alignItems: "center", gap: "0.35rem",
        }}>
          <svg width="11" height="11" viewBox="0 0 24 24" fill="none"
            stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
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

function FaqItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  const id = q.replace(/\s+/g, "-").toLowerCase().slice(0, 40);

  return (
    <div style={{ borderBottom: "1px solid #e5e0d8" }}>
      <button
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-controls={`faq-${id}`}
        style={{
          width: "100%", display: "flex", alignItems: "center",
          justifyContent: "space-between", gap: "1rem",
          padding: "1.1rem 0", background: "none", border: "none",
          cursor: "pointer", textAlign: "left",
        }}
      >
        <span style={{
          fontFamily: "Cormorant Garamond, serif",
          fontSize: "1.05rem", fontWeight: 400,
          color: "#0c0b09", lineHeight: 1.4,
        }}>
          {q}
        </span>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
          stroke="#c9a84c" strokeWidth="2" strokeLinecap="round"
          aria-hidden="true"
          style={{
            flexShrink: 0, transition: "transform 0.25s ease",
            transform: open ? "rotate(180deg)" : "rotate(0deg)",
          }}>
          <polyline points="6 9 12 15 18 9"/>
        </svg>
      </button>
      <div id={`faq-${id}`} role="region" aria-label={q}
        style={{ maxHeight: open ? "200px" : "0", overflow: "hidden", transition: "max-height 0.3s ease" }}>
        <p style={{
          fontFamily: "Inter, sans-serif", fontSize: "0.82rem",
          lineHeight: 1.8, color: "#7a7269", paddingBottom: "1.1rem",
        }}>
          {a}
        </p>
      </div>
    </div>
  );
}

const CONTACT_ITEMS = [
  {
    label: "Email us",
    value: "support@velourperfume.com",
    sub: "We reply within 24–48 hours",
    href: "mailto:support@velourperfume.com",
    iconPath: (
      <>
        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
        <polyline points="22,6 12,13 2,6"/>
      </>
    ),
  },
  {
    label: "WhatsApp",
    value: "Chat with us",
    sub: "Quickest way to reach us",
    href: "https://wa.me/919876543210",
    iconPath: (
      <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z"/>
    ),
  },
];

const SOCIAL_ITEMS = [
  {
    label: "Instagram",
    handle: "@velour_perfume26",
    href: "https://www.instagram.com/velour_perfume26",
    color: "#e1306c",
    iconPaths: (
      <>
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
        <circle cx="12" cy="12" r="4"/>
        <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" stroke="none"/>
      </>
    ),
  },
  {
    label: "Facebook",
    handle: "Velour Perfume",
    href: "https://facebook.com",
    color: "#1877f2",
    iconPaths: (
      <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"/>
    ),
  },
];

export default function ContactClient() {
  const [form, setForm] = useState<FormData>({ name: "", email: "", subject: "", message: "" });
  const [errors, setErrors]       = useState<FormErrors>({});
  const [touched, setTouched]     = useState<Partial<Record<FormField, boolean>>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted]   = useState(false);

  function handleChange(field: FormField, value: string) {
    const maxLen: Record<FormField, number> = { name: 80, email: 254, subject: 60, message: 2000 };
    setForm((f) => ({ ...f, [field]: value.slice(0, maxLen[field]) }));
    if (errors[field]) setErrors((e) => ({ ...e, [field]: undefined }));
  }

  function handleBlur(field: FormField) {
    setTouched((t) => ({ ...t, [field]: true }));
    const fieldErrors = validate(form);
    setErrors((e) => ({ ...e, [field]: fieldErrors[field] }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setTouched({ name: true, email: true, subject: true, message: true });
    const validationErrors = validate(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      const firstError = Object.keys(validationErrors)[0] as FormField;
      document.getElementById(firstError)?.focus();
      return;
    }
    setSubmitting(true);
    await new Promise((r) => setTimeout(r, 1200));
    setSubmitting(false);
    setSubmitted(true);
  }

  const inputStyle = (field: FormField): React.CSSProperties => ({
    fontFamily: "Inter, sans-serif", fontSize: "0.85rem",
    padding: "0.8rem 1rem",
    background: "#fff",
    border: `1px solid ${errors[field] && touched[field] ? "#dc2626" : "#e5e0d8"}`,
    color: "#0c0b09", width: "100%", borderRadius: "2px",
    outline: "none", transition: "border-color 0.2s, box-shadow 0.2s",
  });

  return (
    <div style={{
      maxWidth: "1200px", margin: "0 auto",
      padding: "3.5rem 1.5rem 5rem",
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
      gap: "4rem", alignItems: "start",
    }}>

      {/* ── LEFT: Form ── */}
      <div>
        {submitted ? (
          <div style={{
            background: "#fff", border: "1px solid #e5e0d8",
            padding: "3rem 2rem", textAlign: "center",
            display: "flex", flexDirection: "column", alignItems: "center", gap: "1rem",
          }}>
            <div style={{
              width: "52px", height: "52px", borderRadius: "50%",
              background: "#f2ede4",
              display: "flex", alignItems: "center", justifyContent: "center",
            }}>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none"
                stroke="#c9a84c" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                <polyline points="20 6 9 17 4 12"/>
              </svg>
            </div>
            <h2 style={{ fontFamily: "Cormorant Garamond, serif", fontSize: "1.75rem", fontWeight: 300 }}>
              Message sent!
            </h2>
            <p style={{
              fontFamily: "Inter, sans-serif", fontSize: "0.82rem",
              color: "#7a7269", lineHeight: 1.75, maxWidth: "320px",
            }}>
              Thank you for reaching out. We'll get back to you within 24–48 hours.
            </p>
            <button
              onClick={() => {
                setSubmitted(false);
                setForm({ name: "", email: "", subject: "", message: "" });
                setTouched({});
                setErrors({});
              }}
              style={{
                marginTop: "0.5rem", fontFamily: "Inter, sans-serif",
                fontSize: "0.68rem", fontWeight: 500,
                letterSpacing: "0.15em", textTransform: "uppercase",
                color: "#7a7269", background: "none", border: "none",
                cursor: "pointer", textDecoration: "underline",
                textUnderlineOffset: "3px",
              }}
            >
              Send another message
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate aria-label="Contact form"
            style={{ display: "flex", flexDirection: "column", gap: "1.35rem" }}>

            <div>
              <h2 style={{
                fontFamily: "Cormorant Garamond, serif",
                fontSize: "1.5rem", fontWeight: 300, marginBottom: "0.5rem",
              }}>
                Send us a message
              </h2>
              <p style={{ fontFamily: "Inter, sans-serif", fontSize: "0.78rem", color: "#7a7269", lineHeight: 1.7 }}>
                Fill in the form and we'll respond within 24–48 hours.
                Fields marked <span aria-hidden="true" style={{ color: "#c9a84c" }}>*</span> are required.
              </p>
            </div>

            {/* Name */}
            <Field label="Your Name" id="name" error={touched.name ? errors.name : undefined} required>
              <input
                id="name" type="text" value={form.name}
                onChange={(e) => handleChange("name", e.target.value)}
                onBlur={() => handleBlur("name")}
                placeholder="e.g. Priya Sharma"
                autoComplete="name" maxLength={80}
                aria-required="true"
                aria-invalid={!!(errors.name && touched.name)}
                style={inputStyle("name")}
                onFocus={(e) => {
                  (e.target as HTMLElement).style.borderColor = "#0c0b09";
                  (e.target as HTMLElement).style.boxShadow = "0 0 0 1px #0c0b09";
                }}
                onBlurCapture={(e) => {
                  if (!errors.name) {
                    (e.target as HTMLElement).style.borderColor = "#e5e0d8";
                    (e.target as HTMLElement).style.boxShadow = "none";
                  }
                }}
              />
            </Field>

            {/* Email */}
            <Field label="Email Address" id="email" error={touched.email ? errors.email : undefined} required>
              <input
                id="email" type="email" value={form.email}
                onChange={(e) => handleChange("email", e.target.value)}
                onBlur={() => handleBlur("email")}
                placeholder="you@email.com"
                autoComplete="email" maxLength={254}
                aria-required="true"
                aria-invalid={!!(errors.email && touched.email)}
                style={inputStyle("email")}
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

            {/* Subject */}
            <Field label="Subject" id="subject" error={touched.subject ? errors.subject : undefined} required>
              <select
                id="subject" value={form.subject}
                onChange={(e) => handleChange("subject", e.target.value)}
                onBlur={() => handleBlur("subject")}
                aria-required="true"
                aria-invalid={!!(errors.subject && touched.subject)}
                style={{
                  ...inputStyle("subject"),
                  cursor: "pointer", appearance: "none",
                  backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%237a7269' stroke-width='2' stroke-linecap='round'%3E%3Cpolyline points='6 9 12 15 18 9'/%3E%3C/svg%3E")`,
                  backgroundRepeat: "no-repeat",
                  backgroundPosition: "right 1rem center",
                  paddingRight: "2.5rem",
                  color: form.subject ? "#0c0b09" : "#7a7269",
                }}
              >
                {SUBJECTS.map((s) => (
                  <option key={s.value} value={s.value} disabled={s.value === ""}>{s.label}</option>
                ))}
              </select>
            </Field>

            {/* Message */}
            <Field label="Message" id="message" error={touched.message ? errors.message : undefined} required>
              <div style={{ position: "relative" }}>
                <textarea
                  id="message" value={form.message}
                  onChange={(e) => handleChange("message", e.target.value)}
                  onBlur={() => handleBlur("message")}
                  placeholder="Tell us how we can help…"
                  maxLength={2000} rows={5}
                  aria-required="true"
                  aria-invalid={!!(errors.message && touched.message)}
                  style={{
                    ...inputStyle("message"),
                    resize: "vertical", minHeight: "130px", lineHeight: 1.7,
                  }}
                  onFocus={(e) => {
                    (e.target as HTMLElement).style.borderColor = "#0c0b09";
                    (e.target as HTMLElement).style.boxShadow = "0 0 0 1px #0c0b09";
                  }}
                  onBlurCapture={(e) => {
                    if (!errors.message) {
                      (e.target as HTMLElement).style.borderColor = "#e5e0d8";
                      (e.target as HTMLElement).style.boxShadow = "none";
                    }
                  }}
                />
                <span style={{
                  position: "absolute", bottom: "0.6rem", right: "0.75rem",
                  fontFamily: "Inter, sans-serif", fontSize: "0.65rem",
                  color: form.message.length > 1800 ? "#dc2626" : "#7a7269",
                  pointerEvents: "none",
                }}>
                  {form.message.length}/2000
                </span>
              </div>
            </Field>

            {/* Submit button */}
            <button
              type="submit" disabled={submitting}
              style={{
                display: "flex", alignItems: "center", justifyContent: "center",
                gap: "0.6rem", padding: "0.9rem 2rem",
                fontFamily: "Inter, sans-serif", fontSize: "0.68rem",
                fontWeight: 500, letterSpacing: "0.18em", textTransform: "uppercase",
                color: "#faf8f5",
                background: submitting ? "#7a7269" : "#0c0b09",
                border: "none", cursor: submitting ? "not-allowed" : "pointer",
                borderRadius: "2px", transition: "background 0.2s",
                alignSelf: "flex-start",
              }}
              onMouseEnter={(e) => {
                if (!submitting) (e.currentTarget as HTMLElement).style.background = "#c9a84c";
              }}
              onMouseLeave={(e) => {
                if (!submitting) (e.currentTarget as HTMLElement).style.background = "#0c0b09";
              }}
              aria-busy={submitting}
            >
              {submitting ? (
                <>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none"
                    stroke="currentColor" strokeWidth="2" strokeLinecap="round"
                    aria-hidden="true"
                    style={{ animation: "spin 0.8s linear infinite" }}>
                    <path d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" opacity="0.25"/>
                    <path d="M21 12a9 9 0 00-9-9"/>
                  </svg>
                  Sending…
                </>
              ) : (
                <>
                  Send Message
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none"
                    stroke="currentColor" strokeWidth="2" strokeLinecap="round"
                    aria-hidden="true">
                    <line x1="5" y1="12" x2="19" y2="12"/>
                    <polyline points="12 5 19 12 12 19"/>
                  </svg>
                </>
              )}
            </button>
            <style>{`@keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }`}</style>
          </form>
        )}
      </div>

      {/* ── RIGHT: Info + Social + FAQ ── */}
      <div style={{ display: "flex", flexDirection: "column", gap: "2.5rem" }}>

        {/* Contact methods */}
        <div style={{
          background: "#fff", border: "1px solid #e5e0d8", padding: "1.75rem",
          display: "flex", flexDirection: "column", gap: "1.25rem",
        }}>
          <h2 style={{ fontFamily: "Cormorant Garamond, serif", fontSize: "1.3rem", fontWeight: 300 }}>
            How we can help
          </h2>
          {CONTACT_ITEMS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              target={item.href.startsWith("http") ? "_blank" : undefined}
              rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
              style={{
                display: "flex", gap: "1rem", alignItems: "flex-start",
                textDecoration: "none", color: "inherit",
                padding: "0.85rem", background: "#faf8f5",
                border: "1px solid transparent", borderRadius: "3px",
                transition: "border-color 0.2s, background 0.2s",
              }}
              onMouseEnter={(e) => {
                const el = e.currentTarget as HTMLElement;
                el.style.borderColor = "#e5e0d8";
                el.style.background = "#f2ede4";
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget as HTMLElement;
                el.style.borderColor = "transparent";
                el.style.background = "#faf8f5";
              }}
            >
              <div style={{
                width: "38px", height: "38px", background: "#f2ede4",
                borderRadius: "50%", display: "flex", alignItems: "center",
                justifyContent: "center", color: "#c9a84c", flexShrink: 0,
              }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none"
                  stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true">
                  {item.iconPath}
                </svg>
              </div>
              <div>
                <p style={{
                  fontFamily: "Inter, sans-serif", fontSize: "0.68rem",
                  fontWeight: 500, letterSpacing: "0.08em", textTransform: "uppercase",
                  color: "#7a7269", marginBottom: "0.2rem",
                }}>
                  {item.label}
                </p>
                <p style={{ fontFamily: "Inter, sans-serif", fontSize: "0.85rem", color: "#0c0b09", marginBottom: "0.15rem" }}>
                  {item.value}
                </p>
                <p style={{ fontFamily: "Inter, sans-serif", fontSize: "0.72rem", color: "#7a7269" }}>
                  {item.sub}
                </p>
              </div>
            </a>
          ))}
        </div>

        {/* Social links */}
        <div style={{ background: "#fff", border: "1px solid #e5e0d8", padding: "1.75rem" }}>
          <h2 style={{
            fontFamily: "Cormorant Garamond, serif", fontSize: "1.3rem",
            fontWeight: 300, marginBottom: "1.25rem",
          }}>
            Follow us
          </h2>
          <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
            {SOCIAL_ITEMS.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Velour Perfume on ${s.label}`}
                style={{
                  display: "flex", alignItems: "center", gap: "0.85rem",
                  padding: "0.75rem", background: "#faf8f5",
                  border: "1px solid transparent", borderRadius: "3px",
                  textDecoration: "none", transition: "border-color 0.2s, background 0.2s",
                }}
                onMouseEnter={(e) => {
                  const el = e.currentTarget as HTMLElement;
                  el.style.borderColor = s.color + "40";
                  el.style.background = s.color + "0a";
                }}
                onMouseLeave={(e) => {
                  const el = e.currentTarget as HTMLElement;
                  el.style.borderColor = "transparent";
                  el.style.background = "#faf8f5";
                }}
              >
                <div style={{
                  width: "36px", height: "36px", borderRadius: "50%",
                  background: s.color + "15", color: s.color,
                  display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
                }}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none"
                    stroke="currentColor" strokeWidth={1.4} strokeLinecap="round"
                    strokeLinejoin="round" aria-hidden="true">
                    {s.iconPaths}
                  </svg>
                </div>
                <div>
                  <p style={{ fontFamily: "Inter, sans-serif", fontSize: "0.8rem", fontWeight: 500, color: "#0c0b09" }}>
                    {s.label}
                  </p>
                  <p style={{ fontFamily: "Inter, sans-serif", fontSize: "0.72rem", color: "#7a7269" }}>
                    {s.handle}
                  </p>
                </div>
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none"
                  stroke="#7a7269" strokeWidth="2" strokeLinecap="round"
                  aria-hidden="true" style={{ marginLeft: "auto" }}>
                  <line x1="7" y1="17" x2="17" y2="7"/>
                  <polyline points="7 7 17 7 17 17"/>
                </svg>
              </a>
            ))}
          </div>
        </div>

        {/* FAQ */}
        <div style={{ background: "#fff", border: "1px solid #e5e0d8", padding: "1.75rem" }}>
          <h2 style={{
            fontFamily: "Cormorant Garamond, serif", fontSize: "1.3rem",
            fontWeight: 300, marginBottom: "0.25rem",
          }}>
            Common questions
          </h2>
          <p style={{ fontFamily: "Inter, sans-serif", fontSize: "0.75rem", color: "#7a7269", marginBottom: "1.25rem" }}>
            Can't find an answer? Send us a message.
          </p>
          <div>
            {FAQS.map((faq) => (
              <FaqItem key={faq.q} q={faq.q} a={faq.a} />
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}