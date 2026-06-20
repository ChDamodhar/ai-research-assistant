import { cn } from "../../lib/cn.js"

export default function Card({ className = "", children, hover = false, ...props }) {
  return (
    <div
      className={cn(
        "card-surface rounded-[20px]",
        hover && "transition-all duration-200 ease-in-out hover:-translate-y-0.5",
        className,
      )}
      {...props}
    >
      {children}
    </div>
  )
}
