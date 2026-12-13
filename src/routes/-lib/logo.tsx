import { cn } from "@/lib/utils";

/** Four-point spark mark. Same shape as public/favicon.svg — keep them in sync. */
export function Logo({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      aria-hidden="true"
      className={cn("shrink-0 fill-current", className)}
    >
      <path d="M32 4c3 15 9 22 28 28-19 6-25 13-28 28-3-15-9-22-28-28 19-6 25-13 28-28z" />
    </svg>
  );
}
