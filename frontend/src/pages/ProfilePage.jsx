import { useState } from "react"
import { motion } from "framer-motion"
import { Camera, Mail, Save, Globe, Palette } from "lucide-react"
import Card from "../components/ui/Card.jsx"
import Button from "../components/ui/Button.jsx"
import Input from "../components/ui/Input.jsx"
import { languages } from "../data/mockData.js"
import { useAuth } from "../context/AuthContext.jsx"
import { useTheme } from "../context/ThemeContext.jsx"
import { usePreferences } from "../context/PreferencesContext.jsx"

export default function ProfilePage() {
  const { user, updateUser } = useAuth()
  const { theme } = useTheme()
  const { preferences } = usePreferences()

  const [form, setForm] = useState({
    name: user?.name || "",
    email: user?.email || "",
  })
  const [saved, setSaved] = useState(false)

  const update = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }))

  const handleSave = () => {
    updateUser(form)
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  const activeLanguage = languages.find((l) => l.code === preferences.language)

  return (
    <div className="mx-auto max-w-3xl px-4 py-8 lg:px-8">
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="font-display text-2xl font-semibold text-text-primary md:text-3xl">Profile</h1>
        <p className="mt-1 text-text-secondary">Manage your personal information and research identity.</p>
      </motion.div>

      <Card className="mt-6 p-6 md:p-8">
        <div className="flex flex-col items-center gap-6 sm:flex-row">
          <div className="relative">
            <div className="flex h-24 w-24 items-center justify-center rounded-[20px] bg-primary text-3xl font-semibold text-white">
              {form.name.charAt(0) || "?"}
            </div>
            <button
              className="absolute -bottom-2 -right-2 rounded-[12px] border border-border bg-surface p-2 text-text-primary transition-colors hover:bg-background-secondary"
              aria-label="Change avatar"
            >
              <Camera className="h-4 w-4" />
            </button>
          </div>
          <div className="text-center sm:text-left">
            <h2 className="font-display text-xl font-semibold text-text-primary">{form.name}</h2>
            <p className="mt-1 text-sm text-text-secondary">{form.email}</p>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="rounded-[16px] border border-border bg-background-secondary p-4">
            <div className="mb-2 flex items-center gap-2 text-text-secondary">
              <Globe size={14} /> <span className="text-xs font-medium uppercase tracking-wide">Language</span>
            </div>
            <p className="text-sm font-medium text-text-primary">
              {activeLanguage?.label} ({activeLanguage?.native})
            </p>
          </div>
          <div className="rounded-[16px] border border-border bg-background-secondary p-4">
            <div className="mb-2 flex items-center gap-2 text-text-secondary">
              <Palette size={14} /> <span className="text-xs font-medium uppercase tracking-wide">Active theme</span>
            </div>
            <p className="text-sm font-medium text-text-primary">{theme.name}</p>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
          <Input label="Full name" value={form.name} onChange={update("name")} />
          <Input label="Email" type="email" icon={Mail} value={form.email} onChange={update("email")} />
        </div>

        <div className="mt-6 flex items-center justify-end gap-3">
          {saved && <span className="text-sm text-accent">Changes saved</span>}
          <Button onClick={handleSave}>
            <Save className="h-4 w-4" /> Save changes
          </Button>
        </div>
      </Card>
    </div>
  )
}
