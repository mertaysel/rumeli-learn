export function formatPrice(price) {
  if (price === 0) return "Ücretsiz";
  return new Intl.NumberFormat("tr-TR", {
    style: "currency",
    currency: "TRY",
  }).format(price);
}

export function clamp(n, min, max) {
  return Math.max(min, Math.min(max, n));
}
