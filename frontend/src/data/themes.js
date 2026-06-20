export const themes = {
  "arctic-research": {
    id: "arctic-research",
    name: "Arctic Research",
    mode: "light",
    colors: {
      background: "#F5F7FA",
      backgroundSecondary: "#EEF2F7",
      surface: "#FFFFFF",
      card: "#FFFFFF",
      primary: "#4F46E5",
      secondary: "#3B82F6",
      accent: "#14B8A6",
      textPrimary: "#111827",
      textSecondary: "#6B7280",
      border: "#E5E7EB",
    },
  },
  "neural-glass": {
    id: "neural-glass",
    name: "Carbon Obsidian",
    mode: "dark",
    colors: {
      background: "#0B0B0C",
      backgroundSecondary: "#121214",
      surface: "#1A1A1E",
      card: "rgba(26,26,30,0.75)",
      primary: "#8B5CF6",
      secondary: "#D946EF",
      accent: "#10B981",
      textPrimary: "#F4F4F5",
      textSecondary: "#A1A1AA",
      border: "rgba(255,255,255,0.06)",
    },
  },
  "midnight-scholar": {
    id: "midnight-scholar",
    name: "Charcoal Bronze",
    mode: "dark",
    colors: {
      background: "#121111",
      backgroundSecondary: "#1A1919",
      surface: "#222121",
      card: "#222121",
      primary: "#F59E0B",
      secondary: "#E28A07",
      accent: "#EC4899",
      textPrimary: "#FAFAFA",
      textSecondary: "#A3A3A3",
      border: "#2E2D2D",
    },
  },
  "aurora-blue": {
    id: "aurora-blue",
    name: "Plum Dusk",
    mode: "dark",
    colors: {
      background: "#0F0A15",
      backgroundSecondary: "#160F20",
      surface: "#1D142A",
      card: "#1D142A",
      primary: "#C084FC",
      secondary: "#A855F7",
      accent: "#F43F5E",
      textPrimary: "#FDF8FF",
      textSecondary: "#C0B6CD",
      border: "#312444",
    },
  },
}

export const DEFAULT_THEME_ID = "arctic-research"

export const themeList = Object.values(themes)

export function applyTheme(themeId) {
  const theme = themes[themeId] || themes[DEFAULT_THEME_ID]
  const root = document.documentElement
  const { colors, mode } = theme

  root.style.setProperty("--theme-background", colors.background)
  root.style.setProperty("--theme-background-secondary", colors.backgroundSecondary)
  root.style.setProperty("--theme-surface", colors.surface)
  root.style.setProperty("--theme-card", colors.card)
  root.style.setProperty("--theme-primary", colors.primary)
  root.style.setProperty("--theme-secondary", colors.secondary)
  root.style.setProperty("--theme-accent", colors.accent)
  root.style.setProperty("--theme-text-primary", colors.textPrimary)
  root.style.setProperty("--theme-text-secondary", colors.textSecondary)
  root.style.setProperty("--theme-border", colors.border)

  root.dataset.theme = themeId
  root.classList.toggle("dark", mode === "dark")

  const meta = document.querySelector('meta[name="theme-color"]')
  if (meta) meta.setAttribute("content", colors.background)

  return theme
}
