import creditApi, { ILimits } from "@/api/creditApi"
import { useQuery } from "react-query"

/**
 * Hook responsible for fetching credit limits.
 */
function useFetchCreditSimulator(initialLimits?: ILimits) {
  const { data, ...query } = useQuery<ILimits>(
    ["credit-simulator-limits"],
    creditApi.getLimits,
    {
      initialData: initialLimits,
      staleTime: 60_000,
    }
  )

  return {
    limits: data ?? null,
    ...query,
  }
}

export default useFetchCreditSimulator
