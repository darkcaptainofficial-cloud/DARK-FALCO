import { db } from "@/db";
import { cartItems, products } from "@/db/schema";
import { and, asc, eq } from "drizzle-orm";
import type { CartLineDTO, ProductDTO } from "@/lib/types";

export function toProductDTO(row: typeof products.$inferSelect): ProductDTO {
  return {
    id: row.id,
    slug: row.slug,
    name: row.name,
    line: row.line,
    category: row.category as ProductDTO["category"],
    priceCents: row.priceCents,
    compareAtPriceCents: row.compareAtPriceCents,
    description: row.description,
    fabric: row.fabric,
    image: row.image,
    colors: row.colors ?? [],
    sizes: row.sizes ?? [],
    badge: row.badge,
    featured: row.featured,
    stock: row.stock,
  };
}

export async function getCartLines(sessionId: string): Promise<CartLineDTO[]> {
  const rows = await db
    .select({ item: cartItems, product: products })
    .from(cartItems)
    .innerJoin(products, eq(cartItems.productId, products.id))
    .where(eq(cartItems.sessionId, sessionId))
    .orderBy(asc(cartItems.createdAt));

  return rows.map(({ item, product }) => ({
    id: item.id,
    size: item.size,
    color: item.color,
    qty: item.qty,
    product: toProductDTO(product),
  }));
}

export function cartSummary(lines: CartLineDTO[]) {
  const subtotalCents = lines.reduce(
    (sum, l) => sum + l.product.priceCents * l.qty,
    0
  );
  const count = lines.reduce((sum, l) => sum + l.qty, 0);
  return { subtotalCents, count };
}

export async function findCartLine(
  sessionId: string,
  productId: number,
  size: string,
  color: string
) {
  const [row] = await db
    .select()
    .from(cartItems)
    .where(
      and(
        eq(cartItems.sessionId, sessionId),
        eq(cartItems.productId, productId),
        eq(cartItems.size, size),
        eq(cartItems.color, color)
      )
    )
    .limit(1);
  return row;
}
