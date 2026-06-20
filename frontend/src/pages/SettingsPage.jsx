import { motion } from "framer-motion"
import { Globe, Bell, Palette, Check, Type, Minimize2 } from "lucide-react"
import Card from "../components/ui/Card.jsx"
import { languages } from "../data/mockData.js"
import { useTheme } from "../context/ThemeContext.jsx"
import { usePreferences } from "../context/PreferencesContext.jsx"
import { cn } from "../lib/cn.js"

function Toggle({ enabled, onChange }) {
  return (
    <button
      onClick={() => onChange(!enabled)}
      className={cn(
        "flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full p-1 transition-colors duration-200 outline-none",
        enabled ? "bg-primary" : "bg-text-secondary/35",
      )}
      aria-pressed={enabled}
    >
      <span
        className={cn(
          "h-4 w-4 rounded-full bg-white shadow-sm transition-transform duration-200",
          enabled ? "translate-x-5" : "translate-x-0",
        )}
      />
    </button>
  )
}

export default function SettingsPage() {
  const { themeId, setThemeId, themes } = useTheme()
  const { preferences, setLanguage, setNotifications, setAppearance } = usePreferences()

  return (
    <div className="mx-auto max-w-3xl px-4 py-8 lg:px-8">
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
        <h1 className="font-display text-3xl font-semibold tracking-tight text-text-primary">Settings</h1>
        <p className="mt-1 text-text-secondary">Manage your preferences and notifications.</p>
      </motion.div>

      <Card className="mb-6 p-6">
        <div className="mb-4 flex items-center gap-3">
          <div className="grid h-10 w-10 place-items-center rounded-[16px] bg-primary/10">
            <Palette size={18} className="text-primary" />
          </div>
          <div>
            <h2 className="font-display text-lg font-semibold text-text-primary">Theme</h2>
            <p className="text-sm text-text-secondary">Choose a visual preset for your workspace</p>
          </div>
        </div>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {themes.map((t) => (
            <button
              key={t.id}
              onClick={() => setThemeId(t.id)}
              className={cn(
                "flex items-center gap-3 rounded-[16px] border p-4 text-left transition-colors duration-200",
                themeId === t.id
                  ? "border-primary/40 bg-primary/5"
                  : "border-border hover:bg-background-secondary",
              )}
            >
              <div className="flex gap-1">
                {[t.colors.primary, t.colors.secondary, t.colors.accent, t.colors.background].map((c, i) => (
                  <span key={i} className="h-6 w-6 rounded-full border border-border" style={{ background: c }} />
                ))}
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-medium text-text-primary">{t.name}</p>
                <p className="text-xs capitalize text-text-secondary">{t.mode} mode</p>
              </div>
              {themeId === t.id && (
                <span className="grid h-5 w-5 place-items-center rounded-md bg-primary">
                  <Check size={12} className="text-white" />
                </span>
              )}
            </button>
          ))}
        </div>
      </Card>

      <Card className="mb-6 p-6">
        <div className="mb-4 flex items-center gap-3">
          <div className="grid h-10 w-10 place-items-center rounded-[16px] bg-accent/10">
            <Globe size={18} className="text-accent" />
          </div>
          <div>
            <h2 className="font-display text-lg font-semibold text-text-primary">Language</h2>
            <p className="text-sm text-text-secondary">Choose your preferred interface language</p>
          </div>
        </div>
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
          {languages.map((l) => (
            <button
              key={l.code}
              onClick={() => setLanguage(l.code)}
              className={cn(
                "flex items-center justify-between rounded-[16px] border p-3.5 text-left transition-colors duration-200",
                preferences.language === l.code
                  ? "border-primary/40 bg-primary/5"
                  : "border-border hover:bg-background-secondary",
              )}
            >
              <div>
                <p className="text-sm font-medium text-text-primary">{l.label}</p>
                <p className="text-xs text-text-secondary">{l.native}</p>
              </div>
              {preferences.language === l.code && (
                <span className="grid h-5 w-5 place-items-center rounded-md bg-primary">
                  <Check size={12} className="text-white" />
                </span>
              )}
            </button>
          ))}
        </div>
      </Card>

      <Card className="mb-6 p-6">
        <div className="mb-4 flex items-center gap-3">
          <div className="grid h-10 w-10 place-items-center rounded-[16px] bg-secondary/10">
            <Bell size={18} className="text-secondary" />
          </div>
          <div>
            <h2 className="font-display text-lg font-semibold text-text-primary">Notifications</h2>
            <p className="text-sm text-text-secondary">Control what updates you receive</p>
          </div>
        </div>
        <div className="divide-y divide-border">
          {[
            { key: "email", label: "Email notifications", desc: "Receive updates by email" },
            { key: "reports", label: "Report ready", desc: "Notify when a report finishes generating" },
            { key: "activity", label: "Activity digest", desc: "Weekly summary of your research" },
            { key: "product", label: "Product updates", desc: "News about new Insight AI features" },
          ].map((n) => (
            <div key={n.key} className="flex items-center justify-between py-3.5">
              <div>
                <p className="text-sm font-medium text-text-primary">{n.label}</p>
                <p className="text-xs text-text-secondary">{n.desc}</p>
              </div>
              <Toggle
                enabled={preferences.notifications[n.key]}
                onChange={(v) =>
                  setNotifications({ ...preferences.notifications, [n.key]: v })
                }
              />
            </div>
          ))}
        </div>
      </Card>

      <Card className="p-6">
        <div className="mb-4 flex items-center gap-3">
          <div className="grid h-10 w-10 place-items-center rounded-[16px] bg-primary/10">
            <Type size={18} className="text-primary" />
          </div>
          <div>
            <h2 className="font-display text-lg font-semibold text-text-primary">Appearance</h2>
            <p className="text-sm text-text-secondary">Fine-tune how the workspace feels</p>
          </div>
        </div>
        <div className="divide-y divide-border">
          {[
            {
              key: "compactMode",
              label: "Compact mode",
              desc: "Reduce spacing in lists and panels",
              icon: Minimize2,
            },
            {
              key: "reducedMotion",
              label: "Reduce motion",
              desc: "Minimize animations and transitions",
              icon: Palette,
            },
          ].map((item) => (
            <div key={item.key} className="flex items-center justify-between py-3.5">
              <div className="flex items-center gap-3">
                <item.icon size={16} className="text-text-secondary" />
                <div>
                  <p className="text-sm font-medium text-text-primary">{item.label}</p>
                  <p className="text-xs text-text-secondary">{item.desc}</p>
                </div>
              </div>
              <Toggle
                enabled={preferences[item.key]}
                onChange={(v) => setAppearance({ [item.key]: v })}
              />
            </div>
          ))}
        </div>
      </Card>
    </div>
  )
}
