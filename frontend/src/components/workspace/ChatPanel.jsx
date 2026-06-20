import { useState, useRef, useEffect, useCallback } from "react"
import { motion } from "framer-motion"
import { Send, Sparkles, Quote, Brain, Pencil, PanelLeft, PanelRight, Loader2 } from "lucide-react"
import { suggestedPrompts } from "../../data/mockData.js"
import { cn } from "../../lib/cn.js"
import { chatApi } from "../../api/chat"
import { researchApi } from "../../api/research"
import { toast } from "react-hot-toast"
import ReactMarkdown from "react-markdown"
import remarkGfm from "remark-gfm"

function CitationChip({ citation }) {
  return (
    <span className="inline-flex items-center gap-1 rounded-lg border border-primary/30 bg-primary/10 px-2 py-0.5 text-xs text-primary">
      <Quote size={10} />
      {citation.source}
    </span>
  )
}

function Message({ message }) {
  const isUser = message.role === "user"
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      className={cn("flex gap-3", isUser ? "justify-end" : "justify-start")}
    >
      {!isUser && (
        <div className="grid h-8 w-8 shrink-0 place-items-center rounded-[12px] bg-primary">
          <Brain size={16} className="text-white" />
        </div>
      )}
      <div className={cn("max-w-[80%]", isUser && "order-1")}>
        <div
          className={cn(
            "rounded-[16px] px-4 py-3 text-sm leading-relaxed",
            isUser ? "bg-primary text-white" : "border border-border bg-surface text-text-primary markdown-body",
          )}
        >
          {isUser ? (
            message.content
          ) : (
            <ReactMarkdown remarkPlugins={[remarkGfm]}>{message.content}</ReactMarkdown>
          )}
        </div>
        {message.citations?.length > 0 && (
          <div className="mt-2 flex flex-wrap gap-1.5">
            {message.citations.map((c) => (
              <CitationChip key={c.id} citation={c} />
            ))}
          </div>
        )}
      </div>
    </motion.div>
  )
}

export default function ChatPanel({
  showSources,
  setShowSources,
  showStudio,
  setShowStudio,
  papers,
  selectedPaperIds,
  activePaperId,
}) {
  const [messages, setMessages] = useState([])
  const [input, setInput] = useState("")
  const [title, setTitle] = useState("Quantum Computing Notebook")
  const [editingTitle, setEditingTitle] = useState(false)
  const [loadingHistory, setLoadingHistory] = useState(false)
  const [generating, setGenerating] = useState(false)
  const endRef = useRef(null)

  // Sync title with active paper
  useEffect(() => {
    if (activePaperId && papers.length > 0) {
      const activePaper = papers.find((p) => p.paper_id === activePaperId)
      if (activePaper) {
        setTitle(activePaper.title || activePaper.filename)
      }
    }
  }, [activePaperId, papers])

  // Load chat history for the active paper
  const loadHistory = useCallback(async () => {
    if (!activePaperId) return
    try {
      setLoadingHistory(true)
      const res = await chatApi.getHistory(activePaperId)
      if (res.success && res.history) {
        // Map history to UI messages
        const uiMsgs = []
        res.history.forEach((m) => {
          uiMsgs.push({
            id: `u-${m.id}`,
            role: "user",
            content: m.question,
          })
          uiMsgs.push({
            id: `a-${m.id}`,
            role: "assistant",
            content: m.answer,
            citations: m.sources
              ? m.sources.map((s, i) => ({ id: `c-${m.id}-${i}`, source: s }))
              : [],
          })
        })
        setMessages(uiMsgs)
      } else {
        setMessages([])
      }
    } catch (err) {
      console.error("Failed to load chat history", err)
      setMessages([])
    } finally {
      setLoadingHistory(false)
    }
  }, [activePaperId])

  useEffect(() => {
    loadHistory()
  }, [loadHistory])

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [messages, generating])

  const send = async (text) => {
    const content = text ?? input
    if (!content.trim()) return

    // Decide which paper IDs to query
    let queryPaperIds = selectedPaperIds
    if (queryPaperIds.length === 0) {
      if (activePaperId) {
        queryPaperIds = [activePaperId]
      } else {
        toast.error("Please select or click on a paper source first")
        return
      }
    }

    const userMsg = { id: `u-${Date.now()}`, role: "user", content }
    setMessages((prev) => [...prev, userMsg])
    setInput("")

    try {
      setGenerating(true)
      let replyContent = ""
      let replySources = []

      if (queryPaperIds.length === 1) {
        // Query single document RAG
        const res = await chatApi.askQuestion({
          paper_id: queryPaperIds[0],
          question: content,
        })
        if (res.success) {
          replyContent = res.answer
          replySources = res.sources || []
        }
      } else {
        // Query global research cross-document RAG
        const res = await researchApi.globalChat({
          paper_ids: queryPaperIds,
          question: content,
        })
        replyContent = res.answer
        replySources = res.sources || []
      }

      const aiMsg = {
        id: `a-${Date.now()}`,
        role: "assistant",
        content: replyContent,
        citations: replySources.map((s, i) => ({
          id: `c-${Date.now()}-${i}`,
          source: s,
        })),
      }
      setMessages((prev) => [...prev, aiMsg])
    } catch (error) {
      console.error(error)
      toast.error("Generation failed. Please try again.")
    } finally {
      setGenerating(false)
    }
  }

  return (
    <div className="flex h-full flex-col bg-background">
      <div className="flex h-16 shrink-0 items-center justify-between border-b border-border bg-surface px-4">
        <div className="flex items-center gap-3">
          {!showSources && (
            <button
              onClick={() => setShowSources(true)}
              className="hidden lg:grid h-8 w-8 place-items-center rounded-[10px] border border-border text-text-secondary hover:bg-background-secondary hover:text-text-primary transition-colors duration-200"
              aria-label="Expand sources"
            >
              <PanelLeft size={16} />
            </button>
          )}
          {editingTitle ? (
            <input
              autoFocus
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              onBlur={() => setEditingTitle(false)}
              onKeyDown={(e) => e.key === "Enter" && setEditingTitle(false)}
              className="rounded-[12px] border border-border bg-background px-3 py-1 font-display text-base font-semibold text-text-primary focus:border-primary/60 focus:outline-none"
            />
          ) : (
            <button onClick={() => setEditingTitle(true)} className="group flex items-center gap-2">
              <h2 className="font-display text-base font-semibold text-text-primary truncate max-w-[200px] sm:max-w-[400px]">
                {title}
              </h2>
              <Pencil size={14} className="text-text-secondary opacity-0 transition-opacity group-hover:opacity-100" />
            </button>
          )}
        </div>
        {!showStudio && (
          <button
            onClick={() => setShowStudio(true)}
            className="hidden lg:grid h-8 w-8 place-items-center rounded-[10px] border border-border text-text-secondary hover:bg-background-secondary hover:text-text-primary transition-colors duration-200"
            aria-label="Expand AI studio"
          >
            <PanelRight size={16} />
          </button>
        )}
      </div>

      <div className="flex-1 space-y-5 overflow-y-auto p-4 lg:p-6">
        {loadingHistory && messages.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-text-secondary">
            <Loader2 size={24} className="animate-spin text-primary mb-2" />
            <p className="text-xs">Loading chat history...</p>
          </div>
        ) : (
          messages.map((m) => <Message key={m.id} message={m} />)
        )}
        {generating && (
          <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="flex gap-3 justify-start">
            <div className="grid h-8 w-8 shrink-0 place-items-center rounded-[12px] bg-primary">
              <Brain size={16} className="text-white animate-pulse" />
            </div>
            <div className="max-w-[80%] border border-border bg-surface text-text-secondary rounded-[16px] px-4 py-3 text-sm flex items-center gap-2">
              <Loader2 size={14} className="animate-spin text-primary" />
              Synthesizing response...
            </div>
          </motion.div>
        )}
        <div ref={endRef} />
      </div>

      <div className="px-4 lg:px-6">
        <div className="mb-2 flex items-center gap-1.5 text-xs text-text-secondary">
          <Sparkles size={12} className="text-accent" /> Suggested
        </div>
        <div className="flex gap-2 overflow-x-auto pb-3">
          {suggestedPrompts.map((p) => (
            <button
              key={p}
              onClick={() => send(p)}
              className="shrink-0 rounded-full border border-border bg-surface px-3 py-1.5 text-xs text-text-secondary transition-colors duration-200 hover:border-primary/40 hover:text-text-primary"
            >
              {p}
            </button>
          ))}
        </div>
      </div>

      <div className="p-4 lg:p-6 lg:pt-2">
        <form
          onSubmit={(e) => {
            e.preventDefault()
            send()
          }}
          className="flex items-end gap-2 rounded-[16px] border border-border bg-surface p-2"
        >
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault()
                send()
              }
            }}
            rows={1}
            placeholder="Ask about your research..."
            className="max-h-32 flex-1 resize-none bg-transparent px-3 py-2 text-sm text-text-primary placeholder:text-text-secondary/60 focus:outline-none"
          />
          <button
            type="submit"
            className="grid h-10 w-10 shrink-0 place-items-center rounded-[14px] bg-primary text-white transition-opacity duration-200 hover:opacity-90 disabled:opacity-40"
            disabled={!input.trim() || generating}
            aria-label="Send message"
          >
            <Send size={18} />
          </button>
        </form>
      </div>
    </div>
  )
}
