import { Routes, Route } from "react-router-dom"
import { AnimatePresence } from "framer-motion"
import { useLocation } from "react-router-dom"

import LandingPage from "./pages/LandingPage.jsx"
import LoginPage from "./pages/auth/LoginPage.jsx"
import RegisterPage from "./pages/auth/RegisterPage.jsx"
import ForgotPasswordPage from "./pages/auth/ForgotPasswordPage.jsx"
import DashboardLayout from "./layouts/DashboardLayout.jsx"
import DashboardPage from "./pages/DashboardPage.jsx"
import WorkspacePage from "./pages/WorkspacePage.jsx"
import GlobalResearchPage from "./pages/GlobalResearchPage.jsx"
import SettingsPage from "./pages/SettingsPage.jsx"
import ProfilePage from "./pages/ProfilePage.jsx"
import NotFoundPage from "./pages/NotFoundPage.jsx"
import ProtectedRoute from "./components/ProtectedRoute.jsx"

export default function App() {
  const location = useLocation()
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/forgot-password" element={<ForgotPasswordPage />} />

        <Route element={<ProtectedRoute />}>
          <Route element={<DashboardLayout />}>
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path="/workspace" element={<WorkspacePage />} />
            <Route path="/workspace/:id" element={<WorkspacePage />} />
            <Route path="/global-research" element={<GlobalResearchPage />} />
            <Route path="/settings" element={<SettingsPage />} />
            <Route path="/profile" element={<ProfilePage />} />
          </Route>
        </Route>

        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </AnimatePresence>
  )
}
