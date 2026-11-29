import { cn } from "@/lib/utils";

/** Shimmering placeholder that reserves the same space as the content it replaces. */
export function Skeleton({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "animate-shimmer rounded-md bg-linear-to-r from-muted/70 via-muted-foreground/15 to-muted/70 bg-[length:200%_100%]",
        className,
      )}
      {...props}
    />
  );
}
