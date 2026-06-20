import { motion } from "framer-motion"

const nodes = [
  { x: 12, y: 20 },
  { x: 28, y: 38 },
  { x: 18, y: 62 },
  { x: 40, y: 18 },
  { x: 52, y: 48 },
  { x: 64, y: 28 },
  { x: 78, y: 56 },
  { x: 88, y: 32 },
  { x: 70, y: 78 },
  { x: 34, y: 82 },
  { x: 90, y: 72 },
  { x: 8, y: 44 },
]

const edges = [
  [0, 1],
  [1, 2],
  [1, 4],
  [3, 4],
  [4, 5],
  [5, 6],
  [6, 7],
  [6, 8],
  [8, 10],
  [2, 9],
  [9, 8],
  [0, 11],
  [11, 2],
  [3, 5],
  [7, 10],
  [4, 9],
]

const equations = [
  { text: "ψ = α|0⟩ + β|1⟩", x: "8%", y: "30%" },
  { text: "E = mc²", x: "82%", y: "22%" },
  { text: "∇·E = ρ/ε₀", x: "70%", y: "70%" },
  { text: "P(A|B) = P(B|A)P(A)/P(B)", x: "14%", y: "76%" },
  { text: "∫ f(x) dx", x: "46%", y: "14%" },
  { text: "Σ wᵢxᵢ + b", x: "55%", y: "84%" },
]

export default function AnimatedBackground() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <div className="absolute -top-32 left-1/4 h-96 w-96 rounded-full bg-primary opacity-[0.04] blur-3xl animate-pulse-glow" />
      <div className="absolute top-1/3 -right-20 h-80 w-80 rounded-full bg-secondary opacity-[0.03] blur-3xl animate-pulse-glow" />
      <div className="absolute bottom-0 left-1/3 h-72 w-72 rounded-full bg-accent opacity-[0.03] blur-3xl animate-pulse-glow" />

      <svg className="absolute inset-0 h-full w-full opacity-[0.04]" preserveAspectRatio="none" viewBox="0 0 100 100">
        {edges.map(([a, b], i) => (
          <motion.line
            key={i}
            x1={nodes[a].x}
            y1={nodes[a].y}
            x2={nodes[b].x}
            y2={nodes[b].y}
            stroke="var(--color-primary)"
            strokeWidth="0.15"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 2, delay: i * 0.12 }}
          />
        ))}
        {nodes.map((n, i) => (
          <motion.circle
            key={i}
            cx={n.x}
            cy={n.y}
            r="0.7"
            fill="var(--color-accent)"
            initial={{ scale: 0 }}
            animate={{ scale: [1, 1.6, 1] }}
            transition={{ duration: 4, delay: i * 0.2, repeat: Infinity }}
          />
        ))}
      </svg>

      {equations.map((eq, i) => (
        <motion.span
          key={i}
          className="absolute font-mono text-sm text-text-secondary opacity-[0.04]"
          style={{ left: eq.x, top: eq.y }}
          animate={{ y: [0, -18, 0] }}
          transition={{ duration: 8 + i, repeat: Infinity, ease: "easeInOut" }}
        >
          {eq.text}
        </motion.span>
      ))}

      {[
        { x: "78%", y: "44%", d: 0 },
        { x: "20%", y: "48%", d: 1.5 },
        { x: "60%", y: "30%", d: 3 },
      ].map((c, i) => (
        <motion.div
          key={i}
          className="absolute h-16 w-12 rounded-lg border border-border bg-surface opacity-[0.04]"
          style={{ left: c.x, top: c.y }}
          animate={{ y: [0, -22, 0], rotate: [0, 4, 0] }}
          transition={{ duration: 9, delay: c.d, repeat: Infinity, ease: "easeInOut" }}
        />
      ))}
    </div>
  )
}
