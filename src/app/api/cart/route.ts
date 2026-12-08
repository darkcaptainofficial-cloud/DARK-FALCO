import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { cartItems, products } from "@/db/schema";
import { and, eq } from "drizzle-orm";
import { getSessionId, getOrCreateSessionId } from "@/lib/session";
import { cartSummary, findCartLine, getCartLines } from "@/lib/cart";
import { FREE_SHIPPING_THRESHOLD_CENTS } from "@/lib/format";
import type { CartResponse } from "@/lib/types";

export const dynamic = "force-dynamic";

async function buildResponse(): Promise<CartResponse> {
  const sessionId = await getSessionId();
  const items = sessionId ? await getCartLines(sessionId) : [];
  const { subtotalCents, count } = cartSummary(items);
  return {
    items,
    subtotalCents,
    count,
    freeShippingThresholdCents: FREE_SHIPPING_THRESHOLD_CENTS,
  };
}

export async function GET() {
  try {
    return NextResponse.json(await buildResponse());
  } catch (error) {
    console.error("cart GET error", error);
    return NextResponse.json({ error: "Cart unavailable" }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json().catch(() => null);
    const productId = Number(body?.productId);
    const size = String(body?.size ?? "").trim();
    const color = String(body?.color ?? "").trim();
    const qty = Math.max(1, Math.min(20, Number(body?.qty ?? 1) || 1));

    if (!Number.isInteger(productId) || !size || !color) {
      return NextResponse.json({ error: "productId, size and color are required" }, { status: 400 });
    }

    const [product] = await db.select().from(products).where(eq(products.id, productId)).limit(1);
    if (!product) {
      return NextResponse.json({ error: "Product not found" }, { status: 404 });
    }

    const { sessionId } = await getOrCreateSessionId();
    const existing = await findCartLine(sessionId, productId, size, color);

    if (existing) {
      await db
        .update(cartItems)
        .set({ qty: Math.min(20, existing.qty + qty) })
        .where(eq(cartItems.id, existing.id));
    } else {
      await db.insert(cartItems).values({ sessionId, productId, size, color, qty });
    }

    return NextResponse.json(await buildResponse(), { status: 201 });
  } catch (error) {
    console.error("cart POST error", error);
    return NextResponse.json({ error: "Unable to add to bag" }, { status: 500 });
  }
}

export async function PATCH(req: NextRequest) {
  try {
    const body = await req.json().catch(() => null);
    const id = Number(body?.id);
    const qty = Number(body?.qty);

    if (!Number.isInteger(id) || !Number.isFinite(qty)) {
      return NextResponse.json({ error: "id and qty are required" }, { status: 400 });
    }

    const sessionId = await getSessionId();
    if (!sessionId) return NextResponse.json({ error: "No session" }, { status: 400 });

    if (qty <= 0) {
      await db
        .delete(cartItems)
        .where(and(eq(cartItems.id, id), eq(cartItems.sessionId, sessionId)));
    } else {
      await db
        .update(cartItems)
        .set({ qty: Math.min(20, Math.floor(qty)) })
        .where(and(eq(cartItems.id, id), eq(cartItems.sessionId, sessionId)));
    }

    return NextResponse.json(await buildResponse());
  } catch (error) {
    console.error("cart PATCH error", error);
    return NextResponse.json({ error: "Unable to update bag" }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  try {
    const id = Number(req.nextUrl.searchParams.get("id"));
    if (!Number.isInteger(id)) {
      return NextResponse.json({ error: "id is required" }, { status: 400 });
    }

    const sessionId = await getSessionId();
    if (sessionId) {
      await db
        .delete(cartItems)
        .where(and(eq(cartItems.id, id), eq(cartItems.sessionId, sessionId)));
    }

    return NextResponse.json(await buildResponse());
  } catch (error) {
    console.error("cart DELETE error", error);
    return NextResponse.json({ error: "Unable to remove item" }, { status: 500 });
  }
}
