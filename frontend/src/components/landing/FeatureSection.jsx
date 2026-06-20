import { motion } from "framer-motion"
import { cn } from "../../lib/cn.js"

export default function FeatureSection({ feature, index }) {
  const reversed = index % 2 === 1
  const Icon = feature.icon
  return (
    <div
      className={cn(
        "flex flex-col items-center gap-10 lg:gap-16",
        reversed ? "lg:flex-row-reverse" : "lg:flex-row",
      )}
    >
      <motion.div
        className="flex-1"
        initial={{ opacity: 0, x: reversed ? 40 : -40 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.6 }}
      >
        <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-border bg-surface px-4 py-1.5">
          <Icon size={16} className="text-accent" />
          <span className="text-xs font-medium text-text-secondary">{feature.tag}</span>
        </div>
        <h3 className="font-display text-3xl font-semibold tracking-tight text-balance text-text-primary md:text-4xl">
          {feature.title}
        </h3>
        <p className="mt-4 max-w-md text-base leading-relaxed text-text-secondary">{feature.desc}</p>
        <ul className="mt-6 space-y-3">
          {feature.points.map((p) => (
            <li key={p} className="flex items-start gap-3 text-sm text-text-secondary">
              <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
              {p}
            </li>
          ))}
        </ul>
      </motion.div>

      <motion.div
        className="flex-1"
        initial={{ opacity: 0, scale: 0.98 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.6, delay: 0.1 }}
      >
        <div className="card-surface relative overflow-hidden rounded-[20px] p-6">
          {feature.visual}
        </div>
      </motion.div>
    </div>
  )
}
