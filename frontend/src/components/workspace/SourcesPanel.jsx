import { useState, useRef } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Search, Plus, UploadCloud, Check, X, Filter, PanelLeft, Loader2, FileText } from "lucide-react"
import Button from "../ui/Button.jsx"
import { cn } from "../../lib/cn.js"
import { papersApi } from "../../api/papers"
import { toast } from "react-hot-toast"

function UploadDialog({ onClose, onUploadSuccess }) {
  const [dragOver, setDragOver] = useState(false)
  const [uploading, setUploading] = useState(false)
  const fileInputRef = useRef(null)

  const handleUpload = async (file) => {
    if (!file) return
    if (file.type !== "application/pdf" && !file.name.endsWith(".pdf")) {
      toast.error("Only PDF files are supported")
      return
    }

    try {
      setUploading(true)
      toast.loading("Uploading paper...", { id: "upload-toast" })
      await papersApi.uploadPaper(file)
      toast.success("Paper uploaded successfully! Parsing started.", { id: "upload-toast" })
      onUploadSuccess()
      onClose()
    } catch (error) {
      console.error(error)
      const errorMsg = error.response?.data?.detail || "Failed to upload paper"
      toast.error(errorMsg, { id: "upload-toast" })
    } finally {
      setUploading(false)
    }
  }

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      handleUpload(e.target.files[0])
    }
  }

  return (
    <div className="fixed inset-0 z-50 grid place-items-center p-4">
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={onClose} />
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        className="relative w-full max-w-lg rounded-[20px] border border-border bg-surface p-6 shadow-sm z-10"
      >
        <div className="mb-4 flex items-center justify-between">
          <h3 className="font-display text-lg font-semibold text-text-primary">Add PDF Source</h3>
          <button onClick={onClose} className="rounded-[14px] p-1.5 text-text-secondary hover:text-text-primary" aria-label="Close" disabled={uploading}>
            <X size={18} />
          </button>
        </div>

        <input
          type="file"
          ref={fileInputRef}
          onChange={handleFileChange}
          accept=".pdf"
          className="hidden"
          disabled={uploading}
        />

        <div
          onDragOver={(e) => {
            e.preventDefault()
            if (!uploading) setDragOver(true)
          }}
          onDragLeave={() => setDragOver(false)}
          onDrop={(e) => {
            e.preventDefault()
            setDragOver(false)
            if (uploading) return
            if (e.dataTransfer.files && e.dataTransfer.files[0]) {
              handleUpload(e.dataTransfer.files[0])
            }
          }}
          onClick={() => {
            if (!uploading) fileInputRef.current?.click()
          }}
          className={cn(
            "mb-5 grid place-items-center rounded-[16px] border-2 border-dashed p-8 text-center cursor-pointer transition-colors duration-200",
            dragOver ? "border-primary bg-primary/5" : "border-border bg-background-secondary",
            uploading && "opacity-50 cursor-not-allowed"
          )}
        >
          {uploading ? (
            <>
              <Loader2 size={32} className="mb-3 text-primary animate-spin" />
              <p className="text-sm text-text-primary">Uploading and processing file...</p>
            </>
          ) : (
            <>
              <UploadCloud size={32} className="mb-3 text-primary" />
              <p className="text-sm text-text-primary">Drag and drop a PDF here, or click to browse</p>
              <p className="text-xs text-text-secondary mt-1">PDF document file format supported</p>
            </>
          )}
        </div>
      </motion.div>
    </div>
  )
}

export default function SourcesPanel({
  showSources,
  setShowSources,
  papers,
  selectedPaperIds,
  setSelectedPaperIds,
  loadingPapers,
  activePaperId,
  setActivePaperId,
  fetchPapers,
}) {
  const [query, setQuery] = useState("")
  const [showUpload, setShowUpload] = useState(false)

  const filtered = (papers || []).filter((p) => {
    const title = p.title || p.filename || ""
    const authors = p.authors || ""
    const matchesQuery =
      title.toLowerCase().includes(query.toLowerCase()) ||
      authors.toLowerCase().includes(query.toLowerCase())
    return matchesQuery
  })

  const toggleSelect = (id, e) => {
    e.stopPropagation()
    setSelectedPaperIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    )
  }

  const getStatusColor = (status) => {
    switch (status) {
      case "ready":
        return "#14b8a6" // Accent/Teal
      case "processing":
        return "#3b82f6" // Blue
      case "failed":
        return "#ef4444" // Red
      default:
        return "#f59e0b" // Yellow
    }
  }

  return (
    <div className="flex h-full flex-col bg-background-secondary">
      <div className="flex h-16 shrink-0 items-center justify-between border-b border-border bg-surface px-4">
        <div className="flex items-center gap-3">
          <button
            onClick={() => setShowSources(false)}
            className="hidden lg:grid h-8 w-8 place-items-center rounded-[10px] border border-border text-text-secondary hover:bg-background-secondary hover:text-text-primary transition-colors duration-200"
            aria-label="Collapse sources"
          >
            <PanelLeft size={16} />
          </button>
          <div>
            <h2 className="font-display text-sm font-semibold uppercase tracking-wide text-text-secondary">
              Sources
            </h2>
            <p className="text-xs text-text-secondary">{selectedPaperIds.length} selected</p>
          </div>
        </div>
        <Button size="sm" className="rounded-[12px] h-9" onClick={() => setShowUpload(true)}>
          <Plus size={16} /> Add
        </Button>
      </div>

      <div className="px-4 py-3 shrink-0">
        <div className="relative">
          <Search size={16} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-text-secondary" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search papers..."
            className="w-full rounded-[16px] border border-border bg-surface py-2 pl-9 pr-3 text-sm text-text-primary placeholder:text-text-secondary/60 focus:border-primary/60 focus:outline-none"
          />
        </div>
      </div>

      {loadingPapers && papers.length === 0 ? (
        <div className="flex-1 flex flex-col items-center justify-center text-text-secondary">
          <Loader2 size={24} className="animate-spin text-primary mb-2" />
          <p className="text-xs">Loading library...</p>
        </div>
      ) : (
        <div className="flex-1 space-y-2 overflow-y-auto px-4 pb-4">
          <AnimatePresence initial={false}>
            {filtered.map((p) => {
              const isSelected = selectedPaperIds.includes(p.paper_id)
              const isActive = p.paper_id === activePaperId
              const statusColor = getStatusColor(p.status)

              return (
                <motion.div
                  key={p.paper_id}
                  layout
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  onClick={() => setActivePaperId(p.paper_id)}
                  className={cn(
                    "flex w-full items-center gap-3 rounded-[16px] border p-3 text-left transition-colors duration-200 cursor-pointer",
                    isActive
                      ? "border-primary bg-primary/5"
                      : isSelected
                      ? "border-border bg-surface/50"
                      : "border-border bg-surface hover:bg-background-secondary",
                  )}
                >
                  <div
                    className="grid h-9 w-9 shrink-0 place-items-center rounded-[12px] relative"
                    style={{ background: statusColor + "22" }}
                  >
                    <FileText size={16} style={{ color: statusColor }} />
                    {p.status === "processing" && (
                      <span className="absolute -bottom-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-blue-500 text-[10px] text-white animate-spin">
                        ⚙️
                      </span>
                    )}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className={cn("truncate text-sm text-text-primary", isActive && "font-semibold")}>
                      {p.title || p.filename}
                    </p>
                    <p className="text-xs text-text-secondary truncate mt-0.5">
                      {p.authors || "Unknown Authors"}
                    </p>
                    <p className="text-[10px] font-medium tracking-wide uppercase mt-1" style={{ color: statusColor }}>
                      {p.status}
                    </p>
                  </div>
                  <button
                    onClick={(e) => toggleSelect(p.paper_id, e)}
                    className={cn(
                      "grid h-5 w-5 shrink-0 place-items-center rounded-md border transition-all duration-200",
                      isSelected ? "border-transparent bg-primary text-white" : "border-border hover:border-text-secondary"
                    )}
                    aria-label="Toggle selection"
                  >
                    {isSelected && <Check size={12} />}
                  </button>
                </motion.div>
              )
            })}
          </AnimatePresence>
          {filtered.length === 0 && (
            <p className="py-8 text-center text-sm text-text-secondary">No papers found.</p>
          )}
        </div>
      )}

      {showUpload && (
        <UploadDialog
          onClose={() => setShowUpload(false)}
          onUploadSuccess={() => fetchPapers(true)}
        />
      )}
    </div>
  )
}
