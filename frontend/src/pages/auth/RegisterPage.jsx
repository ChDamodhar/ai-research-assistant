import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import { Mail, Lock, User, Eye, EyeOff, ArrowRight, Check, ArrowLeft, MailCheck } from "lucide-react"
import AuthLayout from "../../components/auth/AuthLayout.jsx"
import Input from "../../components/ui/Input.jsx"
import Button from "../../components/ui/Button.jsx"
import { useAuth } from "../../context/AuthContext.jsx"
import { toast } from "react-hot-toast"

export default function RegisterPage() {
  const navigate = useNavigate()
  const { register, verifyOtp } = useAuth()
  const [show, setShow] = useState(false)
  const [step, setStep] = useState(1) // 1: Signup form, 2: OTP verification
  const [email, setEmail] = useState("")
  const [loading, setLoading] = useState(false)

  const handleSignupSubmit = async (e) => {
    e.preventDefault()
    const form = new FormData(e.target)
    const name = form.get("name")
    const formEmail = form.get("email")
    const password = form.get("password")

    try {
      setLoading(true)
      await register({ name, email: formEmail, password })
      setEmail(formEmail)
      toast.success("Registration successful! Please check your email for the OTP.")
      setStep(2)
    } catch (error) {
      console.error(error)
    } finally {
      setLoading(false)
    }
  }

  const handleOtpSubmit = async (e) => {
    e.preventDefault()
    const form = new FormData(e.target)
    const otp = form.get("otp")

    try {
      setLoading(true)
      await verifyOtp({ email, otp })
      toast.success("Email verified successfully! Welcome to InsightAI.")
      navigate("/dashboard")
    } catch (error) {
      console.error(error)
    } finally {
      setLoading(false)
    }
  }

  if (step === 2) {
    return (
      <AuthLayout title="Verify your email" subtitle={`We sent a 6-digit code to ${email}`}>
        <form onSubmit={handleOtpSubmit} className="space-y-4">
          <div className="flex flex-col items-center gap-4 py-2 text-center">
            <div className="grid h-16 w-16 place-items-center rounded-[20px] bg-primary/10">
              <MailCheck size={28} className="text-accent" />
            </div>
            <p className="text-xs text-text-secondary">
              A verification code has been sent. Please enter the code below to finalize your account registration.
            </p>
          </div>

          <Input
            id="otp"
            name="otp"
            label="Verification Code"
            type="text"
            placeholder="••••••"
            maxLength={6}
            required
            className="text-center text-xl font-mono tracking-[0.5em] pl-[0.5em]"
          />

          <Button type="submit" size="lg" className="w-full" disabled={loading}>
            {loading ? "Verifying..." : <>Verify & Continue <ArrowRight size={18} /></>}
          </Button>

          <button
            type="button"
            onClick={() => setStep(1)}
            className="flex w-full items-center justify-center gap-2 text-sm text-text-secondary hover:text-text-primary mt-2"
          >
            <ArrowLeft size={16} /> Go back to register
          </button>
        </form>
      </AuthLayout>
    )
  }

  return (
    <AuthLayout title="Create your account" subtitle="Start analyzing your research in minutes.">
      <form onSubmit={handleSignupSubmit} className="space-y-4">
        <Input
          id="name"
          name="name"
          label="Full name"
          type="text"
          icon={User}
          placeholder="Spandana"
          required
        />
        <Input
          id="email"
          name="email"
          label="Email"
          type="email"
          icon={Mail}
          placeholder="you@example.com"
          required
        />
        <div className="space-y-1.5">
          <label htmlFor="password" className="block text-sm font-medium text-text-secondary">
            Password
          </label>
          <div className="relative">
            <Lock
              size={18}
              className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-text-secondary"
            />
            <input
              id="password"
              name="password"
              type={show ? "text" : "password"}
              placeholder="Create a strong password"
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

        <label className="flex items-start gap-2 text-sm text-text-secondary">
          <input type="checkbox" required className="mt-0.5 h-4 w-4 rounded border-border accent-primary" />
          <span>
            I agree to the{" "}
            <a href="#" className="text-primary hover:underline">
              Terms
            </a>{" "}
            and{" "}
            <a href="#" className="text-primary hover:underline">
              Privacy Policy
            </a>
            .
          </span>
        </label>

        <Button type="submit" size="lg" className="w-full" disabled={loading}>
          {loading ? "Registering..." : <>Create account <ArrowRight size={18} /></>}
        </Button>
      </form>

      <ul className="mt-6 space-y-2">
        {["Free to get started", "No credit card required", "PDF, DOCX, TXT & raw text"].map((p) => (
          <li key={p} className="flex items-center gap-2 text-xs text-text-secondary">
            <Check size={14} className="text-accent" /> {p}
          </li>
        ))}
      </ul>

      <p className="mt-6 text-center text-sm text-text-secondary">
        Already have an account?{" "}
        <Link to="/login" className="text-primary hover:underline">
          Sign in
        </Link>
      </p>
    </AuthLayout>
  )
}
