import { cn } from "../../lib/cn.js"

export default function Input({ label, icon: Icon, className = "", id, ...props }) {
  return (
    <div className="space-y-1.5">
      {label && (
        <label htmlFor={id} className="block text-sm font-medium text-text-secondary">
          {label}
        </label>
      )}
      <div className="relative">
        {Icon && (
          <Icon
            size={18}
            className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-text-secondary"
          />
        )}
        <input
          id={id}
          className={cn(
            "w-full rounded-[16px] border border-border bg-surface py-3 text-sm text-text-primary transition-colors duration-200 ease-in-out placeholder:text-text-secondary/60 focus:border-primary/60 focus:outline-none focus:ring-2 focus:ring-primary/20",
            Icon ? "pl-11 pr-4" : "px-4",
            className,
          )}
          {...props}
        />
      </div>
    </div>
  )
}
