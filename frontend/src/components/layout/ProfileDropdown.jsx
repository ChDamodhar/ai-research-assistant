import { useState, useRef, useEffect } from "react"
import { Link, useNavigate } from "react-router-dom"
import { User, Settings, LogOut, ChevronDown } from "lucide-react"
import { useAuth } from "../../context/AuthContext.jsx"
import { cn } from "../../lib/cn.js"

export default function ProfileDropdown() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const [open, setOpen] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    const handler = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false)
    }
    document.addEventListener("mousedown", handler)
    return () => document.removeEventListener("mousedown", handler)
  }, [])

  if (!user) return null

  const handleSignOut = () => {
    logout()
    navigate("/")
    setOpen(false)
  }

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => setOpen((o) => !o)}
        className="flex items-center gap-2 rounded-[14px] border border-border bg-surface px-2 py-1.5 transition-colors duration-200 hover:bg-background-secondary"
        aria-expanded={open}
        aria-haspopup="menu"
      >
        <span className="grid h-8 w-8 place-items-center rounded-[12px] bg-primary text-xs font-semibold text-white">
          {user.initials}
        </span>
        <span className="hidden max-w-[120px] truncate text-sm font-medium text-text-primary sm:block">
          {user.name.split(" ")[0]}
        </span>
        <ChevronDown size={14} className={cn("text-text-secondary transition-transform", open && "rotate-180")} />
      </button>

      {open && (
        <div
          role="menu"
          className="absolute right-0 z-50 mt-2 w-52 overflow-hidden rounded-[16px] border border-border bg-surface py-1 shadow-sm"
        >
          <div className="border-b border-border px-4 py-3">
            <p className="truncate text-sm font-medium text-text-primary">{user.name}</p>
            <p className="truncate text-xs text-text-secondary">{user.email}</p>
          </div>
          {[
            { to: "/profile", label: "Profile", icon: User },
            { to: "/settings", label: "Settings", icon: Settings },
          ].map(({ to, label, icon: Icon }) => (
            <Link
              key={to}
              to={to}
              role="menuitem"
              onClick={() => setOpen(false)}
              className="flex items-center gap-2.5 px-4 py-2.5 text-sm text-text-secondary transition-colors hover:bg-background-secondary hover:text-text-primary"
            >
              <Icon size={16} /> {label}
            </Link>
          ))}
          <button
            role="menuitem"
            onClick={handleSignOut}
            className="flex w-full items-center gap-2.5 px-4 py-2.5 text-sm text-text-secondary transition-colors hover:bg-background-secondary hover:text-text-primary"
          >
            <LogOut size={16} /> Sign Out
          </button>
        </div>
      )}
    </div>
  )
}
