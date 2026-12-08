export function formatPrice(cents: number): string {
  return (cents / 100).toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
  });
}

export function colorHex(name: string): string {
  const map: Record<string, string> = {
    "Midnight Navy": "#101f3c",
    "Jet Black": "#0b0b0d",
    "Storm Grey": "#5b6675",
    "Stealth Grey": "#3a4150",
    "Heather Slate": "#6b7686",
    "Electric Blue": "#0f6bff",
    Bone: "#e8e2d4",
    "Washed Black": "#1d1d20",
  };
  return map[name] ?? "#8ba3c7";
}

export const FREE_SHIPPING_THRESHOLD_CENTS = 15000;
export const SHIPPING_FLAT_CENTS = 1200;

export const PROMO_CODES: Record<string, number> = {
  FALCON10: 0.1,
  STORM20: 0.2,
};
