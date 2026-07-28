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
    clampedValue,
    isFetching,
    isValid,
    monthly,
    currencyOptions,
    setValue,
    getValues,
    errors,
  } = useCreditSimulator();

  return (
    <div className="flex flex-col items-center justify-center bg-background">
      <h1 className="mb-8 text-3xl font-bold text-foreground">Credit Simulator</h1>

      {!limits || isFetching ? (
        <Loading customText="Loading range..." />
      ) : (
        <form className="mx-auto max-w-xl space-y-6 rounded-3xl border border-border bg-card/80 p-8 shadow-xl"
        >
          <div className="grid gap-6 sm:grid-cols-[1fr_180px]">
            <div className="space-y-2 text-left">
              <p className="text-sm font-medium text-foreground">Selected amount</p>
              <Input
                type="text"
                aria-label="Selected amount"
                className="w-full"
                placeholder={`${limits.min} - ${limits.max} ${limits.currency.toUpperCase()}`}
                value={getValues("value")}
                onChange={(e) => setValue("value", Number(e.target.value), { shouldValidate: true })}
              />
              {errors.value?.message || !isValid ? (
                <p className="text-xs text-red-500">
                  {errors.value?.message ?? (!isValid && `Value must be between ${limits.min} and ${limits.max}.`)}
                </p>
              ) : (
                <p className="text-xs text-muted-foreground">
                  Type a value between {limits.min} and {limits.max}.
                </p>
              )}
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
              aria-label="Amount slider"
              value={getValues("value")}
              onChange={(e) => setValue("value", Number(e.target.value), { shouldValidate: true })}
            />
          </div>

          <div className="space-y-2 text-left">
            <p className="text-sm font-medium text-foreground">Months</p>
            <Select
              options={currencyOptions}
              value={getValues("months")}
              onChange={(e) => setValue("months", Number(e.target.value), { shouldValidate: true })}
            />
          </div>

          <div className="space-y-2 text-left text-[22px] font-semibold">
            Pagamento Mensal: {monthly?.toFixed(2)} {limits.currency.toUpperCase()}
          </div>
        </form>
      )}

    </div>
  )
}

export default CreditSimulatorPage;