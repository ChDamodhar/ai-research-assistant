import { Link } from "react-router-dom"
import { motion } from "framer-motion"
import { Brain, FileText, Quote, Network, Sparkles } from "lucide-react"
import Logo from "../ui/Logo.jsx"

export default function AuthLayout({ title, subtitle, children }) {
  return (
    <div className="flex min-h-screen bg-background">
      <div className="relative hidden w-1/2 overflow-hidden bg-background-secondary lg:block">
        <div className="absolute -left-20 top-1/4 h-80 w-80 rounded-full bg-primary opacity-[0.06] blur-3xl" />
        <div className="absolute -right-10 bottom-1/4 h-72 w-72 rounded-full bg-secondary opacity-[0.05] blur-3xl" />
        <div className="absolute right-1/4 top-10 h-60 w-60 rounded-full bg-accent opacity-[0.04] blur-3xl" />

        <div className="relative flex h-full flex-col justify-between p-12">
          <Link to="/">
            <Logo />
          </Link>

          <div className="relative mx-auto my-auto h-80 w-80">
            <motion.div
              animate={{ y: [0, -16, 0], rotate: [0, 2, 0] }}
              transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
              className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
            >
              <div className="grid h-28 w-28 place-items-center rounded-[20px] bg-primary shadow-sm">
                <Brain size={48} className="text-white" strokeWidth={2} />
              </div>
            </motion.div>

            {[
              { Icon: FileText, x: "5%", y: "10%", d: 0 },
              { Icon: Quote, x: "72%", y: "18%", d: 1 },
              { Icon: Network, x: "8%", y: "70%", d: 2 },
              { Icon: Sparkles, x: "75%", y: "72%", d: 1.5 },
            ].map(({ Icon, x, y, d }, i) => (
              <motion.div
                key={i}
                className="absolute grid h-14 w-14 place-items-center rounded-[16px] border border-border bg-surface"
                style={{ left: x, top: y }}
                animate={{ y: [0, -14, 0] }}
                transition={{ duration: 6 + i, delay: d, repeat: Infinity, ease: "easeInOut" }}
              >
                <Icon size={22} className="text-primary" />
              </motion.div>
            ))}

            <svg className="absolute inset-0 h-full w-full opacity-20" viewBox="0 0 100 100">
              {[
                [20, 22, 50, 50],
                [78, 26, 50, 50],
                [18, 76, 50, 50],
                [80, 78, 50, 50],
              ].map(([x1, y1, x2, y2], i) => (
                <line
                  key={i}
                  x1={x1}
                  y1={y1}
                  x2={x2}
                  y2={y2}
                  stroke="currentColor"
                  className="text-primary"
                  strokeWidth="0.3"
                  strokeDasharray="1 1"
                />
              ))}
            </svg>
          </div>

          <div>
            <h2 className="font-display text-2xl font-semibold tracking-tight text-balance text-text-primary">
              Turn any source into <span className="gradient-text">understanding</span>
            </h2>
            <p className="mt-2 max-w-sm text-sm leading-relaxed text-text-secondary">
              Join researchers using Insight AI to analyze documents and notes with source-backed answers.
            </p>
          </div>
        </div>
      </div>

      <div className="flex w-full items-center justify-center px-4 py-12 lg:w-1/2">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="w-full max-w-md"
        >
          <div className="mb-8 lg:hidden">
            <Link to="/">
              <Logo />
            </Link>
          </div>
          <div className="card-surface rounded-[20px] p-8">
            <h1 className="font-display text-2xl font-semibold tracking-tight">{title}</h1>
            <p className="mt-2 text-sm text-text-secondary">{subtitle}</p>
            <div className="mt-7">{children}</div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
