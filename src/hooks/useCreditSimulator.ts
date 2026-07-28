import { ILimits } from "@/api/creditApi";
import { SelectOption } from "@/components/ui/select";
import { useEffect, useMemo } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import useFetchCreditSimulator from "@/hooks/useFetchCreditSimulator";
import { calculateMonthlyPayment } from "@/utils/calculateMonthlyPayment";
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
  const { limits, isFetching, isFetched } = useFetchCreditSimulator(initiallimits);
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

  const value = watch("value") ?? 0;
  const months = watch("months") ?? 3;

  useEffect(() => {
    if (!limits) return;
    setValue("value", limits.min, { shouldValidate: true });
  }, [limits, setValue]);
  
  // Load values from localStorage on initial render
  useEffect(() => {
    if (!isFetched) return;
    if (!limits) return;

    const localStorageValue = localStorage.getItem("creditSimulator");
    if (!localStorageValue) return;
    
    const { value, months} = JSON.parse(localStorageValue) as CreditSimulatorFormValues;

    if (value >= limits?.min && value <= limits?.max) {
      setValue("value", value, { shouldValidate: true });
    }
    if (months >= 3 && months <= 12) {
      setValue("months", months, { shouldValidate: true });
    }
  }, [limits, isFetched, setValue]);

  useEffect(() => {
    if (isValid && !isFetching) {
      localStorage.setItem("creditSimulator", JSON.stringify({ value, months }));
    }
  }, [value, months, isValid, isFetching]);

  const monthly = useMemo(() => (
    calculateMonthlyPayment(value, months, isValid)
  ), [months, value, isValid]);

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
    isFetching,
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