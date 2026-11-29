import { FileText } from "lucide-react";
import { DATA } from "@/data/resume";
import { cn } from "@/lib/utils";

/**
 * Shared CV link. A shimmer sweep runs across the button so it reads as an
 * actionable highlight without changing the surrounding layout.
 */
export function ViewCvButton({ variant = "outline" }: { variant?: "outline" | "solid" }) {
  const solid = variant === "solid";

  return (
    <a
      href={DATA.cvUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "relative inline-flex items-center overflow-hidden text-sm font-medium transition-colors",
        solid
          ? "w-fit gap-2 rounded-xl bg-foreground px-4 py-2.5 text-background transition-opacity hover:opacity-90"
          : "h-9 gap-1.5 rounded-full border border-border bg-background px-3.5 hover:bg-muted",
      )}
    >
      <span
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute inset-0 animate-shimmer bg-[length:200%_100%]",
          solid
            ? "bg-linear-to-r from-transparent via-background/25 to-transparent"
            : "bg-linear-to-r from-transparent via-foreground/10 to-transparent",
        )}
      />
      <span className="relative z-10 inline-flex items-center gap-1.5">
        <FileText className="size-4" aria-hidden /> View CV
      </span>
    </a>
  );
}
