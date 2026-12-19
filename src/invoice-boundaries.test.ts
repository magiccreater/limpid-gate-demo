import { expect, it } from "vitest";
import * as config from "./config";
import { formatInvoiceTotal } from "./index";

const items = [{ description: "Example", amountCents: 100 }];

it.each([Number.NaN, Infinity, -Infinity])("AC-241 rejects non-finite tax rate %s", (taxRate) => {
  expect(() => formatInvoiceTotal(items, { taxRate })).toThrow(RangeError);
});

it("AC-242 accepts both ends of the inclusive tax range", () => {
  expect(formatInvoiceTotal(items, { taxRate: 0 })).toBe("USD 1.00");
  expect(formatInvoiceTotal(items, { taxRate: 1 })).toBe("USD 2.00");
});

it("AC-243 exports only the default currency", () => {
  expect(Object.keys(config)).toEqual(["DEFAULT_CURRENCY"]);
  expect(config.DEFAULT_CURRENCY).toBe("USD");
});
