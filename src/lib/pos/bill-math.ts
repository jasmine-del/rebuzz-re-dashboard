import { Cart, BillTotals } from './types';

export function calculateBill(cart: Cart): BillTotals {
  const subtotalPaisa = cart.lines.reduce(
    (sum, line) => sum + (line.unitPricePaisa * line.qty),
    0
  );

  // A discount can never be negative or exceed the subtotal.
  const appliedDiscountPaisa = Math.min(
    Math.max(0, cart.discountPaisa),
    subtotalPaisa
  );

  const discountedBase = subtotalPaisa - appliedDiscountPaisa;
  const serviceChargePaisa = Math.round(discountedBase * 0.10);
  const vatPaisa = Math.round((discountedBase + serviceChargePaisa) * 0.13);
  const totalPaisa = discountedBase + serviceChargePaisa + vatPaisa;

  return {
    subtotalPaisa,
    discountPaisa: appliedDiscountPaisa,
    serviceChargePaisa,
    vatPaisa,
    totalPaisa,
  };
}

export function formatRupees(paisa: number): string {
  const sign = paisa < 0 ? '-' : '';
  const abs = Math.abs(paisa);
  const rupees = Math.floor(abs / 100);
  const remainder = abs % 100;
  const formattedRupees = new Intl.NumberFormat('en-IN').format(rupees);

  if (remainder !== 0) {
    return `${sign}Rs ${formattedRupees}.${remainder.toString().padStart(2, '0')}`;
  }
  return `${sign}Rs ${formattedRupees}`;
}
