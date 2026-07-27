import * as React from "react"

import { cn } from "@/lib/utils"

const sliderClasses =
  "w-full cursor-pointer appearance-none bg-border h-2 rounded-full transition focus:outline-none focus:ring-2 focus:ring-primary/25 disabled:cursor-not-allowed disabled:opacity-50"

const Slider = React.forwardRef<
  HTMLInputElement,
  React.InputHTMLAttributes<HTMLInputElement>
>(({ className, ...props }, ref) => {
  return (
    <input
      ref={ref}
      type="range"
      className={cn(sliderClasses, className)}
      {...props}
    />
  )
})

Slider.displayName = "Slider"

export { Slider }
