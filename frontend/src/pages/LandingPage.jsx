import { Link } from "react-router-dom"
import { motion } from "framer-motion"
import {
  ArrowRight,
  Play,
  Upload,
  Sparkles,
  Quote,
  Wrench,
  ShieldCheck,
  FileStack,
  Github,
  Twitter,
  Linkedin,
} from "lucide-react"
import LandingNav from "../components/landing/LandingNav.jsx"
import AnimatedBackground from "../components/landing/AnimatedBackground.jsx"
import FeatureSection from "../components/landing/FeatureSection.jsx"
import Button from "../components/ui/Button.jsx"
import Logo from "../components/ui/Logo.jsx"
import {
  UploadVisual,
  InsightVisual,
  CitationVisual,
  ToolsVisual,
  SecurityVisual,
} from "../components/landing/featureVisuals.jsx"

const features = [
  {
    tag: "Sources",
    icon: Upload,
    title: "Upload your sources",
    desc: "Bring PDFs, Word documents, plain text, and pasted notes into one focused research workspace.",
    points: ["PDF, DOCX, TXT & raw text", "Drag and drop or paste", "Organize into collections"],
    visual: <UploadVisual />,
  },
  {
    tag: "Understanding",
    icon: Sparkles,
    title: "Instant insights",
    desc: "Insight AI reads across all your material and surfaces key themes, findings, and open questions in seconds.",
    points: ["Cross-source synthesis", "Key theme extraction", "Highlighted gaps and contradictions"],
    visual: <InsightVisual />,
  },
  {
    tag: "Trust",
    icon: Quote,
    title: "Source-backed answers",
    desc: "Every answer is grounded in your documents with inline citations you can click to jump to the original passage.",
    points: ["Inline citation chips", "Page-level references", "Zero hallucinated facts"],
    visual: <CitationVisual />,
  },
  {
    tag: "Toolkit",
    icon: Wrench,
    title: "Research tools",
    desc: "Generate summaries, mind maps, quizzes, flashcards, and reports from your sources in one click.",
    points: ["Summary & citations", "Study and reporting modes", "Export-ready outputs"],
    visual: <ToolsVisual />,
  },
  {
    tag: "Security",
    icon: ShieldCheck,
    title: "Privacy and security",
    desc: "Your sources stay yours. Everything is private to your workspace and never used to train models.",
    points: ["Private by default", "Local-first mock demo", "Never used for training"],
    visual: <SecurityVisual />,
  },
]

export default function LandingPage() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="relative min-h-screen overflow-hidden bg-background"
    >
      <LandingNav />

      <section className="relative px-4 pt-36 pb-24 md:pt-44 md:pb-32">
        <AnimatedBackground />
        <div className="relative mx-auto max-w-4xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-surface px-4 py-1.5"
          >
            <Sparkles size={14} className="text-accent" />
            <span className="text-xs font-medium text-text-secondary">
              Multimodal research, grounded in your sources
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.05 }}
            className="font-display text-5xl font-semibold leading-[1.05] tracking-tight text-balance text-text-primary md:text-7xl"
          >
            Understand Research.
            <br />
            <span className="gradient-text">Analyze Anything.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-text-secondary text-pretty"
          >
            Upload documents, notes, and research material. Generate summaries, citations, mind maps,
            quizzes, reports, and source-backed insights.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25 }}
            className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row"
          >
            <Link to="/register">
              <Button size="lg" className="w-full sm:w-auto">
                Start Researching <ArrowRight size={18} />
              </Button>
            </Link>
            <Button variant="secondary" size="lg" className="w-full sm:w-auto">
              <Play size={18} /> Watch Demo
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.35 }}
            className="mx-auto mt-16 max-w-3xl"
          >
            <div className="card-surface overflow-hidden rounded-[20px] p-2">
              <div className="rounded-[16px] bg-background-secondary p-4">
                <div className="mb-3 flex gap-1.5">
                  <span className="h-3 w-3 rounded-full bg-border" />
                  <span className="h-3 w-3 rounded-full bg-border" />
                  <span className="h-3 w-3 rounded-full bg-border" />
                </div>
                <div className="grid grid-cols-3 gap-3">
                  <div className="rounded-[16px] border border-border bg-surface p-3">
                    <FileStack size={16} className="mb-2 text-primary" />
                    <div className="space-y-1.5">
                      <div className="h-2 w-full rounded bg-background-secondary" />
                      <div className="h-2 w-4/5 rounded bg-background-secondary" />
                      <div className="h-2 w-3/5 rounded bg-background-secondary" />
                    </div>
                  </div>
                  <div className="col-span-1 rounded-[16px] border border-border bg-surface p-3">
                    <Sparkles size={16} className="mb-2 text-accent" />
                    <div className="space-y-1.5">
                      <div className="h-2 w-full rounded bg-background-secondary" />
                      <div className="h-2 w-full rounded bg-background-secondary" />
                      <div className="h-2 w-2/3 rounded bg-background-secondary" />
                      <div className="h-2 w-5/6 rounded bg-background-secondary" />
                    </div>
                  </div>
                  <div className="rounded-[16px] border border-border bg-surface p-3">
                    <Wrench size={16} className="mb-2 text-secondary" />
                    <div className="grid grid-cols-2 gap-1.5">
                      {Array.from({ length: 6 }).map((_, i) => (
                        <div key={i} className="h-6 rounded bg-background-secondary" />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="px-4">
        <div className="mx-auto grid max-w-5xl grid-cols-2 gap-4 md:grid-cols-4">
          {[
            { v: "4", l: "Source types" },
            { v: "6+", l: "Research tools" },
            { v: "3", l: "Languages" },
            { v: "100%", l: "Source-backed" },
          ].map((s) => (
            <div key={s.l} className="card-surface rounded-[20px] p-6 text-center">
              <p className="font-display text-3xl font-semibold gradient-text">{s.v}</p>
              <p className="mt-1 text-sm text-text-secondary">{s.l}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="features" className="px-4 py-24 md:py-32">
        <div className="mx-auto mb-20 max-w-2xl text-center">
          <h2 className="font-display text-4xl font-semibold tracking-tight text-balance text-text-primary md:text-5xl">
            Everything you need to <span className="gradient-text">make sense of it all</span>
          </h2>
          <p className="mt-4 text-text-secondary">
            From raw sources to source-backed understanding, in one focused workspace.
          </p>
        </div>
        <div id="how" className="mx-auto flex max-w-5xl flex-col gap-24 md:gap-36">
          {features.map((f, i) => (
            <div key={f.title} id={f.tag === "Security" ? "security" : undefined}>
              <FeatureSection feature={f} index={i} />
            </div>
          ))}
        </div>
      </section>

      <section className="px-4 pb-24">
        <div className="relative mx-auto max-w-4xl overflow-hidden rounded-[20px] border border-border bg-surface p-12 text-center md:p-16">
          <div className="absolute -top-20 left-1/2 h-60 w-60 -translate-x-1/2 rounded-full bg-primary opacity-[0.04] blur-3xl" />
          <h2 className="relative font-display text-3xl font-semibold tracking-tight text-balance text-text-primary md:text-4xl">
            Start understanding your research today
          </h2>
          <p className="relative mx-auto mt-4 max-w-md text-text-secondary">
            Free to explore. No credit card required. Bring your first sources in minutes.
          </p>
          <Link to="/register" className="relative mt-8 inline-block">
            <Button size="lg">
              Start Researching <ArrowRight size={18} />
            </Button>
          </Link>
        </div>
      </section>

      <footer className="border-t border-border px-4 py-12">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 md:flex-row">
          <Logo />
          <p className="text-sm text-text-secondary">
            © 2026 Insight AI. Multimodal Research Assistant.
          </p>
          <div className="flex gap-3">
            {[Github, Twitter, Linkedin].map((Icon, i) => (
              <a
                key={i}
                href="#"
                className="grid h-9 w-9 place-items-center rounded-[14px] border border-border text-text-secondary transition-colors hover:text-text-primary"
                aria-label="Social link"
              >
                <Icon size={16} />
              </a>
            ))}
          </div>
        </div>
      </footer>
    </motion.div>
  )
}
