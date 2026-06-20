import { useState } from "react"
import { Outlet, NavLink, Link, useLocation } from "react-router-dom"
import { motion } from "framer-motion"
import {
  LayoutDashboard,
  NotebookPen,
  Settings,
  User,
  Search,
  Bell,
  Menu,
  X,
  Plus,
  Globe,
} from "lucide-react"
import Logo from "../components/ui/Logo.jsx"
import Button from "../components/ui/Button.jsx"
import ProfileDropdown from "../components/layout/ProfileDropdown.jsx"
import { useAuth } from "../context/AuthContext.jsx"
import { cn } from "../lib/cn.js"

const navItems = [
  { to: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { to: "/workspace", label: "Workspace", icon: NotebookPen },
  { to: "/global-research", label: "Global Research", icon: Globe },
  { to: "/settings", label: "Settings", icon: Settings },
  { to: "/profile", label: "Profile", icon: User },
]

function SidebarContent({ onNavigate }) {
  const { user } = useAuth()

  return (
    <div className="flex h-full flex-col gap-6 p-5">
      <Link to="/dashboard" onClick={onNavigate}>
        <Logo />
      </Link>

      <Link to="/workspace" onClick={onNavigate}>
        <Button size="md" className="w-full">
          <Plus size={18} /> New Notebook
        </Button>
      </Link>

      <nav className="flex flex-1 flex-col gap-1">
        {navItems.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            onClick={onNavigate}
            className={({ isActive }) =>
              cn(
                "flex items-center gap-3 rounded-[16px] px-4 py-3 text-sm font-medium transition-colors duration-200",
                isActive
                  ? "bg-primary/10 text-primary"
                  : "text-text-secondary hover:bg-background-secondary hover:text-text-primary",
              )
            }
          >
            <Icon size={18} />
            {label}
          </NavLink>
        ))}
      </nav>

      {user && (
        <div className="rounded-[20px] border border-border bg-surface p-4">
          <div className="flex items-center gap-3">
            <div className="grid h-10 w-10 place-items-center rounded-[14px] bg-primary text-sm font-semibold text-white">
              {user.initials}
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium text-text-primary">{user.name}</p>
              <p className="truncate text-xs text-text-secondary">Research workspace</p>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default function DashboardLayout() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const location = useLocation()
  const { user } = useAuth()
  const isWorkspace = location.pathname.startsWith("/workspace")

  return (
    <div className="flex h-screen overflow-hidden bg-background">
      <aside className="hidden w-64 shrink-0 border-r border-border bg-background-secondary lg:block">
        <SidebarContent />
      </aside>

      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="absolute inset-0 bg-black/40 backdrop-blur-sm"
            onClick={() => setMobileOpen(false)}
          />
          <motion.aside
            initial={{ x: -300 }}
            animate={{ x: 0 }}
            className="absolute left-0 top-0 h-full w-72 border-r border-border bg-background-secondary"
          >
            <div className="flex justify-end p-3">
              <button
                onClick={() => setMobileOpen(false)}
                className="rounded-[14px] p-2 text-text-secondary"
                aria-label="Close menu"
              >
                <X size={20} />
              </button>
            </div>
            <SidebarContent onNavigate={() => setMobileOpen(false)} />
          </motion.aside>
        </div>
      )}

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex items-center gap-3 border-b border-border bg-surface px-4 py-3 lg:px-6">
          <button
            className="rounded-[14px] p-2 text-text-secondary hover:text-text-primary lg:hidden"
            onClick={() => setMobileOpen(true)}
            aria-label="Open menu"
          >
            <Menu size={20} />
          </button>

          <div className="relative hidden flex-1 sm:block">
            <Search
              size={18}
              className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-text-secondary"
            />
            <input
              placeholder="Search notebooks, sources, and reports..."
              className="w-full max-w-md rounded-[16px] border border-border bg-background py-2.5 pl-11 pr-4 text-sm text-text-primary placeholder:text-text-secondary/60 focus:border-primary/60 focus:outline-none"
            />
          </div>

          <div className="ml-auto flex items-center gap-2">
            {user && (
              <span className="hidden text-sm text-text-secondary md:block">
                {user.name.split(" ")[0]}
              </span>
            )}
            <button
              className="relative grid h-10 w-10 place-items-center rounded-[14px] border border-border text-text-secondary transition-colors hover:text-text-primary"
              aria-label="Notifications"
            >
              <Bell size={18} />
              <span className="absolute right-2.5 top-2.5 h-2 w-2 rounded-full bg-accent" />
            </button>
            <ProfileDropdown />
          </div>
        </header>

        <main className={cn("flex-1 overflow-hidden", !isWorkspace && "overflow-y-auto")}>
          <Outlet />
        </main>
      </div>
    </div>
  )
}
