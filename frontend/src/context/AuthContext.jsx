import { createContext, useContext, useCallback } from "react"
import { useAuthStore } from "../store/authStore"
import { authApi } from "../api/auth"

const AuthContext = createContext(null)

function getInitials(name) {
  if (!name) return "?"
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase()
}

export function AuthProvider({ children }) {
  const token = useAuthStore((state) => state.token)
  const storeUser = useAuthStore((state) => state.user)
  const setCredentials = useAuthStore((state) => state.setCredentials)
  const logoutStore = useAuthStore((state) => state.logout)
  const updateStoreUser = useAuthStore((state) => state.updateUser)

  const login = useCallback(async ({ email, password }) => {
    const res = await authApi.login({ email, password })
    setCredentials(res.user, res.token.access_token)
    return res
  }, [setCredentials])

  const register = useCallback(async ({ name, email, password }) => {
    return await authApi.register({ name, email, password })
  }, [])

  const verifyOtp = useCallback(async ({ email, otp }) => {
    const res = await authApi.verifyOtp({ email, otp })
    setCredentials(res.user, res.token.access_token)
    return res
  }, [setCredentials])

  const updateUser = useCallback(async (patch) => {
    const res = await authApi.updateProfile(patch)
    updateStoreUser(res)
    return res
  }, [updateStoreUser])

  const logout = useCallback(() => {
    logoutStore()
  }, [logoutStore])

  const computedUser = storeUser
    ? {
        ...storeUser,
        initials: getInitials(storeUser.name),
      }
    : null

  return (
    <AuthContext.Provider
      value={{
        user: computedUser,
        isAuthenticated: !!token,
        login,
        register,
        verifyOtp,
        logout,
        updateUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error("useAuth must be used within AuthProvider")
  return ctx
}
