import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import { Mail, Lock, Eye, EyeOff, ArrowRight } from "lucide-react"
import AuthLayout from "../../components/auth/AuthLayout.jsx"
import Input from "../../components/ui/Input.jsx"
import Button from "../../components/ui/Button.jsx"
import { useAuth } from "../../context/AuthContext.jsx"

import { toast } from "react-hot-toast"

export default function LoginPage() {
  const navigate = useNavigate()
  const { login } = useAuth()
  const [show, setShow] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    const form = new FormData(e.target)
    const email = form.get("email")
    const password = form.get("password")
    try {
      setLoading(true)
      await login({ email, password })
      toast.success("Welcome back!")
      navigate("/dashboard")
    } catch (error) {
      console.error(error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <AuthLayout title="Welcome back" subtitle="Sign in to continue your research.">
      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          id="email"
          name="email"
          label="Email"
          type="email"
          icon={Mail}
          placeholder="you@example.com"
          defaultValue="spandana@insight.ai"
          required
        />
        <div className="space-y-1.5">
          <div className="flex items-center justify-between">
            <label htmlFor="password" className="block text-sm font-medium text-text-secondary">
              Password
            </label>
            <Link to="/forgot-password" className="text-xs text-primary hover:underline">
              Forgot password?
            </Link>
          </div>
          <div className="relative">
            <Lock
              size={18}
              className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-text-secondary"
            />
            <input
              id="password"
              name="password"
              type={show ? "text" : "password"}
              placeholder="••••••••"
              defaultValue="password"
              required
              className="w-full rounded-[16px] border border-border bg-surface py-3 pl-11 pr-11 text-sm text-text-primary placeholder:text-text-secondary/60 transition-colors duration-200 focus:border-primary/60 focus:outline-none focus:ring-2 focus:ring-primary/20"
            />
            <button
              type="button"
              onClick={() => setShow((s) => !s)}
              className="absolute right-3.5 top-1/2 -translate-y-1/2 text-text-secondary hover:text-text-primary"
              aria-label={show ? "Hide password" : "Show password"}
            >
              {show ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>
        </div>

        <label className="flex items-center gap-2 text-sm text-text-secondary">
          <input type="checkbox" defaultChecked className="h-4 w-4 rounded border-border accent-primary" />
          Keep me signed in
        </label>

        <Button type="submit" size="lg" className="w-full" disabled={loading}>
          {loading ? "Signing in..." : <>Sign in <ArrowRight size={18} /></>}
        </Button>
      </form>

      <p className="mt-6 text-center text-sm text-text-secondary">
        Don&apos;t have an account?{" "}
        <Link to="/register" className="text-primary hover:underline">
          Create one
        </Link>
      </p>
    </AuthLayout>
  )
}
