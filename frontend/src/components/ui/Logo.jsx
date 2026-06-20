import { Brain } from "lucide-react"
import { cn } from "../../lib/cn.js"

export default function Logo({ className = "", showText = true, size = "md" }) {
  const dim = size === "sm" ? "h-8 w-8" : "h-10 w-10"
  const icon = size === "sm" ? 18 : 22
  return (
    <div className={cn("flex items-center gap-2.5", className)}>
      <div
        className={cn(
          "grid place-items-center rounded-[14px] bg-primary shadow-sm",
          dim,
        )}
      >
        <Brain size={icon} className="text-white" strokeWidth={2.4} />
      </div>
      {showText && (
        <span className="font-display text-lg font-semibold tracking-tight text-text-primary">
          Insight<span className="gradient-text"> AI</span>
        </span>
      )}
    </div>
  )
}
