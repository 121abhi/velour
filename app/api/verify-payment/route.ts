// app/api/verify-payment/route.ts
import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";
import { sendOrderEmails, type OrderEmailData } from "@/app/lib/email";

export async function POST(req: NextRequest) {
  try {
    console.log("\n========== VERIFY PAYMENT API HIT ==========");

    const contentType = req.headers.get("content-type") ?? "";
    console.log("Content-Type:", contentType);

    if (!contentType.includes("application/json")) {
      console.log("Invalid Content-Type");
      return NextResponse.json(
        { error: "Invalid content type" },
        { status: 400 }
      );
    }

    const body = await req.json();

    console.log("Request Body:");
    console.log(JSON.stringify(body, null, 2));

    const {
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature,
      orderData,
    } = body;

    if (
      typeof razorpay_order_id !== "string" ||
      typeof razorpay_payment_id !== "string" ||
      typeof razorpay_signature !== "string"
    ) {
      console.log("Missing payment fields");

      return NextResponse.json(
        { error: "Missing payment fields" },
        { status: 400 }
      );
    }

    console.log("Order ID:", razorpay_order_id);
    console.log("Payment ID:", razorpay_payment_id);
    console.log("Received Signature:", razorpay_signature);

    const secret = process.env.RAZORPAY_KEY_SECRET!;

    console.log(
      "Secret:",
      secret ? secret.substring(0, 8) + "..." : "NOT FOUND"
    );

    const payload = `${razorpay_order_id}|${razorpay_payment_id}`;

    console.log("Payload:", payload);

    const expectedSignature = crypto
      .createHmac("sha256", secret)
      .update(payload)
      .digest("hex");

    console.log("Generated Signature:", expectedSignature);

    const sigBuffer = Buffer.from(razorpay_signature, "hex");
    const expectedBuffer = Buffer.from(expectedSignature, "hex");

    const isValid =
      sigBuffer.length === expectedBuffer.length &&
      crypto.timingSafeEqual(sigBuffer, expectedBuffer);

    console.log("Signature Valid:", isValid);

    if (!isValid) {
      console.log("Signature verification FAILED");

      return NextResponse.json(
        { error: "Invalid signature" },
        { status: 400 }
      );
    }

    console.log("Signature verification SUCCESS");

    if (orderData) {
      console.log("Sending emails...");
      sendOrderEmails(orderData).catch((err) => {
        console.error("Email Error:", err);
      });
    }

    console.log("Returning success response");

    return NextResponse.json({
      success: true,
      paymentId: razorpay_payment_id,
    });

  } catch (err: any) {
    console.error("========== VERIFY PAYMENT ERROR ==========");
    console.error(err);
    console.error("Message:", err.message);
    console.error("Stack:", err.stack);

    return NextResponse.json(
      {
        error: err.message,
      },
      { status: 500 }
    );
  }
}