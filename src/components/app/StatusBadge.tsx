import { cn } from "@/lib/utils"
import type { AssetStatus } from "@/lib/types"

const styles: Record<AssetStatus | "draft" | "public", string> = {
  pending: "bg-[#3a2a12] text-[#ffb35c]",
  ready: "bg-[#183526] text-[#02d95c]",
  failed: "bg-[#3b1518] text-[#ff7a7f]",
  draft: "bg-[#252529] text-[#a3a3a3]",
  public: "bg-[#421e32] text-[#fd9fcb]",
}

export function StatusBadge({ status, className }: { status: keyof typeof styles; className?: string }) {
  return (
    <span className={cn("inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium", styles[status], className)}>
      {status}
    </span>
  )
}
