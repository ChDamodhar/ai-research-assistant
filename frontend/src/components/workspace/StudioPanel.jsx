import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import * as Icons from "lucide-react"
import { X, Loader2, PanelRight } from "lucide-react"
import { studioActions, advancedFlows } from "../../data/mockData.js"
import { cn } from "../../lib/cn.js"
import { papersApi } from "../../api/papers"
import { researchApi } from "../../api/research"
import { reportsApi } from "../../api/reports"
import { toast } from "react-hot-toast"
import Button from "../ui/Button.jsx"
import ReactMarkdown from "react-markdown"
import remarkGfm from "remark-gfm"

function QuizRenderer({ quizData }) {
  const [selectedAnswers, setSelectedAnswers] = useState({})
  const [submitted, setSubmitted] = useState(false)

  if (!quizData || quizData.length === 0) {
    return <p className="text-sm text-text-secondary text-center py-6">No quiz questions generated for this paper.</p>
  }

  const calculateScore = () => {
    let score = 0
    quizData.forEach((q, i) => {
      if (selectedAnswers[i] === q.answer) score++
    })
    return score
  }

  return (
    <div className="space-y-4 max-h-[60vh] overflow-y-auto pr-1">
      {quizData.map((q, qIdx) => (
        <div key={qIdx} className="rounded-[16px] border border-border bg-background-secondary p-4">
          <p className="text-sm font-medium text-text-primary">
            {qIdx + 1}. {q.question}
          </p>
          <div className="mt-3 space-y-2">
            {q.options.map((opt) => {
              const isSelected = selectedAnswers[qIdx] === opt
              const isCorrect = opt === q.answer
              return (
                <button
                  key={opt}
                  disabled={submitted}
                  onClick={() => setSelectedAnswers((prev) => ({ ...prev, [qIdx]: opt }))}
                  className={cn(
                    "flex w-full items-center justify-between rounded-[12px] border p-2.5 text-left text-xs transition-colors duration-200",
                    submitted
                      ? isCorrect
                        ? "border-emerald-500 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400"
                        : isSelected
                        ? "border-red-500 bg-red-500/10 text-red-700 dark:text-red-400"
                        : "border-border text-text-secondary"
                      : isSelected
                      ? "border-primary bg-primary/5 text-primary"
                      : "border-border hover:bg-surface text-text-secondary",
                  )}
                >
                  <span>{opt}</span>
                  {submitted && isCorrect && <Icons.Check size={14} className="text-emerald-500" />}
                  {submitted && isSelected && !isCorrect && <Icons.X size={14} className="text-red-500" />}
                </button>
              )
            })}
          </div>
        </div>
      ))}

      {submitted ? (
        <div className="flex items-center justify-between p-2">
          <p className="text-sm font-semibold text-text-primary">
            Score: {calculateScore()} / {quizData.length}
          </p>
          <Button size="sm" onClick={() => { setSelectedAnswers({}); setSubmitted(false) }}>
            Retake Quiz
          </Button>
        </div>
      ) : (
        <Button
          className="w-full"
          disabled={Object.keys(selectedAnswers).length < quizData.length}
          onClick={() => setSubmitted(true)}
        >
          Submit Answers
        </Button>
      )}
    </div>
  )
}

function AdvancedFlowContent({ flow, result }) {
  if (flow.id === "multi-doc") {
    return (
      <div className="space-y-4">
        <div className="rounded-[16px] border border-border bg-background-secondary p-4">
          <h4 className="font-semibold text-sm text-text-primary mb-2">Common Models</h4>
          <div className="flex flex-wrap gap-1.5">
            {result?.common_models?.map((m) => (
              <span key={m} className="bg-primary/10 text-primary border border-primary/20 text-xs px-2.5 py-1 rounded-full font-medium">{m}</span>
            ))}
            {(!result?.common_models || result.common_models.length === 0) && (
              <span className="text-xs text-text-secondary">None identified</span>
            )}
          </div>
        </div>
        <div className="rounded-[16px] border border-border bg-background-secondary p-4">
          <h4 className="font-semibold text-sm text-text-primary mb-2">Common Datasets</h4>
          <div className="flex flex-wrap gap-1.5">
            {result?.common_datasets?.map((d) => (
              <span key={d} className="bg-accent/10 text-accent border border-accent/20 text-xs px-2.5 py-1 rounded-full font-medium">{d}</span>
            ))}
            {(!result?.common_datasets || result.common_datasets.length === 0) && (
              <span className="text-xs text-text-secondary">None identified</span>
            )}
          </div>
        </div>
        <div className="rounded-[16px] border border-border bg-background-secondary p-4">
          <h4 className="font-semibold text-sm text-text-primary mb-2">Research Trends</h4>
          <ul className="text-xs text-text-secondary space-y-1.5 list-disc pl-4">
            {result?.research_trends?.map((t, idx) => <li key={idx}>{t}</li>)}
            {(!result?.research_trends || result.research_trends.length === 0) && (
              <li>No trends detected</li>
            )}
          </ul>
        </div>
      </div>
    )
  }

  if (flow.id === "compare") {
    const papersHeader = result?.papers || []
    const comparison = result?.comparison || {}
    const rows = [
      { aspect: "Model", data: comparison.model || {} },
      { aspect: "Dataset", data: comparison.dataset || {} },
      { aspect: "Methodology", data: comparison.methodology || {} },
      { aspect: "Accuracy / Results", data: comparison.accuracy || {} },
      { aspect: "Limitations", data: comparison.limitations || {} },
    ]

    return (
      <div className="overflow-x-auto rounded-[16px] border border-border max-w-full">
        <table className="w-full text-left text-xs min-w-[500px]">
          <thead>
            <tr className="border-b border-border bg-background-secondary text-text-secondary font-semibold uppercase tracking-wider">
              <th className="px-4 py-3">Aspect</th>
              {papersHeader.map((pName, idx) => (
                <th key={idx} className="px-4 py-3 truncate max-w-[200px]">{pName}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-border bg-surface">
            {rows.map((row) => (
              <tr key={row.aspect} className="hover:bg-background-secondary/50">
                <td className="px-4 py-3.5 font-semibold text-text-primary bg-background-secondary/10">{row.aspect}</td>
                {papersHeader.map((pName) => (
                  <td key={pName} className="px-4 py-3.5 text-text-secondary leading-relaxed">{row.data[pName] || "—"}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    )
  }

  if (flow.id === "citation-extract") {
    const citations = result?.citations || []
    return (
      <div className="space-y-3 max-h-[50vh] overflow-y-auto pr-1">
        {citations.map((cite, idx) => (
          <div key={cite.id || idx} className="rounded-[16px] border border-border bg-background-secondary p-3.5 text-xs">
            <p className="font-semibold text-text-primary mb-1">
              [{idx + 1}] {cite.title || "Untitled Reference"}
            </p>
            {cite.author && <p className="text-text-secondary mb-2 font-medium">{cite.author} {cite.year ? `(${cite.year})` : ""}</p>}
            {cite.raw_text && (
              <div className="border-l-2 border-primary pl-2 text-text-secondary bg-surface/50 p-2 rounded">
                <code className="font-mono text-[10px] break-all">{cite.raw_text}</code>
              </div>
            )}
          </div>
        ))}
        {citations.length === 0 && <p className="text-xs text-text-secondary text-center py-6">No citations extracted.</p>}
      </div>
    )
  }

  if (flow.id === "equations") {
    const keyFindings = result?.key_findings || []
    return (
      <div className="space-y-4">
        {result ? (
          <div className="rounded-[16px] border border-border bg-background-secondary p-4 space-y-3">
            <h4 className="font-semibold text-sm text-text-primary">Key Math Formulas & Findings</h4>
            {keyFindings.map((eq, idx) => (
              <div key={idx} className="bg-surface border border-border rounded-xl p-3.5">
                <p className="font-mono text-xs text-primary">{eq}</p>
              </div>
            ))}
            {keyFindings.length === 0 && (
              <p className="text-xs text-text-secondary">No specific mathematical parameters extracted.</p>
            )}
          </div>
        ) : (
          <p className="text-sm text-text-secondary text-center py-6">No equations available.</p>
        )}
      </div>
    )
  }

  return null
}

function ResultContent({ action, result }) {
  if (action.id === "flashcards") {
    const cards = result || []
    return (
      <div className="space-y-3 max-h-[50vh] overflow-y-auto pr-1">
        {cards.map((c, i) => (
          <div key={i} className="rounded-[16px] border border-border bg-background-secondary p-4">
            <p className="text-sm font-semibold text-text-primary">Q: {c.question}</p>
            <p className="mt-1 text-sm text-text-secondary">A: {c.answer}</p>
          </div>
        ))}
        {cards.length === 0 && (
          <p className="text-sm text-text-secondary text-center py-6">No flashcards available for this paper.</p>
        )}
      </div>
    )
  }

  if (action.id === "quiz") {
    return <QuizRenderer quizData={result} />
  }

  if (action.id === "mindmap") {
    const insights = result?.insights
    return (
      <div className="space-y-4">
        {insights ? (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="rounded-[16px] border border-border bg-background-secondary p-4">
              <h4 className="font-semibold text-sm text-emerald-600 dark:text-emerald-400 mb-2 flex items-center gap-1.5">
                <Icons.Lightbulb size={16} /> Key Findings
              </h4>
              <ul className="text-xs text-text-secondary space-y-1.5 list-disc pl-4">
                {insights.key_findings?.map((f, idx) => <li key={idx}>{f}</li>)}
              </ul>
            </div>
            <div className="rounded-[16px] border border-border bg-background-secondary p-4">
              <h4 className="font-semibold text-sm text-indigo-600 dark:text-indigo-400 mb-2 flex items-center gap-1.5">
                <Icons.Sparkles size={16} /> Novel Ideas
              </h4>
              <ul className="text-xs text-text-secondary space-y-1.5 list-disc pl-4">
                {insights.novel_ideas?.map((idea, idx) => <li key={idx}>{idea}</li>)}
              </ul>
            </div>
            <div className="rounded-[16px] border border-border bg-background-secondary p-4">
              <h4 className="font-semibold text-sm text-sky-600 dark:text-sky-400 mb-2 flex items-center gap-1.5">
                <Icons.Award size={16} /> Key Contributions
              </h4>
              <ul className="text-xs text-text-secondary space-y-1.5 list-disc pl-4">
                {insights.contributions?.map((c, idx) => <li key={idx}>{c}</li>)}
              </ul>
            </div>
            <div className="rounded-[16px] border border-border bg-background-secondary p-4">
              <h4 className="font-semibold text-sm text-amber-600 dark:text-amber-400 mb-2 flex items-center gap-1.5">
                <Icons.AlertTriangle size={16} /> Limitations
              </h4>
              <ul className="text-xs text-text-secondary space-y-1.5 list-disc pl-4">
                {insights.limitations?.map((l, idx) => <li key={idx}>{l}</li>)}
              </ul>
            </div>
          </div>
        ) : (
          <p className="text-sm text-text-secondary text-center py-6">No insights available.</p>
        )}
      </div>
    )
  }

  if (action.id === "summary") {
    const summaryText = result?.summary?.summary || ""
    return (
      <div className="prose prose-sm dark:prose-invert max-h-[60vh] overflow-y-auto pr-1 text-sm leading-relaxed text-text-secondary markdown-content">
        <ReactMarkdown remarkPlugins={[remarkGfm]}>{summaryText}</ReactMarkdown>
      </div>
    )
  }

  if (action.id === "citations" || action.id === "citation-extract") {
    const citations = result?.citations || []
    return (
      <div className="space-y-3 max-h-[50vh] overflow-y-auto pr-1">
        {citations.map((cite, idx) => (
          <div key={cite.id || idx} className="rounded-[16px] border border-border bg-background-secondary p-3.5 text-xs">
            <p className="font-semibold text-text-primary mb-1">
              [{idx + 1}] {cite.title || "Untitled Reference"}
            </p>
            {cite.author && <p className="text-text-secondary mb-2 font-medium">{cite.author} {cite.year ? `(${cite.year})` : ""}</p>}
            {cite.raw_text && (
              <div className="border-l-2 border-primary pl-2 text-text-secondary bg-surface/50 p-2 rounded">
                <code className="font-mono text-[10px] break-all">{cite.raw_text}</code>
              </div>
            )}
          </div>
        ))}
        {citations.length === 0 && <p className="text-xs text-text-secondary text-center py-6">No citations extracted.</p>}
      </div>
    )
  }

  return (
    <div className="space-y-3 text-sm leading-relaxed text-text-secondary">
      <p>Please select a specific AI Studio tool to run on your research sources.</p>
    </div>
  )
}

export default function StudioPanel({
  showStudio,
  setShowStudio,
  papers,
  selectedPaperIds,
  activePaperId,
}) {
  const [active, setActive] = useState(null)
  const [loading, setLoading] = useState(false)
  const [tab, setTab] = useState("tools")
  const [result, setResult] = useState(null)

  const run = async (item) => {
    let targetPaperId = activePaperId
    if (!targetPaperId && selectedPaperIds.length > 0) {
      targetPaperId = selectedPaperIds[0]
    }

    const singleDocTools = ["summary", "citations", "reports", "flashcards", "quiz", "mindmap", "citation-extract", "equations", "report-gen"]
    if (singleDocTools.includes(item.id) && !targetPaperId) {
      toast.error("Please click on or select a paper source in the left panel first.")
      return
    }

    const multiDocTools = ["multi-doc", "compare"]
    if (multiDocTools.includes(item.id) && selectedPaperIds.length === 0) {
      toast.error("Please check the selection box on at least one paper source first.")
      return
    }

    setActive(item)
    setLoading(true)
    setResult(null)

    try {
      let data = null
      if (item.id === "summary") {
        data = await papersApi.getSummary(targetPaperId)
      } else if (item.id === "citations" || item.id === "citation-extract") {
        data = await papersApi.getCitations(targetPaperId)
      } else if (item.id === "flashcards") {
        data = await papersApi.getFlashcards(targetPaperId)
      } else if (item.id === "quiz") {
        data = await papersApi.getQuiz(targetPaperId)
      } else if (item.id === "mindmap") {
        const vis = await papersApi.getVisualizations(targetPaperId)
        const ins = await papersApi.getInsights(targetPaperId)
        data = { visualizations: vis, insights: ins }
      } else if (item.id === "equations") {
        data = await papersApi.getInsights(targetPaperId)
      } else if (item.id === "multi-doc") {
        data = await researchApi.analyze({ paper_ids: selectedPaperIds })
      } else if (item.id === "compare") {
        data = await researchApi.compare({ paper_ids: selectedPaperIds })
      } else if (item.id === "reports" || item.id === "report-gen") {
        toast.loading("Generating report document...", { id: "report-toast" })
        const blob = await reportsApi.generateReport(targetPaperId, "pdf")
        const url = window.URL.createObjectURL(blob)
        const a = document.createElement("a")
        a.href = url
        a.download = `report_${targetPaperId}.pdf`
        document.body.appendChild(a)
        a.click()
        window.URL.revokeObjectURL(url)
        document.body.removeChild(a)
        toast.success("Report generated and downloaded successfully!", { id: "report-toast" })
        setActive(null)
        setLoading(false)
        return
      }
      setResult(data)
    } catch (err) {
      console.error(err)
      toast.error(`Failed to run ${item.title.toLowerCase()}. Make sure paper is fully processed.`)
      setActive(null)
    } finally {
      setLoading(false)
    }
  }

  const isAdvanced = active && advancedFlows.some((f) => f.id === active.id)

  return (
    <div className="flex h-full flex-col bg-background">
      <div className="flex h-16 shrink-0 items-center justify-between border-b border-border bg-surface px-4">
        <div>
          <h2 className="font-display text-sm font-semibold uppercase tracking-wide text-text-secondary">
            AI Studio
          </h2>
          <p className="text-xs text-text-secondary">Generate from your sources</p>
        </div>
        <button
          onClick={() => setShowStudio(false)}
          className="hidden lg:grid h-8 w-8 place-items-center rounded-[10px] border border-border text-text-secondary hover:bg-background-secondary hover:text-text-primary transition-colors duration-200"
          aria-label="Collapse studio"
        >
          <PanelRight size={16} />
        </button>
      </div>

      <div className="flex flex-1 flex-col min-h-0 bg-background-secondary/25">
        <div className="px-4 pt-4 pb-2 shrink-0">
          <div className="flex gap-1 rounded-[14px] border border-border bg-background px-1 py-1">
            {[
              { id: "tools", label: "Tools" },
              { id: "advanced", label: "Advanced" },
            ].map((t) => (
              <button
                key={t.id}
                onClick={() => setTab(t.id)}
                className={cn(
                  "flex-1 rounded-[12px] py-1.5 text-xs font-medium transition-colors duration-200",
                  tab === t.id ? "bg-surface text-text-primary shadow-sm" : "text-text-secondary",
                )}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid flex-1 grid-cols-2 gap-3 overflow-y-auto p-4 pt-2">
          {(tab === "tools" ? studioActions : advancedFlows).map((a, i) => {
            const Icon = Icons[a.icon] || Icons.Sparkles
            return (
              <motion.button
                key={a.id}
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.03 }}
                onClick={() => run(a)}
                className="flex flex-col gap-2 rounded-[16px] border border-border bg-surface p-4 text-left hover-scale"
              >
                <div className="grid h-10 w-10 place-items-center rounded-[14px] bg-primary/10">
                  <Icon size={18} className="text-primary" />
                </div>
                <p className="text-sm font-medium text-text-primary">{a.title}</p>
                <p className="text-xs leading-snug text-text-secondary">{a.desc}</p>
              </motion.button>
            )
          })}
        </div>
      </div>

      <AnimatePresence>
        {active && (
          <>
            <div className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm" onClick={() => setActive(null)} />
            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", damping: 28, stiffness: 280 }}
              className="fixed inset-x-0 bottom-0 z-50 max-h-[80vh] overflow-y-auto rounded-t-[20px] border border-border bg-surface p-6 shadow-sm"
            >
              <div className="mx-auto max-w-2xl">
                <div className="mb-4 flex items-center justify-between font-display">
                  <div className="flex items-center gap-3">
                    <div className="grid h-10 w-10 place-items-center rounded-[14px] bg-primary/10">
                      {(() => {
                        const Icon = Icons[active.icon] || Icons.Sparkles
                        return <Icon size={18} className="text-primary" />
                      })()}
                    </div>
                    <div>
                      <h3 className="font-display text-lg font-semibold text-text-primary">{active.title}</h3>
                      <p className="text-xs text-text-secondary">{active.desc}</p>
                    </div>
                  </div>
                  <button
                    onClick={() => setActive(null)}
                    className="rounded-[14px] p-2 text-text-secondary hover:text-text-primary"
                    aria-label="Close"
                  >
                    <X size={18} />
                  </button>
                </div>

                {loading ? (
                  <div className="flex flex-col items-center gap-3 py-12 text-text-secondary font-display">
                    <Loader2 size={28} className="animate-spin text-primary" />
                    <p className="text-sm">Generating {active.title.toLowerCase()}...</p>
                  </div>
                ) : isAdvanced ? (
                  <AdvancedFlowContent flow={active} result={result} />
                ) : (
                  <ResultContent action={active} result={result} />
                )}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  )
}
