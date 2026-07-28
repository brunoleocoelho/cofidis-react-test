import * as yup from "yup"
import type { ILimits } from "@/api/creditApi"

export interface CreditSimulatorFormValues {
  value: number
  months: number
}

/**
 * Schema for validating the credit simulator form.
 */
export function creditSimulatorSchema(
  limits: Pick<ILimits, "min" | "max"> | null
): yup.ObjectSchema<CreditSimulatorFormValues> {
  const min = limits?.min ?? Number.MIN_SAFE_INTEGER;
  const max = limits?.max ?? Number.MAX_SAFE_INTEGER;

  return yup
    .object({
      value: yup
        .number()
        .required("Value is required")
        .min(min, `Value must be between ${min} and ${max}`)
        .max(max, `Value must be between ${min} and ${max}`)
        .typeError("Value must be a number"),
      months: yup
        .number()
        .required("Months is required")
        .min(3, "Months must be at least 3")
        .max(12, "Months must be at most 12")
        .typeError("Months must be a number"),
    })
    .required()
}

export default creditSimulatorSchema;
