import { useState, useEffect, useCallback } from "react"
import { useParams, useNavigate } from "react-router-dom"
import { motion } from "framer-motion"
import { Files, MessageSquare, Sparkles } from "lucide-react"
import SourcesPanel from "../components/workspace/SourcesPanel.jsx"
import ChatPanel from "../components/workspace/ChatPanel.jsx"
import StudioPanel from "../components/workspace/StudioPanel.jsx"
import { cn } from "../lib/cn.js"
import { papersApi } from "../api/papers"

export default function WorkspacePage() {
  const { id } = useParams()
  const navigate = useNavigate()

  const [showSources, setShowSources] = useState(true)
  const [showStudio, setShowStudio] = useState(true)
  const [mobilePanel, setMobilePanel] = useState("chat")

  const [papers, setPapers] = useState([])
  const [selectedPaperIds, setSelectedPaperIds] = useState([])
  const [loadingPapers, setLoadingPapers] = useState(true)
  const [activePaperId, setActivePaperId] = useState(null)

  const fetchPapers = useCallback(async (silent = false) => {
    if (!silent) setLoadingPapers(true)
    try {
      const res = await papersApi.listPapers()
      setPapers(res.papers || [])
    } catch (err) {
      console.error("Failed to fetch papers", err)
    } finally {
      if (!silent) setLoadingPapers(false)
    }
  }, [])

  // Initial fetch
  useEffect(() => {
    fetchPapers()
  }, [fetchPapers])

  // Polling if any paper is in processing/pending status
  useEffect(() => {
    const hasProcessing = papers.some((p) => p.status === "processing" || p.status === "pending")
    if (hasProcessing) {
      const interval = setInterval(() => {
        fetchPapers(true)
      }, 3000)
      return () => clearInterval(interval)
    }
  }, [papers, fetchPapers])

  // Sync route ID with active and selected papers
  useEffect(() => {
    if (id) {
      setActivePaperId(id)
      setSelectedPaperIds((prev) => {
        if (prev.includes(id)) return prev
        return [...prev, id]
      })
    } else if (papers.length > 0 && !activePaperId) {
      // Pick first paper as active by default if no ID is specified
      // Note: we don't automatically redirect, but we can set activePaperId
      setActivePaperId(papers[0].paper_id)
      setSelectedPaperIds([papers[0].paper_id])
    }
  }, [id, papers, activePaperId])

  const handleActivePaperChange = useCallback((paperId) => {
    navigate(`/workspace/${paperId}`)
  }, [navigate])

  const sharedProps = {
    papers,
    selectedPaperIds,
    setSelectedPaperIds,
    loadingPapers,
    activePaperId,
    setActivePaperId: handleActivePaperChange,
    fetchPapers,
  }

  return (
    <div className="flex h-full flex-col">
      <div className="hidden min-h-0 flex-1 lg:flex bg-background">
        {showSources && (
          <motion.div
            initial={{ width: 0, opacity: 0 }}
            animate={{ width: 320, opacity: 1 }}
            className="w-80 shrink-0 border-r border-border"
          >
            <SourcesPanel
              showSources={showSources}
              setShowSources={setShowSources}
              {...sharedProps}
            />
          </motion.div>
        )}
        <div className="min-w-0 flex-1">
          <ChatPanel
            showSources={showSources}
            setShowSources={setShowSources}
            showStudio={showStudio}
            setShowStudio={setShowStudio}
            {...sharedProps}
          />
        </div>
        {showStudio && (
          <motion.div
            initial={{ width: 0, opacity: 0 }}
            animate={{ width: 360, opacity: 1 }}
            className="shrink-0 border-l border-border"
            style={{ width: 360 }}
          >
            <StudioPanel
              showStudio={showStudio}
              setShowStudio={setShowStudio}
              {...sharedProps}
            />
          </motion.div>
        )}
      </div>

      <div className="flex min-h-0 flex-1 flex-col lg:hidden">
        <div className="min-h-0 flex-1 overflow-hidden">
          {mobilePanel === "sources" && <SourcesPanel {...sharedProps} />}
          {mobilePanel === "chat" && <ChatPanel {...sharedProps} />}
          {mobilePanel === "studio" && <StudioPanel {...sharedProps} />}
        </div>
        <nav className="flex items-center justify-around border-t border-border bg-background-secondary py-2">
          {[
            { id: "sources", label: "Sources", icon: Files },
            { id: "chat", label: "Chat", icon: MessageSquare },
            { id: "studio", label: "Studio", icon: Sparkles },
          ].map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => setMobilePanel(id)}
              className={cn(
                "flex flex-col items-center gap-1 rounded-[14px] px-4 py-1.5 text-xs transition-colors duration-205",
                mobilePanel === id ? "text-primary" : "text-text-secondary",
              )}
            >
              <Icon size={18} />
              {label}
            </button>
          ))}
        </nav>
      </div>
    </div>
  )
}
