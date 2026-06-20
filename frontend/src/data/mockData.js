export const dashboardStats = [
  { id: "sources", label: "Sources Uploaded", value: 248, delta: "+12 this week", icon: "FileStack" },
  { id: "sessions", label: "Research Sessions", value: 36, delta: "+4 this week", icon: "Compass" },
  { id: "reports", label: "Reports Generated", value: 19, delta: "+3 this week", icon: "FileText" },
  { id: "citations", label: "Citations Extracted", value: 1842, delta: "+210 this week", icon: "Quote" },
]

export const activityData = [
  { month: "Jan", sources: 18, citations: 120 },
  { month: "Feb", sources: 24, citations: 210 },
  { month: "Mar", sources: 31, citations: 280 },
  { month: "Apr", sources: 28, citations: 240 },
  { month: "May", sources: 42, citations: 360 },
  { month: "Jun", sources: 55, citations: 480 },
]

export const sourceTypeData = [
  { name: "PDF", value: 112, color: "var(--color-primary)" },
  { name: "DOCX", value: 68, color: "var(--color-secondary)" },
  { name: "TXT", value: 42, color: "var(--color-accent)" },
  { name: "Raw Text", value: 26, color: "var(--color-text-secondary)" },
]

export const recentActivity = [
  { id: 1, action: "Generated a report", target: "Climate Policy Review 2026", time: "12 minutes ago", type: "report" },
  { id: 2, action: "Uploaded 4 sources to", target: "Quantum Computing Notebook", time: "1 hour ago", type: "upload" },
  { id: 3, action: "Compared papers in", target: "Neural Networks Primer", time: "3 hours ago", type: "compare" },
  { id: 4, action: "Extracted 38 citations from", target: "Genomics Survey", time: "Yesterday", type: "citation" },
  { id: 5, action: "Built a mind map for", target: "Macroeconomics 101", time: "Yesterday", type: "mindmap" },
  { id: 6, action: "Generated a quiz for", target: "World History Notes", time: "2 days ago", type: "quiz" },
]

export const notebooks = [
  { id: "nb-1", title: "Quantum Computing Notebook", sources: 14, updated: "2h ago" },
  { id: "nb-2", title: "Climate Policy Review 2026", sources: 22, updated: "5h ago" },
  { id: "nb-3", title: "Neural Networks Primer", sources: 9, updated: "1d ago" },
  { id: "nb-4", title: "Genomics Survey", sources: 31, updated: "2d ago" },
  { id: "nb-5", title: "Macroeconomics 101", sources: 12, updated: "3d ago" },
  { id: "nb-6", title: "World History Notes", sources: 18, updated: "4d ago" },
]

export const sources = [
  { id: "s1", name: "Quantum Supremacy.pdf", type: "PDF", size: "2.4 MB", collection: "Core Papers", selected: true },
  { id: "s2", name: "Qubit Architectures.docx", type: "DOCX", size: "880 KB", collection: "Core Papers", selected: true },
  { id: "s3", name: "Error Correction Theory.pdf", type: "PDF", size: "1.8 MB", collection: "Core Papers", selected: true },
  { id: "s4", name: "field-notes.txt", type: "TXT", size: "12 KB", collection: "Notes", selected: false },
  { id: "s5", name: "research-summary.txt", type: "TXT", size: "8 KB", collection: "Notes", selected: true },
  { id: "s6", name: "Pasted research notes", type: "Text", size: "3 KB", collection: "Notes", selected: false },
  { id: "s7", name: "Benchmark Analysis.docx", type: "DOCX", size: "640 KB", collection: "Core Papers", selected: true },
  { id: "s8", name: "Literature review draft.pdf", type: "PDF", size: "3.2 MB", collection: "Drafts", selected: false },
]

export const collections = ["All", "Core Papers", "Notes", "Drafts"]

export const chatHistory = [
  {
    id: "m1",
    role: "user",
    content: "What are the main approaches to quantum error correction discussed across my sources?",
  },
  {
    id: "m2",
    role: "assistant",
    content:
      "Across your sources, three main approaches to quantum error correction emerge: surface codes, which arrange qubits in a 2D lattice for high fault tolerance; concatenated codes, which recursively nest simpler codes; and bosonic codes, which encode information in continuous-variable systems. The benchmark data shows surface codes currently offer the most favorable threshold-to-overhead ratio.",
    citations: [
      { id: "c1", source: "Quantum Supremacy.pdf", page: "p. 12" },
      { id: "c2", source: "Error Correction Theory.pdf", page: "p. 8" },
      { id: "c3", source: "Benchmark Analysis.docx", page: "§2" },
    ],
  },
  {
    id: "m3",
    role: "user",
    content: "Which architecture had the best benchmark results?",
  },
  {
    id: "m4",
    role: "assistant",
    content:
      "The superconducting transmon architecture led the benchmarks with a 0.12% physical error rate and the longest coherence time at 280 microseconds, outperforming trapped-ion and photonic systems in your dataset.",
    citations: [
      { id: "c4", source: "Benchmark Analysis.docx", page: "§1" },
      { id: "c5", source: "field-notes.txt", page: "lines 40–88" },
    ],
  },
]

export const suggestedPrompts = [
  "Summarize the key findings across all sources",
  "Compare the main arguments across papers",
  "What are the open research questions?",
  "Generate 5 quiz questions on error correction",
]

export const studioActions = [
  { id: "summary", title: "Summary", desc: "Concise overview of all selected sources", icon: "FileText" },
  { id: "citations", title: "Citations", desc: "Extract and format source citations", icon: "Quote" },
  { id: "flashcards", title: "Flashcards", desc: "Study cards from your material", icon: "Layers" },
  { id: "mindmap", title: "Mind Maps", desc: "Visual concept connections", icon: "Network" },
  { id: "quiz", title: "Quiz", desc: "Test your understanding", icon: "ListChecks" },
  { id: "reports", title: "Reports", desc: "Structured long-form document", icon: "FileBarChart" },
]

export const advancedFlows = [
  { id: "multi-doc", title: "Multi-document Analysis", desc: "Synthesize insights across selected sources", icon: "Files" },
  { id: "compare", title: "Cross-paper Comparison", desc: "Side-by-side argument and method comparison", icon: "GitCompare" },
  { id: "citation-extract", title: "Citation Extraction", desc: "Pull formatted references from documents", icon: "BookOpen" },
  { id: "equations", title: "Equation Analysis", desc: "Parse and explain mathematical notation", icon: "Sigma" },
  { id: "report-gen", title: "Report Generation", desc: "Build a structured research report", icon: "ScrollText" },
]

export const languages = [
  { code: "en", label: "English", native: "English" },
  { code: "hi", label: "Hindi", native: "हिन्दी" },
  { code: "te", label: "Telugu", native: "తెలుగు" },
]

export const uploadTypes = [
  { type: "PDF", icon: "FileText" },
  { type: "DOCX", icon: "FileType" },
  { type: "TXT", icon: "FileText" },
  { type: "Raw Text", icon: "Type" },
]

export const quickActions = [
  { id: "upload", label: "Upload sources", icon: "Upload", to: "/workspace" },
  { id: "notebook", label: "New notebook", icon: "Plus", to: "/workspace" },
  { id: "summary", label: "Generate summary", icon: "FileText", to: "/workspace" },
  { id: "citations", label: "Extract citations", icon: "Quote", to: "/workspace" },
]
