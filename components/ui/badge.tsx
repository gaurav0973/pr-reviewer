import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { Slot } from "radix-ui"

import { cn } from "@/lib/utils"

const badgeVariants = cva(
  "group/badge inline-flex h-5 w-fit shrink-0 items-center justify-center gap-1.5 rounded-none border px-2 py-0.5 text-[10px] font-mono font-medium uppercase tracking-wider whitespace-nowrap transition-colors select-none [&>svg]:pointer-events-none [&>svg]:size-3!",
  {
    variants: {
      variant: {
        default:
          "border-accent bg-accent text-accent-foreground",
        secondary:
          "border-border bg-muted text-foreground",
        destructive:
          "border-destructive/50 bg-destructive/15 text-destructive",
        outline:
          "border-border bg-transparent text-muted-foreground",
        ghost:
          "border-transparent bg-transparent text-muted-foreground",
        accent:
          "border-accent/40 bg-accent/10 text-accent",
        success:
          "border-green-500/40 bg-green-500/10 text-green-400",
        warning:
          "border-amber-500/40 bg-amber-500/10 text-amber-400",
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
