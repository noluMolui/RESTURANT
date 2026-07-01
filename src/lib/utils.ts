export function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

export function formatPrice(price: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(price);
}

export function formatDateForInput(date: Date) {
  return date.toISOString().split("T")[0];
}

export function getNextAvailableDate() {
  const date = new Date();
  date.setDate(date.getDate() + 1);
  return date;
}
