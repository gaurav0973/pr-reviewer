import { cn } from "@/lib/utils";

/** The one content column every dashboard page sits in. */
export function PageBody({ className, ...props }: React.ComponentProps<"div">) {
  return <div className={cn("mx-auto flex w-full max-w-6xl flex-col gap-8 p-6 sm:p-10", className)} {...props} />;
}
