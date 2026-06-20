import { useState } from "react"
import { Link } from "react-router-dom"
import { Mail, ArrowRight, ArrowLeft, MailCheck } from "lucide-react"
import AuthLayout from "../../components/auth/AuthLayout.jsx"
import Input from "../../components/ui/Input.jsx"
import Button from "../../components/ui/Button.jsx"
import { authApi } from "../../api/auth"
import { toast } from "react-hot-toast"

export default function ForgotPasswordPage() {
  const [sent, setSent] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    const form = new FormData(e.target)
    const email = form.get("email")
    try {
      setLoading(true)
      await authApi.forgotPassword({ email })
      toast.success("Reset link sent to your email!")
      setSent(true)
    } catch (error) {
      console.error(error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <AuthLayout
      title={sent ? "Check your inbox" : "Reset your password"}
      subtitle={
        sent
          ? "We sent a reset link to your email address."
          : "Enter your email and we'll send you a reset link."
      }
    >
      {sent ? (
        <div className="space-y-6">
          <div className="flex flex-col items-center gap-4 py-4 text-center">
            <div className="grid h-16 w-16 place-items-center rounded-[20px] bg-primary/10">
              <MailCheck size={28} className="text-accent" />
            </div>
            <p className="text-sm text-text-secondary">
              A reset link is on its way. Follow the instructions in the email to set a new password.
            </p>
          </div>

          <Button variant="outline" size="lg" className="w-full" onClick={() => setSent(false)}>
            Use a different email
          </Button>
          <Link to="/login" className="flex items-center justify-center gap-2 text-sm text-primary hover:underline">
            <ArrowLeft size={16} /> Back to sign in
          </Link>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-5">
          <Input id="email" name="email" label="Email" type="email" icon={Mail} placeholder="you@example.com" required />
          <Button type="submit" size="lg" className="w-full" disabled={loading}>
            {loading ? "Sending..." : <>Send reset link <ArrowRight size={18} /></>}
          </Button>
          <Link to="/login" className="flex items-center justify-center gap-2 text-sm text-text-secondary hover:text-text-primary">
            <ArrowLeft size={16} /> Back to sign in
          </Link>
        </form>
      )}
    </AuthLayout>
  )
}
