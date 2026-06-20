import { createContext, useContext, useState, useCallback } from "react"

const STORAGE_KEY = "insight-ai-preferences"

const defaults = {
  language: "en",
  notifications: {
    email: true,
    reports: true,
    activity: false,
    product: true,
  },
  compactMode: false,
  reducedMotion: false,
}

function loadPreferences() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? { ...defaults, ...JSON.parse(raw) } : defaults
  } catch {
    return defaults
  }
}

const PreferencesContext = createContext(null)

export function PreferencesProvider({ children }) {
  const [preferences, setPreferencesState] = useState(loadPreferences)

  const persist = useCallback((updater) => {
    setPreferencesState((prev) => {
      const next = typeof updater === "function" ? updater(prev) : updater
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
      return next
    })
  }, [])

  const setLanguage = useCallback((language) => {
    persist((prev) => ({ ...prev, language }))
  }, [persist])

  const setNotifications = useCallback((notifications) => {
    persist((prev) => ({ ...prev, notifications }))
  }, [persist])

  const setAppearance = useCallback((patch) => {
    persist((prev) => ({ ...prev, ...patch }))
  }, [persist])

  return (
    <PreferencesContext.Provider
      value={{ preferences, setLanguage, setNotifications, setAppearance }}
    >
      {children}
    </PreferencesContext.Provider>
  )
}

export function usePreferences() {
  const ctx = useContext(PreferencesContext)
  if (!ctx) throw new Error("usePreferences must be used within PreferencesProvider")
  return ctx
}
