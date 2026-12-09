import { describe, expect, it } from "vitest";
import { sumCents } from "./index";

describe("sumCents", () => {
  it("sums line item amounts in cents", () => {
    expect(
      sumCents([
        { description: "Hosting", amountCents: 1500 },
        { description: "Support", amountCents: 2500 },
      ]),
    ).toBe(4000);
  });

  it("returns 0 for empty items", () => {
    expect(sumCents([])).toBe(0);
  });
});
