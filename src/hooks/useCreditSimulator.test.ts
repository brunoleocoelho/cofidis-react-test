import { describe, expect, it, vi } from "vitest";
import { calculateMonthlyPayment } from "../utils/calculateMonthlyPayment";
import useCreditSimulator from "./useCreditSimulator";

vi.mock("./useCreditSimulator", () => ({
  default: vi.fn(() => ({
    monthly: 105,
    isValid: true,
  })),
}));

describe("calculateMonthlyPayment", () => {
  it("calls mocked useCreditSimulator hook", () => {
    const { monthly } = useCreditSimulator();

    expect(useCreditSimulator).toHaveBeenCalledTimes(1);
    expect(monthly).not.toBeUndefined();
  });

  it("calculates monthly payment when form values are valid", () => {
    const value = 1000;
    const months = 10;
    const isValid = true;

    const result = calculateMonthlyPayment(value, months, isValid);

    expect(result).toBe(105);
  });

  it("returns 0 when form is invalid", () => {
    const result = calculateMonthlyPayment(1050, 6, false);

    expect(result).toBe(0);
  });

  it("returns 0 when months is 0", () => {
    const result = calculateMonthlyPayment(1050, 0, true);

    expect(result).toBe(0);
  });
})
