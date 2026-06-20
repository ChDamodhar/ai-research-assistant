import { FileText, Youtube, Globe, Sheet, Sparkles, Quote, Headphones, Network, ShieldCheck, Lock } from "lucide-react"

export function UploadVisual() {
  const items = [
    { icon: FileText, label: "report.pdf", c: "#4DA3FF" },
    { icon: Youtube, label: "lecture.mp4", c: "#22D3EE" },
    { icon: Globe, label: "nature.com", c: "#7C3AED" },
    { icon: Sheet, label: "data.xlsx", c: "#38BDF8" },
  ]
  return (
    <div className="grid grid-cols-2 gap-3">
      {items.map((it) => (
        <div key={it.label} className="glass-soft flex items-center gap-3 rounded-2xl p-4">
          <div className="grid h-10 w-10 place-items-center rounded-xl" style={{ background: it.c + "22" }}>
            <it.icon size={18} style={{ color: it.c }} />
          </div>
          <span className="text-sm text-text-secondary">{it.label}</span>
        </div>
      ))}
    </div>
  )
}

export function InsightVisual() {
  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2 text-accent">
        <Sparkles size={18} />
        <span className="text-sm font-medium">Instant Summary</span>
      </div>
      <div className="space-y-2">
        <div className="h-2.5 w-full rounded-full bg-white/10" />
        <div className="h-2.5 w-5/6 rounded-full bg-white/10" />
        <div className="h-2.5 w-4/6 rounded-full bg-white/10" />
      </div>
      <div className="grid grid-cols-3 gap-2 pt-2">
        {["Key themes", "Findings", "Gaps"].map((t) => (
          <div key={t} className="rounded-xl bg-gradient-to-br from-[#4DA3FF]/15 to-[#22D3EE]/10 p-3 text-center text-xs text-text-secondary">
            {t}
          </div>
        ))}
      </div>
    </div>
  )
}

export function CitationVisual() {
  return (
    <div className="space-y-3">
      <p className="text-sm leading-relaxed text-text-secondary">
        Surface codes offer the best threshold-to-overhead ratio
        <span className="mx-1 inline-flex items-center gap-1 rounded-md bg-[#4DA3FF]/15 px-1.5 py-0.5 text-xs text-primary">
          <Quote size={10} /> p.12
        </span>
        across benchmarks
        <span className="mx-1 inline-flex items-center gap-1 rounded-md bg-[#22D3EE]/15 px-1.5 py-0.5 text-xs text-accent">
          <Quote size={10} /> Sheet 2
        </span>
        .
      </p>
      <div className="flex flex-wrap gap-2 pt-2">
        {["Quantum.pdf", "Benchmarks.xlsx", "Lecture.pptx"].map((s) => (
          <span key={s} className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-xs text-text-secondary">
            {s}
          </span>
        ))}
      </div>
    </div>
  )
}

export function MediaVisual() {
  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3">
        <div className="grid h-11 w-11 place-items-center rounded-2xl bg-gradient-to-br from-[#7C3AED] to-[#4DA3FF]">
          <Headphones size={20} className="text-white" />
        </div>
        <div>
          <p className="text-sm font-medium text-text-primary">Audio Overview</p>
          <p className="text-xs text-text-secondary">12:40 · Deep dive</p>
        </div>
      </div>
      <div className="flex items-end gap-1">
        {[8, 16, 24, 12, 30, 20, 14, 28, 18, 10, 22, 26, 12, 18].map((h, i) => (
          <div key={i} className="w-2 rounded-full bg-gradient-to-t from-[#4DA3FF] to-[#22D3EE]" style={{ height: h }} />
        ))}
      </div>
    </div>
  )
}

export function ToolsVisual() {
  const tools = ["Summary", "Mind Map", "Quiz", "Flashcards", "Reports", "Data Table"]
  return (
    <div className="grid grid-cols-2 gap-2">
      {tools.map((t, i) => (
        <div key={t} className="glass-soft flex items-center gap-2 rounded-xl p-3">
          <Network size={14} className={i % 2 ? "text-accent" : "text-primary"} />
          <span className="text-xs text-text-secondary">{t}</span>
        </div>
      ))}
    </div>
  )
}

export function SecurityVisual() {
  return (
    <div className="flex flex-col items-center gap-4 py-2 text-center">
      <div className="grid h-16 w-16 place-items-center rounded-3xl bg-gradient-to-br from-[#4DA3FF]/20 to-[#7C3AED]/20">
        <ShieldCheck size={28} className="text-primary" />
      </div>
      <div className="flex gap-2">
        {["Encrypted", "Private", "No training"].map((t) => (
          <span key={t} className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-xs text-text-secondary">
            <Lock size={10} /> {t}
          </span>
        ))}
      </div>
    </div>
  )
}
