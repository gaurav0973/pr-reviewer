import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { Slot } from "radix-ui"

import { cn } from "@/lib/utils"

const badgeVariants = cva(
  "group/badge inline-flex h-5 w-fit shrink-0 items-center justify-center gap-1.5 rounded border px-2 py-0.5 text-[11px] font-medium whitespace-nowrap transition-colors select-none [&>svg]:pointer-events-none [&>svg]:size-3!",
  {
    variants: {
      variant: {
        default: "border-border text-foreground",
        secondary: "border-border text-muted-foreground",
        destructive: "border-red-600/30 text-red-700 dark:border-red-400/30 dark:text-red-400",
        outline: "border-border text-muted-foreground",
        ghost: "border-transparent text-muted-foreground",
        accent: "border-card-edge-hover text-highlight",
        success: "border-green-600/30 text-green-700 dark:border-green-400/30 dark:text-green-400",
        warning: "border-yellow-600/30 text-yellow-700 dark:border-yellow-400/30 dark:text-yellow-400",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

function Badge({
  className,
  variant = "default",
  asChild = false,
  ...props
}: React.ComponentProps<"span"> &
  VariantProps<typeof badgeVariants> & { asChild?: boolean }) {
  const Comp = asChild ? Slot.Root : "span"

  return (
    <Comp
      data-slot="badge"
      data-variant={variant}
      className={cn(badgeVariants({ variant }), className)}
      {...props}
    />
  )
}

export { Badge, badgeVariants }
