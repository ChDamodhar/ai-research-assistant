import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import {
  Search,
  MessageSquare,
  BarChart2,
  CheckSquare,
  Settings,
  FileText,
  Layers,
  Lightbulb,
  BookOpen,
  Quote,
  Sparkles,
  ChevronRight,
  Zap,
  Loader2,
} from "lucide-react"
import { papersApi } from "../api/papers"
import { researchApi } from "../api/research"
import Card from "../components/ui/Card.jsx"
import Button from "../components/ui/Button.jsx"
import { toast } from "react-hot-toast"
import ReactMarkdown from "react-markdown"
import remarkGfm from "remark-gfm"
import { cn } from "../lib/cn.js"

export default function GlobalResearchPage() {
  const [papers, setPapers] = useState([])
  const [selectedPaperIds, setSelectedPaperIds] = useState([])
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState("chat")
  const [query, setQuery] = useState("")

  const [actionLoading, setActionLoading] = useState(false)
  const [question, setQuestion] = useState("")
  const [chatResponse, setChatResponse] = useState(null)
  const [analysis, setAnalysis] = useState(null)
  const [comparison, setComparison] = useState(null)
  const [gaps, setGaps] = useState(null)
  const [literatureReview, setLiteratureReview] = useState(null)
  const [citationIntel, setCitationIntel] = useState(null)

  useEffect(() => {
    const fetchPapers = async () => {
      try {
        const response = await papersApi.listPapers({ page_size: 100 })
        const readyPapers = (response.papers || []).filter((p) => p.status === "ready")
        setPapers(readyPapers)
      } catch (err) {
        toast.error("Failed to load papers")
      } finally {
        setLoading(false)
      }
    }
    fetchPapers()
  }, [])

  const handleSelectPaper = (id) => {
    setSelectedPaperIds((prev) =>
      prev.includes(id) ? prev.filter((pid) => pid !== id) : [...prev, id]
    )
  }

  const handleSelectAll = () => {
    if (selectedPaperIds.length === papers.length) {
      setSelectedPaperIds([])
    } else {
      setSelectedPaperIds(papers.map((p) => p.paper_id))
    }
  }

  const handleGlobalChat = async () => {
    if (selectedPaperIds.length === 0) return toast.error("Select at least one paper")
    if (!question.trim()) return toast.error("Enter a question")

    setActionLoading(true)
    try {
      const res = await researchApi.globalChat({ paper_ids: selectedPaperIds, question })
      setChatResponse(res)
    } catch (err) {
      console.error(err)
      toast.error("Failed to get answer")
    } finally {
      setActionLoading(false)
    }
  }

  const handleAnalyze = async () => {
    if (selectedPaperIds.length < 2) return toast.error("Select at least two papers")
    setActionLoading(true)
    try {
      const res = await researchApi.analyze({ paper_ids: selectedPaperIds })
      setAnalysis(res)
    } catch (err) {
      console.error(err)
      toast.error("Failed to analyze papers")
    } finally {
      setActionLoading(false)
    }
  }

  const handleCompare = async () => {
    if (selectedPaperIds.length < 2) return toast.error("Select at least two papers")
    setActionLoading(true)
    try {
      const res = await researchApi.compare({ paper_ids: selectedPaperIds })
      setComparison(res)
    } catch (err) {
      console.error(err)
      toast.error("Failed to compare papers")
    } finally {
      setActionLoading(false)
    }
  }

  const handleGaps = async () => {
    if (selectedPaperIds.length < 2) return toast.error("Select at least two papers")
    setActionLoading(true)
    try {
      const res = await researchApi.detectGaps({ paper_ids: selectedPaperIds })
      setGaps(res)
    } catch (err) {
      console.error(err)
      toast.error("Failed to detect gaps")
    } finally {
      setActionLoading(false)
    }
  }

  const handleLiterature = async () => {
    if (selectedPaperIds.length < 2) return toast.error("Select at least two papers")
    setActionLoading(true)
    try {
      const res = await researchApi.generateLiteratureReview({ paper_ids: selectedPaperIds })
      setLiteratureReview(res)
    } catch (err) {
      console.error(err)
      toast.error("Failed to generate literature review")
    } finally {
      setActionLoading(false)
    }
  }

  const handleCitationIntel = async () => {
    setActionLoading(true)
    try {
      const res = await researchApi.getCitationIntelligence()
      setCitationIntel(res)
    } catch (err) {
      console.error(err)
      toast.error("Failed to load citation intelligence")
    } finally {
      setActionLoading(false)
    }
  }

  const filteredPapers = papers.filter((p) => {
    const title = p.title || p.filename || ""
    const authors = p.authors || ""
    return (
      title.toLowerCase().includes(query.toLowerCase()) ||
      authors.toLowerCase().includes(query.toLowerCase())
    )
  })

  if (loading) {
    return (
      <div className="flex h-[calc(100vh-4rem)] items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    )
  }

  const tabs = [
    { id: "chat", label: "Global Chat", icon: MessageSquare, color: "text-primary" },
    { id: "analyze", label: "Analysis", icon: BarChart2, color: "text-accent" },
    { id: "compare", label: "Compare", icon: Layers, color: "text-secondary" },
    { id: "gaps", label: "Gaps", icon: Lightbulb, color: "text-amber-500" },
    { id: "literature", label: "Lit Review", icon: BookOpen, color: "text-purple-500" },
    { id: "citation", label: "Citation Intel", icon: Quote, color: "text-rose-500" },
  ]

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 lg:px-8">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
        <h1 className="font-display text-3xl font-semibold tracking-tight text-text-primary flex items-center gap-2">
          <Sparkles className="text-accent" /> Global Research Intelligence
        </h1>
        <p className="mt-1 text-text-secondary">
          Analyze, compare, and query across your entire library of uploaded papers simultaneously.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[300px_1fr]">
        {/* Left Library Selection */}
        <Card className="flex flex-col h-[calc(100vh-16rem)] overflow-hidden bg-background-secondary/30">
          <div className="p-4 border-b border-border bg-surface flex justify-between items-center shrink-0">
            <h3 className="font-display text-sm font-semibold uppercase tracking-wide text-text-secondary flex items-center gap-2">
              <FileText size={16} /> Library
              <span className="rounded-full bg-primary/10 px-2 py-0.5 text-xs text-primary">
                {papers.length}
              </span>
            </h3>
          </div>

          <div className="p-3 shrink-0 space-y-2">
            <div className="relative">
              <Search size={14} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-text-secondary" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search..."
                className="w-full rounded-xl border border-border bg-surface py-1.5 pl-8 pr-3 text-xs text-text-primary placeholder:text-text-secondary/60 focus:border-primary/60 focus:outline-none"
              />
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={handleSelectAll}
              className="w-full text-xs py-1"
            >
              {selectedPaperIds.length === papers.length ? "Deselect All" : "Select All"}
            </Button>
          </div>

          <div className="flex-1 overflow-y-auto px-3 pb-3 space-y-1.5">
            {filteredPapers.map((p) => {
              const isSelected = selectedPaperIds.includes(p.paper_id)
              return (
                <div
                  key={p.paper_id}
                  onClick={() => handleSelectPaper(p.paper_id)}
                  className={cn(
                    "flex w-full items-start gap-2.5 rounded-[12px] border p-2.5 text-left text-xs transition-colors duration-200 cursor-pointer select-none",
                    isSelected
                      ? "border-primary bg-primary/5 text-text-primary"
                      : "border-border bg-surface hover:bg-background-secondary text-text-secondary hover:text-text-primary"
                  )}
                >
                  <button
                    className={cn(
                      "grid h-4.5 w-4.5 shrink-0 place-items-center rounded-md border mt-0.5",
                      isSelected ? "border-transparent bg-primary text-white" : "border-border"
                    )}
                  >
                    {isSelected && <CheckSquare size={12} className="text-white" />}
                  </button>
                  <div className="min-w-0 flex-1">
                    <p className={cn("truncate font-medium", isSelected && "font-semibold")}>
                      {p.title || p.filename}
                    </p>
                    <p className="text-[10px] text-text-secondary truncate mt-0.5">
                      {p.authors || "Unknown Authors"}
                    </p>
                  </div>
                </div>
              )}
            )}
            {filteredPapers.length === 0 && (
              <p className="py-8 text-center text-xs text-text-secondary">No papers ready.</p>
            )}
          </div>
        </Card>

        {/* Right Intelligence Area */}
        <div className="flex flex-col gap-4 min-w-0">
          {/* Navigation Bar */}
          <Card className="p-1 flex gap-1 overflow-x-auto shrink-0 bg-background-secondary/35">
            {tabs.map((tab) => {
              const Icon = tab.icon
              const isActive = activeTab === tab.id
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={cn(
                    "flex-1 flex items-center justify-center gap-2 rounded-xl py-2 px-3 text-xs font-semibold whitespace-nowrap transition-colors duration-200",
                    isActive ? "bg-surface text-primary shadow-sm" : "text-text-secondary hover:text-text-primary"
                  )}
                >
                  <Icon size={14} className={isActive ? tab.color : "text-text-secondary"} />
                  {tab.label}
                </button>
              )
            })}
          </Card>

          {/* Action Box */}
          <Card className="flex-1 p-6 relative min-h-[500px]">
            {actionLoading ? (
              <div className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-surface/40 backdrop-blur-[2px] rounded-[20px]">
                <Loader2 size={32} className="animate-spin text-primary mb-2" />
                <p className="text-sm font-medium text-text-secondary">Processing intelligence query...</p>
              </div>
            ) : null}

            {/* Tab contents */}
            {activeTab === "chat" && (
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="grid h-11 w-11 place-items-center rounded-xl bg-primary/10 text-primary">
                    <MessageSquare size={20} />
                  </div>
                  <div>
                    <h3 className="font-display text-base font-semibold text-text-primary">Multi-Paper Chat</h3>
                    <p className="text-xs text-text-secondary">
                      Ask a query across your selected sources. The AI will synthesize a response.
                    </p>
                  </div>
                </div>

                <div className="flex gap-2">
                  <input
                    value={question}
                    onChange={(e) => setQuestion(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && handleGlobalChat()}
                    placeholder="e.g. Compare the methodologies used in these papers..."
                    className="flex-1 rounded-[16px] border border-border bg-surface px-4 py-3 text-sm text-text-primary placeholder:text-text-secondary/60 focus:border-primary/60 focus:outline-none"
                  />
                  <Button onClick={handleGlobalChat} disabled={selectedPaperIds.length === 0 || !question.trim()}>
                    <ChevronRight size={18} />
                  </Button>
                </div>

                {chatResponse && (
                  <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className="space-y-4 mt-2">
                    <div className="rounded-[16px] border border-border bg-background-secondary p-4 text-sm leading-relaxed markdown-body text-text-primary">
                      <ReactMarkdown remarkPlugins={[remarkGfm]}>{chatResponse.answer}</ReactMarkdown>
                    </div>
                    {chatResponse.sources?.length > 0 && (
                      <div className="space-y-2">
                        <h4 className="font-display text-xs font-semibold uppercase tracking-wider text-text-secondary flex items-center gap-1.5">
                          <Quote size={12} /> Sources Referenced
                        </h4>
                        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                          {chatResponse.sources.map((src, i) => (
                            <div key={i} className="rounded-xl border border-border bg-surface p-3 text-xs text-text-secondary border-l-2 border-l-primary">
                              {src}
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </motion.div>
                )}
              </div>
            )}

            {activeTab === "analyze" && (
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-3">
                    <div className="grid h-11 w-11 place-items-center rounded-xl bg-accent/10 text-accent">
                      <BarChart2 size={20} />
                    </div>
                    <div>
                      <h3 className="font-display text-base font-semibold text-text-primary">Multi-Paper Analysis</h3>
                      <p className="text-xs text-text-secondary">Extract common models, datasets, and trends.</p>
                    </div>
                  </div>
                  <Button onClick={handleAnalyze} disabled={selectedPaperIds.length < 2}>
                    Analyze {selectedPaperIds.length} Papers
                  </Button>
                </div>

                {analysis && (
                  <div className="space-y-4 mt-2">
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div className="rounded-[16px] border border-border bg-background-secondary p-4">
                        <h4 className="font-semibold text-sm text-primary mb-2 flex items-center gap-1.5">
                          <Zap size={16} /> Common Models
                        </h4>
                        <div className="flex flex-wrap gap-1.5">
                          {analysis.common_models.map((m, i) => (
                            <span key={i} className="bg-primary/10 text-primary border border-primary/20 text-xs px-2.5 py-1 rounded-full font-medium">{m}</span>
                          ))}
                          {analysis.common_models.length === 0 && <span className="text-xs text-text-secondary">None detected</span>}
                        </div>
                      </div>
                      <div className="rounded-[16px] border border-border bg-background-secondary p-4">
                        <h4 className="font-semibold text-sm text-accent mb-2 flex items-center gap-1.5">
                          <FileText size={16} /> Common Datasets
                        </h4>
                        <div className="flex flex-wrap gap-1.5">
                          {analysis.common_datasets.map((d, i) => (
                            <span key={i} className="bg-accent/10 text-accent border border-accent/20 text-xs px-2.5 py-1 rounded-full font-medium">{d}</span>
                          ))}
                          {analysis.common_datasets.length === 0 && <span className="text-xs text-text-secondary">None detected</span>}
                        </div>
                      </div>
                    </div>
                    <div className="rounded-[16px] border border-border bg-background-secondary p-4">
                      <h4 className="font-semibold text-sm text-text-primary mb-2">Research Trends</h4>
                      <ul className="text-xs text-text-secondary space-y-1.5 list-disc pl-4">
                        {analysis.research_trends.map((t, i) => <li key={i}>{t}</li>)}
                        {analysis.research_trends.length === 0 && <li>No specific trends detected</li>}
                      </ul>
                    </div>
                  </div>
                )}
              </div>
            )}

            {activeTab === "compare" && (
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-3">
                    <div className="grid h-11 w-11 place-items-center rounded-xl bg-secondary/10 text-secondary">
                      <Layers size={20} />
                    </div>
                    <div>
                      <h3 className="font-display text-base font-semibold text-text-primary">Comparison Engine</h3>
                      <p className="text-xs text-text-secondary">Generate side-by-side technical comparison tables.</p>
                    </div>
                  </div>
                  <Button onClick={handleCompare} disabled={selectedPaperIds.length < 2}>
                    Compare {selectedPaperIds.length} Papers
                  </Button>
                </div>

                {comparison && (
                  <div className="overflow-x-auto rounded-[16px] border border-border max-w-full mt-2">
                    <table className="w-full text-left text-xs min-w-[500px]">
                      <thead>
                        <tr className="border-b border-border bg-background-secondary text-text-secondary font-semibold uppercase tracking-wider">
                          <th className="px-4 py-3">Feature</th>
                          {comparison.papers.map((p, i) => (
                            <th key={i} className="px-4 py-3 truncate max-w-[200px]">{p}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-border bg-surface">
                        {["dataset", "model", "accuracy", "methodology", "limitations"].map((feature) => (
                          <tr key={feature} className="hover:bg-background-secondary/50">
                            <td className="px-4 py-3.5 font-semibold text-text-primary bg-background-secondary/10 capitalize">{feature}</td>
                            {comparison.papers.map((p, i) => (
                              <td key={i} className="px-4 py-3.5 text-text-secondary leading-relaxed">
                                {comparison.comparison[feature]?.[p] || "—"}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            )}

            {activeTab === "gaps" && (
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-3">
                    <div className="grid h-11 w-11 place-items-center rounded-xl bg-amber-500/10 text-amber-500">
                      <Lightbulb size={20} />
                    </div>
                    <div>
                      <h3 className="font-display text-base font-semibold text-text-primary">Gap Detection</h3>
                      <p className="text-xs text-text-secondary">Identify unexplored opportunities in research.</p>
                    </div>
                  </div>
                  <Button onClick={handleGaps} disabled={selectedPaperIds.length < 2}>
                    Detect Gaps
                  </Button>
                </div>

                {gaps && (
                  <div className="space-y-3 mt-2">
                    {gaps.gaps.map((g, i) => (
                      <div key={i} className="rounded-[16px] border border-border bg-background-secondary p-4 border-l-4 border-l-amber-500">
                        <h4 className="font-semibold text-sm text-text-primary flex items-center gap-1.5 mb-1.5">
                          <Lightbulb size={16} className="text-amber-500" /> {g.gap}
                        </h4>
                        <p className="text-xs text-text-secondary leading-relaxed">{g.reason}</p>
                      </div>
                    ))}
                    {gaps.gaps.length === 0 && <p className="text-xs text-text-secondary text-center py-6">No gaps identified.</p>}
                  </div>
                )}
              </div>
            )}

            {activeTab === "literature" && (
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-3">
                    <div className="grid h-11 w-11 place-items-center rounded-xl bg-purple-500/10 text-purple-500">
                      <BookOpen size={20} />
                    </div>
                    <div>
                      <h3 className="font-display text-base font-semibold text-text-primary">Literature Review</h3>
                      <p className="text-xs text-text-secondary">Generate cohesive reviews across selected papers.</p>
                    </div>
                  </div>
                  <Button onClick={handleLiterature} disabled={selectedPaperIds.length < 2}>
                    Generate Review
                  </Button>
                </div>

                {literatureReview && (
                  <div className="rounded-[16px] border border-border bg-background-secondary p-5 space-y-4 mt-2 max-h-[50vh] overflow-y-auto">
                    {[
                      { title: "Introduction", content: literatureReview.introduction },
                      { title: "Existing Methods", content: literatureReview.existing_methods },
                      { title: "Challenges", content: literatureReview.challenges },
                      { title: "Future Directions", content: literatureReview.future_directions },
                      { title: "Conclusion", content: literatureReview.conclusion },
                    ].map((section, i) => (
                      <div key={i} className="space-y-1.5">
                        <h4 className="font-semibold text-sm text-text-primary border-b border-border pb-1">
                          {section.title}
                        </h4>
                        <p className="text-xs text-text-secondary leading-relaxed">{section.content}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {activeTab === "citation" && (
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-3">
                    <div className="grid h-11 w-11 place-items-center rounded-xl bg-rose-500/10 text-rose-500">
                      <Quote size={20} />
                    </div>
                    <div>
                      <h3 className="font-display text-base font-semibold text-text-primary">Citation Intelligence</h3>
                      <p className="text-xs text-text-secondary">Discover most influential papers, models, and datasets.</p>
                    </div>
                  </div>
                  <Button onClick={handleCitationIntel}>
                    Run Intelligence
                  </Button>
                </div>

                {citationIntel && (
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 mt-2">
                    <div className="rounded-[16px] border border-border bg-background-secondary p-4">
                      <h4 className="font-semibold text-sm text-emerald-600 dark:text-emerald-400 mb-3 flex items-center gap-1.5">
                        <FileText size={16} /> Top Papers
                      </h4>
                      <ol className="text-xs text-text-secondary space-y-1.5 list-decimal pl-4">
                        {citationIntel.top_papers.map((p, i) => <li key={i}>{p}</li>)}
                      </ol>
                    </div>
                    <div className="rounded-[16px] border border-border bg-background-secondary p-4">
                      <h4 className="font-semibold text-sm text-blue-600 dark:text-blue-400 mb-3 flex items-center gap-1.5">
                        <Settings size={16} /> Top Models
                      </h4>
                      <ol className="text-xs text-text-secondary space-y-1.5 list-decimal pl-4">
                        {citationIntel.top_models.map((m, i) => <li key={i}>{m}</li>)}
                      </ol>
                    </div>
                    <div className="rounded-[16px] border border-border bg-background-secondary p-4">
                      <h4 className="font-semibold text-sm text-amber-600 dark:text-amber-400 mb-3 flex items-center gap-1.5">
                        <BarChart2 size={16} /> Top Datasets
                      </h4>
                      <ol className="text-xs text-text-secondary space-y-1.5 list-decimal pl-4">
                        {citationIntel.top_datasets.map((d, i) => <li key={i}>{d}</li>)}
                      </ol>
                    </div>
                  </div>
                )}
              </div>
            )}
          </Card>
        </div>
      </div>
    </div>
  )
}
