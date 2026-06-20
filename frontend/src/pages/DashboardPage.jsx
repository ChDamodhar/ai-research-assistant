import { useState, useEffect } from "react"
import { Link } from "react-router-dom"
import { motion } from "framer-motion"
import {
  FileStack,
  Compass,
  FileText,
  Quote,
  Upload,
  ArrowUpRight,
  Plus,
  Network,
  ListChecks,
  GitCompare,
  Loader2,
} from "lucide-react"
import * as Icons from "lucide-react"
import {
  AreaChart,
  Area,
  ResponsiveContainer,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts"
import Card from "../components/ui/Card.jsx"
import Button from "../components/ui/Button.jsx"
import { reportsApi } from "../api/reports"
import {
  activityData,
  sourceTypeData,
  recentActivity,
  quickActions,
} from "../data/mockData.js"
import { useAuth } from "../context/AuthContext.jsx"

const iconMap = { FileStack, Compass, FileText, Quote }
const activityIcon = {
  report: FileText,
  upload: Upload,
  compare: GitCompare,
  citation: Quote,
  mindmap: Network,
  quiz: ListChecks,
}

function ChartTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null
  return (
    <div className="card-surface rounded-[16px] px-3 py-2 text-xs">
      <p className="mb-1 font-medium text-text-primary">{label}</p>
      {payload.map((p) => (
        <p key={p.name} style={{ color: p.color || p.fill }}>
          {p.name}: {p.value}
        </p>
      ))}
    </div>
  )
}

export default function DashboardPage() {
  const { user } = useAuth()
  const firstName = user?.name?.split(" ")[0] || "Researcher"

  const [stats, setStats] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchStats() {
      try {
        const res = await reportsApi.getDashboard()
        setStats(res.data)
      } catch (err) {
        console.error("Failed to load dashboard stats", err)
      } finally {
        setLoading(false)
      }
    }
    fetchStats()
  }, [])

  if (loading) {
    return (
      <div className="flex h-[calc(100vh-4rem)] items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    )
  }

  const dynamicStats = [
    { id: "s1", label: "Total Papers", value: stats?.total_papers || 0, delta: "+12%", icon: "FileStack" },
    { id: "s2", label: "Ready Papers", value: stats?.ready_papers || 0, delta: "+15%", icon: "Compass" },
    { id: "s3", label: "Reports Generated", value: stats?.total_reports || 0, delta: "+8%", icon: "FileText" },
    { id: "s4", label: "Q&A Interactions", value: stats?.total_qa_interactions || 0, delta: "+24%", icon: "Quote" },
  ]

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end"
      >
        <div>
          <h1 className="font-display text-3xl font-semibold tracking-tight text-text-primary">
            Welcome back, {firstName}
          </h1>
          <p className="mt-1 text-text-secondary">Here&apos;s an overview of your research activity.</p>
        </div>
        <Link to="/workspace">
          <Button>
            <Plus size={18} /> New Notebook
          </Button>
        </Link>
      </motion.div>

      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {dynamicStats.map((s, i) => {
          const Icon = iconMap[s.icon]
          return (
            <motion.div
              key={s.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.06 }}
            >
              <Card hover className="p-5">
                <div className="flex items-start justify-between">
                  <div className="grid h-11 w-11 place-items-center rounded-[16px] bg-primary/10">
                    <Icon size={20} className="text-primary" />
                  </div>
                  <span className="flex items-center gap-1 text-xs text-accent">
                    <ArrowUpRight size={12} /> {s.delta}
                  </span>
                </div>
                <p className="mt-4 font-display text-3xl font-semibold text-text-primary">
                  {s.value.toLocaleString()}
                </p>
                <p className="mt-1 text-sm text-text-secondary">{s.label}</p>
              </Card>
            </motion.div>
          )
        })}
      </div>

      <Card className="mb-6 p-5">
        <h3 className="mb-3 font-display text-lg font-semibold text-text-primary">Quick actions</h3>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {quickActions.map((action) => {
            const Icon = Icons[action.icon] || Icons.Sparkles
            return (
              <Link key={action.id} to={action.to}>
                <div className="flex flex-col items-center gap-2 rounded-[16px] border border-border bg-background-secondary p-4 text-center transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/30">
                  <div className="grid h-10 w-10 place-items-center rounded-[14px] bg-primary/10">
                    <Icon size={18} className="text-primary" />
                  </div>
                  <span className="text-xs font-medium text-text-primary">{action.label}</span>
                </div>
              </Link>
            )
          })}
        </div>
      </Card>

      <div className="mb-6 grid grid-cols-1 gap-4 lg:grid-cols-3">
        <Card className="p-6 lg:col-span-2">
          <h3 className="font-display text-lg font-semibold text-text-primary">Research trends</h3>
          <p className="mb-4 text-sm text-text-secondary">Sources and citations over the last 6 months</p>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={activityData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="gSources" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="var(--color-primary)" stopOpacity={0.35} />
                    <stop offset="100%" stopColor="var(--color-primary)" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="gCit" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="var(--color-accent)" stopOpacity={0.35} />
                    <stop offset="100%" stopColor="var(--color-accent)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" vertical={false} />
                <XAxis dataKey="month" stroke="var(--color-text-secondary)" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="var(--color-text-secondary)" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip content={<ChartTooltip />} />
                <Area type="monotone" dataKey="citations" stroke="var(--color-accent)" strokeWidth={2} fill="url(#gCit)" />
                <Area type="monotone" dataKey="sources" stroke="var(--color-primary)" strokeWidth={2} fill="url(#gSources)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card className="p-6">
          <h3 className="font-display text-lg font-semibold text-text-primary">Sources by type</h3>
          <p className="mb-2 text-sm text-text-secondary">Distribution across your library</p>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={sourceTypeData}
                  dataKey="value"
                  nameKey="name"
                  innerRadius={50}
                  outerRadius={80}
                  paddingAngle={3}
                  stroke="none"
                >
                  {sourceTypeData.map((e) => (
                    <Cell key={e.name} fill={e.color} />
                  ))}
                </Pie>
                <Tooltip content={<ChartTooltip />} />
                <Legend iconType="circle" wrapperStyle={{ fontSize: 12, color: "var(--color-text-secondary)" }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <Card className="p-6 lg:col-span-1">
          <h3 className="mb-4 font-display text-lg font-semibold text-text-primary">Activity timeline</h3>
          <div className="flex flex-col gap-4">
            {recentActivity.map((a) => {
              const Icon = activityIcon[a.type] || FileText
              return (
                <div key={a.id} className="flex gap-3">
                  <div className="grid h-9 w-9 shrink-0 place-items-center rounded-[14px] border border-border bg-background-secondary">
                    <Icon size={16} className="text-primary" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm text-text-primary">
                      {a.action} <span className="font-medium text-accent">{a.target}</span>
                    </p>
                    <p className="text-xs text-text-secondary">{a.time}</p>
                  </div>
                </div>
              )
            })}
          </div>
        </Card>

        <Card className="p-6 lg:col-span-2">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="font-display text-lg font-semibold text-text-primary">Recent Papers</h3>
            <Link to="/workspace" className="text-sm text-primary hover:underline">
              View all
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {stats?.recent_papers?.map((nb) => (
              <Link key={nb.paper_id} to={`/workspace/${nb.paper_id}`}>
                <div className="group flex items-center gap-3 rounded-[16px] border border-border bg-background-secondary p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/30">
                  <div className="grid h-11 w-11 shrink-0 place-items-center rounded-[16px] bg-primary/10">
                    <FileStack size={20} className="text-primary" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium text-text-primary">{nb.title || "Untitled Paper"}</p>
                    <p className="text-xs text-text-secondary">
                      Status: {nb.status} · {new Date(nb.upload_date).toLocaleDateString()}
                    </p>
                  </div>
                  <ArrowUpRight size={16} className="text-text-secondary transition-colors group-hover:text-primary" />
                </div>
              </Link>
            ))}
            {(!stats?.recent_papers || stats.recent_papers.length === 0) && (
              <p className="col-span-2 text-center text-sm text-text-secondary py-6">No recent papers found.</p>
            )}
          </div>
        </Card>
      </div>
    </div>
  )
}
