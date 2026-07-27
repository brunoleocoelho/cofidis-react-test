import './App.css'
import { useCallback, useState, useEffect, useMemo } from 'react'

import { Input } from '@/components/ui/input'
import { Select, type SelectOption } from '@/components/ui/select'
import { Slider } from '@/components/ui/slider'

interface ILimits {
  min: number
  max: number
  currency: string
}

function App() {
  const [limits, setLimits] = useState<ILimits | null>(null)
  const [months, setMonths] = useState(3);
  const [value, setValue] = useState(0);

  useEffect(() => {
    const fetchLimits = async () => {
      const resp = await fetch('http://localhost:3001/limits')
      const data = await resp.json()
      setLimits(data)
      setValue(data.min)
    }

    fetchLimits();
  }, []);

  const monthly = useMemo(() => {
    return (value * 1.05) / months;
  }, [months, value]);

  const isValidValue = useMemo(() => {
    if (!limits) return true;
    return !(value > limits?.max || value < limits?.min);
  }, [value, limits]);

  if (!limits) {
    return <div className="text-center text-sm text-muted-foreground">Loading range…</div>
  }

  const numericValue = Number(value)
  const clampedValue = Number.isNaN(numericValue)
    ? limits.min
    : Math.max(limits.min, Math.min(limits.max, numericValue))

  function handleInputChange(event: React.ChangeEvent<HTMLInputElement>) {
    setValue(Number(event.target.value))
  }

  const currencyOptions: SelectOption[] = Array<SelectOption>(10)
    .fill({ value: 3, label: '3' })
    .map((_, index) => ({
      value: index + 3,
      label: String(index + 3)
    }));

  return (
    <div className="mx-auto max-w-xl space-y-6 rounded-3xl border border-border bg-card/80 p-8 shadow-xl">
      <div className="grid gap-6 sm:grid-cols-[1fr_180px]">
        <div className="space-y-2 text-left">
          <p className="text-sm font-medium text-foreground">Selected amount</p>
          <Input
            type="text"
            value={value}
            onChange={handleInputChange}
            aria-label="Selected amount"
            className="w-full"
            placeholder={`${limits.min} - ${limits.max} ${limits.currency.toUpperCase()}`}
          />
          <p className="text-xs text-muted-foreground color-red-500">
            {!isValidValue && `Value must be between ${limits.min} and ${limits.max}.`}
          </p>
          <p className="text-xs text-muted-foreground">
            Type a value between {limits.min} and {limits.max}.
          </p>
        </div>
      </div>

      <div className="space-y-3 text-left">
        <div className="flex items-center justify-between gap-4">
          <p className="text-sm font-medium text-foreground">Range slider</p>
          <span className="text-sm text-muted-foreground">
            {clampedValue} {limits.currency.toUpperCase()}
          </span>
        </div>
        <Slider
          min={limits.min}
          max={limits.max}
          value={String(clampedValue)}
          onChange={handleInputChange}
          aria-label="Amount slider"
        />
      </div>
      
      <div className="space-y-2 text-left">
        <p className="text-sm font-medium text-foreground">Currency</p>
        <Select
          options={currencyOptions}
          value={months}
          onChange={(event) => {
            setMonths(event.target.value as unknown as number)
          }}
        />
      </div>
      
      <div className="space-y-2 text-left">
        Pagamento Mensal: {monthly?.toFixed(2)} {limits.currency.toUpperCase()}
      </div>
    </div>
  )
}

export default App
