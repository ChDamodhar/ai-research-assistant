import { createContext, useContext, useEffect, useState } from "react"
import { applyTheme, DEFAULT_THEME_ID, themes } from "../data/themes.js"

const STORAGE_KEY = "insight-ai-theme"

const ThemeContext = createContext(null)

export function ThemeProvider({ children }) {
  const [themeId, setThemeIdState] = useState(() => {
    try {
      return localStorage.getItem(STORAGE_KEY) || DEFAULT_THEME_ID
    } catch {
      return DEFAULT_THEME_ID
    }
  })

  const theme = themes[themeId] || themes[DEFAULT_THEME_ID]

  useEffect(() => {
    applyTheme(themeId)
    try {
      localStorage.setItem(STORAGE_KEY, themeId)
    } catch {
      /* ignore */
    }
  }, [themeId])

  const setThemeId = (id) => {
    if (themes[id]) setThemeIdState(id)
  }

  return (
    <ThemeContext.Provider value={{ themeId, theme, setThemeId, themes: Object.values(themes) }}>
      {children}
    </ThemeContext.Provider>
  )
}

export function useTheme() {
  const ctx = useContext(ThemeContext)
  if (!ctx) throw new Error("useTheme must be used within ThemeProvider")
  return ctx
}
