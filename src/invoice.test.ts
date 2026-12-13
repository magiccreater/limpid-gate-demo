import { describe, expect, it } from "vitest";
import { formatInvoiceTotal } from "./invoice";

describe("formatInvoiceTotal", () => {
  it("formats subtotal without tax", () => {
    expect(
      formatInvoiceTotal([
        { description: "Pro plan", amountCents: 4900 },
        { description: "Extra seats", amountCents: 1500 },
      ]),
    ).toBe("USD 64.00");
  });

  it("applies tax rate and custom currency", () => {
    expect(
      formatInvoiceTotal([{ description: "Annual", amountCents: 10000 }], {
        taxRate: 0.15,
        currency: "NZD",
      }),
    ).toBe("NZD 115.00");
  });

  it("rejects out-of-range tax rates", () => {
    expect(() => formatInvoiceTotal([], { taxRate: -0.1 })).toThrow(RangeError);
    expect(() => formatInvoiceTotal([], { taxRate: 1.5 })).toThrow(RangeError);
  });
});
