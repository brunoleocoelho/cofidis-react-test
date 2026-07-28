import creditApi, { ILimits } from "@/api/creditApi";
import { SelectOption } from "@/components/ui/select";
import { useState, useEffect, useMemo } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import {
  creditSimulatorSchema,
  CreditSimulatorFormValues,
} from "@/schemas/creditSimulatorSchema";

/**
 * Hooks for managing the state of the credit simulator form, 
 * including the selected value, number of months, and validation of the input values. 
 */
function useCreditSimulator(
  initiallimits?: ILimits
) {
  const [limits, setLimits] = useState<ILimits | null>(initiallimits ?? null);
  const schema = useMemo(() => creditSimulatorSchema(limits), [limits]);

  const {
    watch,
    setValue,
    getValues,
    formState: { errors, isValid, defaultValues },
  } = useForm<CreditSimulatorFormValues>({
    resolver: yupResolver(schema),
    mode: "onChange",
    defaultValues: {
      value: 0,
      months: 3,
    },
  });

  useEffect(() => {
    const fetchLimits = async () => {
      const data = await creditApi.getLimits();
      setLimits(data)
      setValue("value", data.min, { shouldValidate: true });
    }

    fetchLimits();
  }, [setValue]);

  const value = watch("value") ?? 0;
  const months = watch("months") ?? 3;

  const monthly = useMemo(() => {
    if (!months || !isValid) return 0;
    return (value * 1.05) / months;
  }, [months, value, isValid]);

  const clampedValue = useMemo(() => {
    const numericValue = Number(value);
    const minValue = limits?.min ?? 0
    const maxValue = limits?.max ?? 0
    return Number.isNaN(numericValue)
      ? minValue
      : Math.max(minValue, Math.min(maxValue, numericValue))
  }, [value, limits]);

  const currencyOptions: SelectOption[] = Array<SelectOption>(10)
    .fill({ value: 0, label: '0' })
    .map((_, index) => ({
      value: index + 3,
      label: String(index + 3)
    }));

  return {
    limits,
    clampedValue,
    monthly,
    currencyOptions,
    errors,
    isValid,
    setValue,
    getValues,
    watch,
    defaultValues
  };
}

export default useCreditSimulator;