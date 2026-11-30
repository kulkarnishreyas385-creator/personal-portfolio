import { cn } from "@/lib/cn";
import type { DomainReadiness } from "@/types/portfolio";

const statusStyleMap: Record<DomainReadiness, string> = {
  "Practical Experience":
    "border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300",
  "Foundational Knowledge":
    "border-sky-500/30 bg-sky-500/10 text-sky-700 dark:text-sky-300",
  "Currently Exploring":
    "border-violet-500/30 bg-violet-500/10 text-violet-700 dark:text-violet-300",
  "Currently Learning":
    "border-amber-500/30 bg-amber-500/10 text-amber-700 dark:text-amber-300",
};

export function ReadinessBadge({
  status,
  className,
}: {
  status: DomainReadiness;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "font-mono-label inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-medium whitespace-nowrap",
        statusStyleMap[status],
        className
      )}
    >
      {status}
    </span>
  );
}
