export function formatMoney(cents: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(cents / 100);
}

export function stockLabel(stock: number) {
  if (stock <= 0) return "Waitlist";
  if (stock < 5) return `${stock} left`;
  return "In stock";
}
