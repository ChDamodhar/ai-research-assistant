import React from "react"
import ReactDOM from "react-dom/client"
import { BrowserRouter } from "react-router-dom"
import App from "./App.jsx"
import { ThemeProvider } from "./context/ThemeContext.jsx"
import { AuthProvider } from "./context/AuthContext.jsx"
import { PreferencesProvider } from "./context/PreferencesContext.jsx"
import { applyTheme, DEFAULT_THEME_ID } from "./data/themes.js"
import "./index.css"

import { Toaster } from "react-hot-toast"

applyTheme(
  (() => {
    try {
      return localStorage.getItem("insight-ai-theme") || DEFAULT_THEME_ID
    } catch {
      return DEFAULT_THEME_ID
    }
  })(),
)

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <ThemeProvider>
        <AuthProvider>
          <PreferencesProvider>
            <App />
            <Toaster
              position="top-right"
              toastOptions={{
                style: {
                  background: "var(--theme-surface)",
                  color: "var(--theme-text-primary)",
                  border: "1px solid var(--theme-border)",
                  borderRadius: "14px",
                  fontSize: "14px",
                },
                success: {
                  iconTheme: {
                    primary: "var(--theme-accent)",
                    secondary: "var(--theme-surface)",
                  },
                },
                error: {
                  iconTheme: {
                    primary: "#ef4444",
                    secondary: "var(--theme-surface)",
                  },
                },
              }}
            />
          </PreferencesProvider>
        </AuthProvider>
      </ThemeProvider>
    </BrowserRouter>
  </React.StrictMode>,
)
