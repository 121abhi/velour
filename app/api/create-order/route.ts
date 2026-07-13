import { NextRequest, NextResponse} from "next/server";
import Razorpay from "razorpay";

const razorpay = new Razorpay({
    key_id: process.env.RAZORPAY_KEY_ID!,
    key_secret: process.env.RAZORPAY_KEY_SECRET!,
});

// Allowed origins - tighten in production to domain
const ALLOWED_CONTENT_TYPE = "application/json";

// Max order value guard - rupees 50,000
const MAX_ORDER_COUNT = 50_000;

export async function POST(req: NextRequest){
    try{
        // validate content type
        const contentType = req.headers.get("content-type") ?? "";
        if(!contentType.includes(ALLOWED_CONTENT_TYPE)){
            return NextResponse.json(
                { error: "Invalid content type" },
                { status: 400 }
            );
        }

        const body = await req.json();
        const { amount, currency = "INR", notes = {} } = body;

        // validate amount
        if(
            typeof amount !== "number" ||
            !Number.isInteger(amount) ||
            amount < 100 ||                  //minimum rupee 1(amount is in paisa)
            amount > MAX_ORDER_COUNT *100
        ) {
            return NextResponse.json(
                { error : "Invalid amount" },
                { status: 400}
            );
        }

        // validate currency
        if (currency !== "INR"){
            return NextResponse.json(
                { error: "Only INR supported" },
                { status: 400 }
            );
        }

        // sanitise notes - only allow know string keys, max 15 chars each
        const safeNotes: Record<string, string> = {};
        const allowedNoteKeys = ["cart_items", "coupon", "customer_email"];
        for (const key of allowedNoteKeys) {
            if (typeof notes[key] === "string") {
                safeNotes[key] = notes[key].slice(0, 256);
            }
        }

        const order = await razorpay.orders.create({
            amount,
            currency,
            receipt: `velour_${Date.now()}`,
            notes: safeNotes
        });

        return NextResponse.json({
            orderId: order.id,
            amount: order.amount,
            currency: order.currency,
        });
    } catch (err){
        console.error("[create-order]", err);
        return NextResponse.json(
            {error: "Failed to create order"},
            {status: 500}
        );
    }
}

// block all other methods
export function GET() {return NextResponse.json({ error: "Method not allowed" }, {status: 405}); }
export function PUT() {return NextResponse.json({ error: "Method not allowed" }, {status: 405}); }
export function DELETE() {return NextResponse.json({ error: "Method not allowed" }, {status: 405}); }