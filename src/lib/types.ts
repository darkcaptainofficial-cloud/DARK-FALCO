export type ProductCategory = "tshirt" | "hoodie" | "pants";

export interface ProductDTO {
  id: number;
  slug: string;
  name: string;
  line: string;
  category: ProductCategory;
  priceCents: number;
  compareAtPriceCents: number | null;
  description: string;
  fabric: string;
  image: string;
  colors: string[];
  sizes: string[];
  badge: string | null;
  featured: boolean;
  stock: number;
}

export interface CartLineDTO {
  id: number;
  size: string;
  color: string;
  qty: number;
  product: ProductDTO;
}

export interface CartResponse {
  items: CartLineDTO[];
  subtotalCents: number;
  count: number;
  freeShippingThresholdCents: number;
}
