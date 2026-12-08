import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { cartItems, orders, orderItems } from "@/db/schema";
import { eq } from "drizzle-orm";
import { getSessionId } from "@/lib/session";
import { getCartLines, cartSummary } from "@/lib/cart";
import {
  FREE_SHIPPING_THRESHOLD_CENTS,
  PROMO_CODES,
  SHIPPING_FLAT_CENTS,
} from "@/lib/format";
import crypto from "crypto";

export const dynamic = "force-dynamic";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export async function POST(req: NextRequest) {
  try {
    const body = await req.json().catch(() => null);
    const fullName = String(body?.fullName ?? "").trim();
    const email = String(body?.email ?? "").trim().toLowerCase();
    const address = String(body?.address ?? "").trim();
    const city = String(body?.city ?? "").trim();
    const country = String(body?.country ?? "").trim();
    const promoCode = String(body?.promoCode ?? "").trim().toUpperCase();

    if (fullName.length < 2 || !EMAIL_RE.test(email) || address.length < 4 || !city || !country) {
      return NextResponse.json(
        { error: "Please provide a valid name, email, address, city and country." },
        { status: 400 }
      );
    }

    const sessionId = await getSessionId();
    if (!sessionId) {
      return NextResponse.json({ error: "Your bag is empty." }, { status: 400 });
    }

    const lines = await getCartLines(sessionId);
    if (lines.length === 0) {
      return NextResponse.json({ error: "Your bag is empty." }, { status: 400 });
    }

    const { subtotalCents } = cartSummary(lines);
    const discountRate = PROMO_CODES[promoCode] ?? 0;
    const discountCents = Math.round(subtotalCents * discountRate);
    const shippingCents =
      subtotalCents - discountCents >= FREE_SHIPPING_THRESHOLD_CENTS ? 0 : SHIPPING_FLAT_CENTS;
    const totalCents = subtotalCents - discountCents + shippingCents;

    const orderNumber = `DF-${Date.now().toString(36).toUpperCase()}-${crypto
      .randomBytes(2)
      .toString("hex")
      .toUpperCase()}`;

    const [order] = await db
      .insert(orders)
      .values({
        orderNumber,
        sessionId,
        email,
        fullName,
        address,
        city,
        country,
        subtotalCents,
        discountCents,
        shippingCents,
        totalCents,
        promoCode: discountRate > 0 ? promoCode : null,
        status: "confirmed",
      })
      .returning({ id: orders.id });

    await db.insert(orderItems).values(
      lines.map((l) => ({
        orderId: order.id,
        productId: l.product.id,
        name: l.product.name,
        size: l.size,
        color: l.color,
        qty: l.qty,
        priceCents: l.product.priceCents,
      }))
    );

    await db.delete(cartItems).where(eq(cartItems.sessionId, sessionId));

    return NextResponse.json({
      ok: true,
      orderNumber,
      subtotalCents,
      discountCents,
      shippingCents,
      totalCents,
      email,
    });
  } catch (error) {
    console.error("checkout error", error);
    return NextResponse.json({ error: "Checkout failed. Please try again." }, { status: 500 });
  }
}
