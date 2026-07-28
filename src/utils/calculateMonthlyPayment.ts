export function calculateMonthlyPayment(
  value: number,
  months: number,
  isValid: boolean
): number {
  if (!months || !isValid) {
    return 0;
  }
  const INTEREST_RATE = 0.05; // 5% interest rate
  return (value * (1 + INTEREST_RATE)) / months;
}
