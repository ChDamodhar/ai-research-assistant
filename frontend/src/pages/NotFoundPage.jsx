import { Link } from "react-router-dom"
import { motion } from "framer-motion"
import { Home, Compass } from "lucide-react"
import Button from "../components/ui/Button.jsx"
import Logo from "../components/ui/Logo.jsx"

export default function NotFoundPage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6 text-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="flex flex-col items-center"
      >
        <Logo />
        <div className="mt-10 font-heading text-7xl md:text-8xl font-bold gradient-text">404</div>
        <h1 className="mt-4 font-heading text-2xl font-semibold text-text-primary">Page not found</h1>
        <p className="mt-2 max-w-md text-text-secondary">
          The research path you followed doesn&apos;t exist. Let&apos;s get you back to where the insights are.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link to="/">
            <Button variant="outline">
              <Home className="h-4 w-4" /> Home
            </Button>
          </Link>
          <Link to="/dashboard">
            <Button>
              <Compass className="h-4 w-4" /> Go to dashboard
            </Button>
          </Link>
        </div>
      </motion.div>
    </div>
  )
}
