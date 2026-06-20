import {
  FileText,
  FileType,
  Presentation,
  Sheet,
  Table,
  Hash,
  Youtube,
  Globe,
  AudioLines,
  Type,
} from "lucide-react"

export const typeMeta = {
  PDF: { icon: FileText, color: "#4DA3FF" },
  DOCX: { icon: FileType, color: "#22D3EE" },
  PPTX: { icon: Presentation, color: "#7C3AED" },
  XLSX: { icon: Sheet, color: "#38BDF8" },
  CSV: { icon: Table, color: "#4DA3FF" },
  TXT: { icon: FileText, color: "#94A3B8" },
  MD: { icon: Hash, color: "#22D3EE" },
  Markdown: { icon: Hash, color: "#22D3EE" },
  YouTube: { icon: Youtube, color: "#7C3AED" },
  Website: { icon: Globe, color: "#4DA3FF" },
  Audio: { icon: AudioLines, color: "#38BDF8" },
  Text: { icon: Type, color: "#94A3B8" },
}

export function getMeta(type) {
  return typeMeta[type] || { icon: FileText, color: "#94A3B8" }
}
