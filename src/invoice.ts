import { DEFAULT_CURRENCY } from "./config";
import { type LineItem, sumCents } from "./index";

export interface FormatInvoiceOptions {
  taxRate?: number;
  currency?: string;
}

export function formatInvoiceTotal(
  items: readonly LineItem[],
  options: FormatInvoiceOptions = {},
): string {
  const taxRate = options.taxRate ?? 0;
  const currency = options.currency ?? DEFAULT_CURRENCY;
  if (!Number.isFinite(taxRate) || taxRate < 0 || taxRate > 1) {
    throw new RangeError("taxRate must be between 0 and 1");
  }
  const subtotal = sumCents(items);
  const totalCents = Math.round(subtotal * (1 + taxRate));
  const amount = (totalCents / 100).toFixed(2);
  return `${currency} ${amount}`;
}
