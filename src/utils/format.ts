const inrFormatter = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
});

/**
 * Formats an integer or rounded rupee amount using Indian numbering (en-IN),
 * e.g. 342010 -> "₹3,42,010".
 */
export function formatINR(amount: number): string {
  const safe = Number.isFinite(amount) ? Math.round(amount) : 0;
  return inrFormatter.format(safe);
}

/**
 * India GST room tariff slab:
 * 5% (no ITC) for declared room tariffs <= ₹7,500/night; 18% above ₹7,500/night.
 */
export function getGstRate(tariff: number): 5 | 18 {
  return tariff <= 7500 ? 5 : 18;
}

/**
 * Converts a property name into a clean URL slug.
 */
export function slugify(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');
}

/**
 * Computes positive night count between two YYYY-MM-DD dates (defaults to 1).
 */
export function calculateNights(checkIn: string, checkOut: string): number {
  const start = new Date(`${checkIn}T00:00:00`);
  const end = new Date(`${checkOut}T00:00:00`);
  const diffDays = Math.round((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));
  return Number.isFinite(diffDays) && diffDays > 0 ? diffDays : 1;
}
