export interface LineItem {
  description: string;
  amountCents: number;
}

export function sumCents(items: readonly LineItem[]): number {
  return items.reduce((acc, item) => acc + item.amountCents, 0);
}

export { formatInvoiceTotal, type FormatInvoiceOptions } from "./invoice";
