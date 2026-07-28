import { Input } from '@/components/ui/input';
import { Loading } from '@/components/ui/loading';
import { Select } from '@/components/ui/select';
import { Slider } from '@/components/ui/slider';
import useCreditSimulator from '@/hooks/useCreditSimulator';

/**
 * Page with credit simulator form, where user can input the amount 
 * and select the number of months to pay back the credit.
 */
function CreditSimulatorPage() {
  const {
    limits,
    value,
    clampedValue,
    isValidValue,
    monthly,
    months,
    currencyOptions,
    handleInputChange,
    setMonths,
  } = useCreditSimulator();

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background">
      <h1 className="mb-8 text-3xl font-bold text-foreground">Credit Simulator</h1>

      {!limits ? (
        <Loading loading={!limits} customText="Loading range..." />
      ) : (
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
      )}

    </div>
  )
}

export default CreditSimulatorPage;