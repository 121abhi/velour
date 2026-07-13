// app/lib/email.ts
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

// ── Types ──────────────────────────────────────────────────
export interface OrderEmailData {
  // Customer
  customerName: string;
  customerEmail: string;
  customerPhone: string;

  // Payment
  paymentId: string;
  orderId: string;

  // Items
  items: {
    name: string;
    size: string;
    qty: number;
    price: number;
  }[];

  // Totals
  subtotal: number;
  delivery: number;
  discount: number;
  total: number;
  couponCode?: string;

  // Address
  address: {
    line1: string;
    line2?: string;
    city: string;
    state: string;
    pincode: string;
  };
}

// ── Shared styles ──────────────────────────────────────────
const styles = {
  body: `font-family: 'Helvetica Neue', Arial, sans-serif; margin: 0; padding: 0; background: #f4f1ea;`,
  container: `max-width: 600px; margin: 0 auto; background: #ffffff;`,
  header: `background: #0c0b09; padding: 32px 40px; text-align: center;`,
  logo: `font-family: Georgia, serif; font-size: 28px; font-weight: 300; letter-spacing: 10px; color: #faf8f5; text-transform: uppercase; margin: 0;`,
  tagline: `font-family: Georgia, serif; font-size: 11px; color: #c9a84c; letter-spacing: 4px; text-transform: uppercase; margin: 8px 0 0;`,
  body_inner: `padding: 40px;`,
  h1: `font-family: Georgia, serif; font-size: 26px; font-weight: 300; color: #0c0b09; margin: 0 0 8px;`,
  h2: `font-family: Georgia, serif; font-size: 18px; font-weight: 400; color: #0c0b09; margin: 0 0 16px; padding-bottom: 8px; border-bottom: 1px solid #e5e0d8;`,
  p: `font-family: Arial, sans-serif; font-size: 14px; color: #7a7269; line-height: 1.7; margin: 0 0 16px;`,
  section: `margin-bottom: 32px;`,
  item_row: `display: flex; justify-content: space-between; padding: 12px 0; border-bottom: 1px solid #f2ede4;`,
  item_name: `font-family: Georgia, serif; font-size: 15px; color: #0c0b09;`,
  item_meta: `font-family: Arial, sans-serif; font-size: 12px; color: #7a7269; margin-top: 2px;`,
  item_price: `font-family: Arial, sans-serif; font-size: 14px; font-weight: 500; color: #0c0b09;`,
  total_row: `display: flex; justify-content: space-between; padding: 8px 0;`,
  total_label: `font-family: Arial, sans-serif; font-size: 14px; color: #7a7269;`,
  total_value: `font-family: Arial, sans-serif; font-size: 14px; color: #0c0b09;`,
  grand_total_label: `font-family: Georgia, serif; font-size: 18px; color: #0c0b09;`,
  grand_total_value: `font-family: Georgia, serif; font-size: 22px; color: #0c0b09;`,
  green: `color: #16a34a; font-weight: 500;`,
  address_box: `background: #f2ede4; padding: 20px 24px; margin-bottom: 32px;`,
  address_name: `font-family: Georgia, serif; font-size: 16px; color: #0c0b09; margin: 0 0 8px;`,
  address_text: `font-family: Arial, sans-serif; font-size: 13px; color: #7a7269; line-height: 1.7; margin: 0;`,
  payment_id_box: `background: #faf8f5; border: 1px solid #e5e0d8; padding: 16px 24px; margin-bottom: 32px;`,
  payment_id_label: `font-family: Arial, sans-serif; font-size: 11px; letter-spacing: 2px; text-transform: uppercase; color: #7a7269; margin: 0 0 4px;`,
  payment_id_value: `font-family: 'Courier New', monospace; font-size: 13px; color: #0c0b09; margin: 0; word-break: break-all;`,
  cta_button: `display: inline-block; background: #0c0b09; color: #faf8f5; padding: 14px 32px; font-family: Arial, sans-serif; font-size: 12px; font-weight: 500; letter-spacing: 3px; text-transform: uppercase; text-decoration: none;`,
  footer: `background: #0c0b09; padding: 24px 40px; text-align: center;`,
  footer_text: `font-family: Arial, sans-serif; font-size: 11px; color: rgba(250,248,245,0.4); line-height: 1.7; margin: 0;`,
  divider: `border: none; border-top: 1px solid #e5e0d8; margin: 0;`,
};

// ── Customer confirmation email HTML ───────────────────────
function buildCustomerEmailHtml(data: OrderEmailData): string {
  const itemsHtml = data.items.map((item) => `
    <tr>
      <td style="padding: 14px 0; border-bottom: 1px solid #f2ede4; vertical-align: top;">
        <p style="${styles.item_name}">${item.name}</p>
        <p style="${styles.item_meta}">${item.size} · Qty: ${item.qty}</p>
      </td>
      <td style="padding: 14px 0; border-bottom: 1px solid #f2ede4; text-align: right; vertical-align: top;">
        <p style="${styles.item_price}">₹${(item.price * item.qty).toLocaleString("en-IN")}</p>
        ${item.qty > 1
          ? `<p style="${styles.item_meta}">₹${item.price.toLocaleString("en-IN")} each</p>`
          : ""}
      </td>
    </tr>
  `).join("");

  return `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Order Confirmed — Velour Perfume</title>
</head>
<body style="${styles.body}">
  <div style="${styles.container}">

    <!-- Header -->
    <div style="${styles.header}">
      <p style="${styles.logo}">Velour</p>
      <p style="${styles.tagline}">Awaken Your Senses</p>
    </div>

    <!-- Body -->
    <div style="${styles.body_inner}">

      <!-- Greeting -->
      <div style="${styles.section}">
        <h1 style="${styles.h1}">Order Confirmed ✓</h1>
        <p style="${styles.p}">
          Thank you, ${data.customerName}! Your order has been placed successfully.
          We're preparing your fragrances and will dispatch them soon.
        </p>
      </div>

      <hr style="${styles.divider}" />
      <br />

      <!-- Payment ID -->
      <div style="${styles.payment_id_box}">
        <p style="${styles.payment_id_label}">Payment ID</p>
        <p style="${styles.payment_id_value}">${data.paymentId}</p>
      </div>

      <!-- Order items -->
      <div style="${styles.section}">
        <h2 style="${styles.h2}">Your Order</h2>
        <table style="width: 100%; border-collapse: collapse;">
          <tbody>
            ${itemsHtml}
          </tbody>
        </table>
      </div>

      <!-- Order totals -->
      <div style="margin-bottom: 32px;">
        <table style="width: 100%; border-collapse: collapse;">
          <tr>
            <td style="${styles.total_label}">Subtotal</td>
            <td style="text-align: right; ${styles.total_value}">
              ₹${data.subtotal.toLocaleString("en-IN")}
            </td>
          </tr>
          ${data.discount > 0 ? `
          <tr>
            <td style="${styles.total_label}">
              Discount ${data.couponCode ? `(${data.couponCode})` : ""}
            </td>
            <td style="text-align: right; ${styles.green}">
              −₹${data.discount.toLocaleString("en-IN")}
            </td>
          </tr>` : ""}
          <tr>
            <td style="${styles.total_label}">Delivery</td>
            <td style="text-align: right; ${data.delivery === 0 ? styles.green : styles.total_value}">
              ${data.delivery === 0 ? "Free" : `₹${data.delivery}`}
            </td>
          </tr>
          <tr>
            <td style="padding-top: 12px; border-top: 1px solid #e5e0d8;">
              <span style="${styles.grand_total_label}">Total</span>
            </td>
            <td style="padding-top: 12px; border-top: 1px solid #e5e0d8; text-align: right;">
              <span style="${styles.grand_total_value}">
                ₹${data.total.toLocaleString("en-IN")}
              </span>
            </td>
          </tr>
        </table>
      </div>

      <!-- Delivery address -->
      <div style="${styles.section}">
        <h2 style="${styles.h2}">Delivering To</h2>
        <div style="${styles.address_box}">
          <p style="${styles.address_name}">${data.customerName}</p>
          <p style="${styles.address_text}">
            ${data.address.line1}${data.address.line2 ? `, ${data.address.line2}` : ""}<br />
            ${data.address.city}, ${data.address.state} — ${data.address.pincode}<br />
            ${data.customerPhone}
          </p>
        </div>
      </div>

      <!-- What's next -->
      <div style="${styles.section}">
        <h2 style="${styles.h2}">What Happens Next</h2>
        <table style="width: 100%; border-collapse: collapse;">
          ${[
            ["📦", "Order preparing", "We're packaging your fragrances with care."],
            ["🚚", "Dispatch", "Your order will be dispatched within 1–2 business days."],
            ["📍", "Delivery", "Expected delivery in 3–7 business days."],
            ["📱", "Tracking", `Tracking details will be sent to ${data.customerPhone}.`],
          ].map(([icon, title, desc]) => `
            <tr>
              <td style="padding: 10px 0; vertical-align: top; width: 32px;">
                <span style="font-size: 18px;">${icon}</span>
              </td>
              <td style="padding: 10px 0 10px 12px; vertical-align: top;">
                <p style="font-family: Arial, sans-serif; font-size: 13px; font-weight: 600; color: #0c0b09; margin: 0 0 2px;">${title}</p>
                <p style="font-family: Arial, sans-serif; font-size: 12px; color: #7a7269; margin: 0; line-height: 1.5;">${desc}</p>
              </td>
            </tr>
          `).join("")}
        </table>
      </div>

      <!-- CTA -->
      <div style="text-align: center; margin-bottom: 32px;">
        <a href="https://velourperfume.com/catalog"
          style="${styles.cta_button}">
          Shop Again
        </a>
      </div>

      <!-- Need help -->
      <div style="background: #f2ede4; padding: 20px 24px; text-align: center;">
        <p style="font-family: Arial, sans-serif; font-size: 13px; color: #7a7269; margin: 0; line-height: 1.7;">
          Questions about your order?<br />
          Reply to this email or contact us at
          <a href="mailto:support@velourperfume.com"
            style="color: #c9a84c; text-decoration: none;">
            support@velourperfume.com
          </a>
        </p>
      </div>

    </div>

    <!-- Footer -->
    <div style="${styles.footer}">
      <p style="${styles.footer_text}">
        © ${new Date().getFullYear()} Velour Perfume. All rights reserved.<br />
        Mumbai, India · velourperfume.com
      </p>
    </div>

  </div>
</body>
</html>
  `.trim();
}

// ── Store owner notification email HTML ────────────────────
function buildOwnerEmailHtml(data: OrderEmailData): string {
  const itemsHtml = data.items.map((item) => `
    <tr>
      <td style="padding: 10px; border: 1px solid #e5e0d8; font-family: Arial, sans-serif; font-size: 13px; color: #0c0b09;">
        ${item.name} (${item.size})
      </td>
      <td style="padding: 10px; border: 1px solid #e5e0d8; text-align: center; font-family: Arial, sans-serif; font-size: 13px; color: #0c0b09;">
        ${item.qty}
      </td>
      <td style="padding: 10px; border: 1px solid #e5e0d8; text-align: right; font-family: Arial, sans-serif; font-size: 13px; color: #0c0b09;">
        ₹${(item.price * item.qty).toLocaleString("en-IN")}
      </td>
    </tr>
  `).join("");

  return `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>New Order — Velour Perfume</title>
</head>
<body style="${styles.body}">
  <div style="${styles.container}">

    <div style="${styles.header}">
      <p style="${styles.logo}">Velour</p>
      <p style="${styles.tagline}">New Order Received</p>
    </div>

    <div style="${styles.body_inner}">

      <h1 style="${styles.h1}; color: #16a34a;">
        💰 New Order — ₹${data.total.toLocaleString("en-IN")}
      </h1>
      <p style="${styles.p}">
        A new order has been placed and payment confirmed.
      </p>

      <!-- Quick summary -->
      <div style="background: #f0fdf4; border: 1px solid #bbf7d0; padding: 16px 24px; margin-bottom: 24px;">
        <table style="width: 100%; border-collapse: collapse;">
          ${[
            ["Payment ID", data.paymentId],
            ["Order ID",   data.orderId],
            ["Customer",   `${data.customerName} · ${data.customerEmail}`],
            ["Phone",      data.customerPhone],
            ["Total",      `₹${data.total.toLocaleString("en-IN")}`],
          ].map(([label, value]) => `
            <tr>
              <td style="font-family: Arial, sans-serif; font-size: 12px; color: #7a7269; padding: 4px 0; width: 100px;">
                ${label}
              </td>
              <td style="font-family: Arial, sans-serif; font-size: 13px; font-weight: 500; color: #0c0b09; padding: 4px 0;">
                ${value}
              </td>
            </tr>
          `).join("")}
        </table>
      </div>

      <!-- Items -->
      <h2 style="${styles.h2}">Items to Pack</h2>
      <table style="width: 100%; border-collapse: collapse; margin-bottom: 24px;">
        <thead>
          <tr>
            <th style="padding: 10px; border: 1px solid #e5e0d8; background: #f2ede4; text-align: left; font-family: Arial, sans-serif; font-size: 12px; color: #7a7269; font-weight: 500; letter-spacing: 1px; text-transform: uppercase;">
              Product
            </th>
            <th style="padding: 10px; border: 1px solid #e5e0d8; background: #f2ede4; text-align: center; font-family: Arial, sans-serif; font-size: 12px; color: #7a7269; font-weight: 500; letter-spacing: 1px; text-transform: uppercase;">
              Qty
            </th>
            <th style="padding: 10px; border: 1px solid #e5e0d8; background: #f2ede4; text-align: right; font-family: Arial, sans-serif; font-size: 12px; color: #7a7269; font-weight: 500; letter-spacing: 1px; text-transform: uppercase;">
              Total
            </th>
          </tr>
        </thead>
        <tbody>
          ${itemsHtml}
        </tbody>
      </table>

      <!-- Shipping address -->
      <h2 style="${styles.h2}">Ship To</h2>
      <div style="${styles.address_box}">
        <p style="${styles.address_name}">${data.customerName}</p>
        <p style="${styles.address_text}">
          ${data.address.line1}${data.address.line2 ? `, ${data.address.line2}` : ""}<br />
          ${data.address.city}, ${data.address.state} — ${data.address.pincode}<br />
          📱 ${data.customerPhone}<br />
          ✉ ${data.customerEmail}
        </p>
      </div>

      <!-- Order breakdown -->
      <h2 style="${styles.h2}">Payment Breakdown</h2>
      <table style="width: 100%; border-collapse: collapse;">
        <tr>
          <td style="${styles.total_label}">Subtotal</td>
          <td style="text-align: right; ${styles.total_value}">₹${data.subtotal.toLocaleString("en-IN")}</td>
        </tr>
        ${data.discount > 0 ? `
        <tr>
          <td style="${styles.total_label}">Discount ${data.couponCode ? `(${data.couponCode})` : ""}</td>
          <td style="text-align: right; ${styles.green}">−₹${data.discount.toLocaleString("en-IN")}</td>
        </tr>` : ""}
        <tr>
          <td style="${styles.total_label}">Delivery</td>
          <td style="text-align: right; ${data.delivery === 0 ? styles.green : styles.total_value}">
            ${data.delivery === 0 ? "Free" : `₹${data.delivery}`}
          </td>
        </tr>
        <tr>
          <td style="padding-top: 12px; border-top: 2px solid #0c0b09;">
            <span style="${styles.grand_total_label}">Total Collected</span>
          </td>
          <td style="padding-top: 12px; border-top: 2px solid #0c0b09; text-align: right;">
            <span style="${styles.grand_total_value}">₹${data.total.toLocaleString("en-IN")}</span>
          </td>
        </tr>
      </table>

    </div>

    <div style="${styles.footer}">
      <p style="${styles.footer_text}">
        Velour Perfume Admin · This is an automated order notification.
      </p>
    </div>

  </div>
</body>
</html>
  `.trim();
}

// ── Send both emails ───────────────────────────────────────
export async function sendOrderEmails(data: OrderEmailData): Promise<{
  success: boolean;
  error?: string;
}> {
  const fromEmail = process.env.RESEND_FROM_EMAIL ?? "onboarding@resend.dev";
  const ownerEmail = process.env.STORE_OWNER_EMAIL;

  if (!ownerEmail) {
    console.warn("[email] STORE_OWNER_EMAIL not set — skipping owner notification");
  }

  try {
    // Send both emails concurrently
    const promises: Promise<unknown>[] = [
      // 1. Customer confirmation
      resend.emails.send({
        from:    `Velour Perfume <${fromEmail}>`,
        to:      [data.customerEmail],
        subject: `Order Confirmed — ₹${data.total.toLocaleString("en-IN")} · Velour Perfume`,
        html:    buildCustomerEmailHtml(data),
      }),
    ];

    // 2. Owner notification (only if email is set)
    if (ownerEmail) {
      promises.push(
        resend.emails.send({
          from:    `Velour Orders <${fromEmail}>`,
          to:      [ownerEmail],
          subject: `🛍 New Order ₹${data.total.toLocaleString("en-IN")} — ${data.customerName}`,
          html:    buildOwnerEmailHtml(data),
          replyTo: data.customerEmail,
        })
      );
    }

    await Promise.all(promises);

    return { success: true };

  } catch (err: unknown) {
    console.error("[email] Failed to send order emails:", err);
    return {
      success: false,
      error: err instanceof Error ? err.message : "Email sending failed",
    };
  }
}