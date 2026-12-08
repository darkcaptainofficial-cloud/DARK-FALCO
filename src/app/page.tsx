import { db } from "@/db";
import { products } from "@/db/schema";
import { asc } from "drizzle-orm";
import Storefront from "@/components/storefront/Storefront";
import { toProductDTO } from "@/lib/cart";
import { FALLBACK_PRODUCTS } from "@/lib/fallback-products";
import type { ProductDTO } from "@/lib/types";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  let catalog: ProductDTO[] = FALLBACK_PRODUCTS;
  try {
    const rows = await db.select().from(products).orderBy(asc(products.id));
    if (rows.length > 0) catalog = rows.map(toProductDTO);
  } catch (error) {
    console.error("Catalog query failed — serving offline fallback", error);
  }

  return <Storefront products={catalog} />;
}
