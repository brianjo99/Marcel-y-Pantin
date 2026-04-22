import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

const badgeVariants = cva(
  "inline-flex items-center gap-1 px-2.5 py-0.5 text-xs font-semibold tracking-wider uppercase transition-colors",
  {
    variants: {
      variant: {
        blue: "bg-brand-blue/15 text-brand-blue border border-brand-blue/30",
        gold: "bg-amber-500/15 text-amber-400 border border-amber-500/30",
        red: "bg-red-500/15 text-red-400 border border-red-500/30",
        silver: "bg-white/10 text-brand-silver border border-white/20",
        green: "bg-emerald-500/15 text-emerald-400 border border-emerald-500/30",
      },
    },
    defaultVariants: {
      variant: "blue",
    },
  }
)

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props} />
  )
}

export { Badge, badgeVariants }
