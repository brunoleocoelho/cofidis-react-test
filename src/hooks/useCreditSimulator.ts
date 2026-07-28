import creditApi, { ILimits } from "@/api/creditApi";
import { SelectOption } from "@/components/ui/select";
import { useState, useEffect, useMemo } from "react";

/**
 * Hooks for managing the state of the credit simulator form, 
 * including the selected amount, number of months, and validation of the input values. 
 */
function useCreditSimulator(
  initiallimits?: ILimits
) {
  const [limits, setLimits] = useState<ILimits | null>(initiallimits ?? null);
  const [months, setMonths] = useState(3);
  const [value, setValue] = useState(0);

  useEffect(() => {
    const fetchLimits = async () => {
      const data = await creditApi.getLimits();
      setLimits(data)
      setValue(data.min)
    }

    fetchLimits();
  }, []);

  const monthly = useMemo(() => (value * 1.05) / months, [months, value]);

  const isValidValue = useMemo(() => {
    if (!limits) return true;
    return !(value > limits?.max || value < limits?.min);
  }, [value, limits]);


  const numericValue = Number(value)
  const minValue = limits?.min ?? 0
  const maxValue = limits?.max ?? 0
  const clampedValue = Number.isNaN(numericValue)
    ? minValue
    : Math.max(minValue, Math.min(maxValue, numericValue))

  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setValue(Number(event.target.value))
  }

  const currencyOptions: SelectOption[] = Array<SelectOption>(10)
    .fill({ value: 0, label: '0' })
    .map((_, index) => ({
      value: index + 3,
      label: String(index + 3)
    }));


  return {
    limits,
    value,
    clampedValue,
    isValidValue,
    monthly,
    months,
    currencyOptions,
    handleInputChange,
    setMonths,
  };
}

export default useCreditSimulator;