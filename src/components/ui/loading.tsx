import * as React from "react"
import { Slot } from "@radix-ui/react-slot"

import { cn } from "@/lib/utils"

interface LoadingProps extends React.HTMLAttributes<HTMLDivElement> {
  loading?: boolean
  customText?: string
  asChild?: boolean
}

function Loading({
  loading = true,
  customText = "Loading...",
  asChild = false,
  className,
  ...props
}: LoadingProps) {
  if (!loading) {
    return null
  }

  const Comp = asChild ? Slot : "div"

  return (
    <Comp
      data-slot="loading"
      role="status"
      aria-live="polite"
      className={cn("inline-flex items-center gap-2 text-sm text-muted-foreground", className)}
      {...props}
    >
      <svg
        aria-hidden="true"
        className="size-4 animate-spin text-foreground/70"
        viewBox="0 0 24 24"
        fill="none"
      >
        <circle
          className="opacity-25"
          cx="12"
          cy="12"
          r="10"
          stroke="currentColor"
          strokeWidth="4"
        />
        <path
          className="opacity-75"
          fill="currentColor"
          d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
        />
      </svg>
      <span>{customText}</span>
    </Comp>
  )
}

export { Loading }
