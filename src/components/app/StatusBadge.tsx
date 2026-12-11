import { cn } from "@/lib/utils"
import type { AssetStatus } from "@/lib/types"

const styles: Record<AssetStatus | "draft" | "public", string> = {
  pending: "border-border bg-secondary text-foreground",
  ready: "border-success/30 bg-success/10 text-success",
  failed: "border-destructive/40 bg-destructive/10 text-destructive",
  draft: "border-border bg-transparent text-muted-foreground",
  public: "border-border bg-secondary text-foreground",
}

export function StatusBadge({ status, className }: { status: keyof typeof styles; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-md border px-2 py-0.5 text-xs font-medium",
        styles[status],
        className,
      )}
    >
      {(status === "pending" || status === "public") && (
        <span
          aria-hidden
          className={cn("size-1.5 rounded-full bg-rec", status === "pending" && "motion-safe:animate-pulse")}
        />
      )}
      {status}
    </span>
  )
}
