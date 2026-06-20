import { cn } from "../../lib/cn.js"

const variants = {
  primary: "bg-primary text-white font-semibold hover:opacity-90 shadow-sm",
  secondary: "glass text-text-primary hover:bg-background-secondary",
  ghost: "text-text-secondary hover:text-text-primary hover:bg-background-secondary",
  outline: "border border-border text-text-primary hover:bg-background-secondary",
  danger: "bg-red-500/90 text-white hover:bg-red-500",
}

const sizes = {
  sm: "px-3 py-1.5 text-sm rounded-[14px]",
  md: "px-5 py-2.5 text-sm rounded-[14px]",
  lg: "px-7 py-3.5 text-base rounded-[14px]",
  icon: "p-2.5 rounded-[14px]",
}

export default function Button({
  variant = "primary",
  size = "md",
  className = "",
  children,
  ...props
}) {
  return (
    <button
      className={cn(
        "inline-flex items-center justify-center gap-2 transition-all duration-200 ease-in-out active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50",
        variants[variant],
        sizes[size],
        className,
      )}
      {...props}
    >
      {children}
    </button>
  )
}
