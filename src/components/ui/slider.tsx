import * as React from "react"

import { cn } from "@/lib/utils"

const sliderClasses =
  "w-full cursor-pointer appearance-none bg-border h-2 rounded-full transition focus:outline-none focus:ring-2 focus:ring-primary/25 disabled:cursor-not-allowed disabled:opacity-50"

const trackClasses =
  "h-2 rounded-full bg-secondary/80"

const thumbClasses =
  "appearance-none h-5 w-5 rounded-full bg-primary shadow-sm ring-1 ring-border/60 transition hover:scale-110 focus:outline-none focus:ring-2 focus:ring-primary/60"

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
