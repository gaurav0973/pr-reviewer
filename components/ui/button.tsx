import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { Slot } from "radix-ui"

import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "group/button inline-flex shrink-0 items-center justify-center rounded-none border border-transparent text-xs font-semibold tracking-wider uppercase whitespace-nowrap transition-all duration-150 outline-none select-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent active:translate-y-px disabled:pointer-events-none disabled:opacity-40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default:
          "bg-accent text-accent-foreground border-accent hover:bg-accent/90 hover:border-accent/90",
        outline:
          "border-border bg-transparent text-foreground hover:bg-foreground hover:text-background hover:border-foreground",
        secondary:
          "border-border bg-muted text-foreground hover:bg-foreground hover:text-background hover:border-foreground",
        ghost:
          "border-transparent bg-transparent text-muted-foreground hover:text-foreground hover:bg-muted/50",
        destructive:
          "border-destructive/40 bg-destructive/10 text-destructive hover:bg-destructive hover:text-white",
        link:
          "border-transparent bg-transparent text-accent p-0 lowercase font-normal tracking-normal underline-offset-4 hover:underline",
        accent:
          "bg-accent text-accent-foreground border-accent hover:bg-white hover:text-black hover:border-white",
      },
      size: {
        default: "h-10 gap-2 px-5",
        xs: "h-6 gap-1 px-2 text-[10px]",
        sm: "h-8 gap-1.5 px-3 text-[11px]",
        lg: "h-12 gap-2.5 px-7 text-sm tracking-widest",
        icon: "size-10 p-0",
        "icon-xs": "size-6 p-0 [&_svg:not([class*='size-'])]:size-3",
        "icon-sm": "size-8 p-0",
        "icon-lg": "size-12 p-0",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

function Button({
  className,
  variant = "default",
  size = "default",
  asChild = false,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean
  }) {
  const Comp = asChild ? Slot.Root : "button"

  return (
    <Comp
      data-slot="button"
      data-variant={variant}
      data-size={size}
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
}

export { Button, buttonVariants }

