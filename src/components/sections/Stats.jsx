import { motion } from 'framer-motion'
import { Clock, Rocket, BarChart3, Brain, Zap, CheckCircle2 } from 'lucide-react'
import { CONFIG } from '../../data/config'
import { useScrollReveal, useCountUp } from '../../hooks'

const ICON_MAP = {
  Clock,
  Rocket,
  BarChart3,
  Brain,
  Zap,
  CheckCircle2,
}

function StatItem({ stat, start, index }) {
  const raw = stat.multiplier ? stat.value * stat.multiplier : stat.value
  const count = useCountUp(raw, 2200, start, stat.decimals)
  const Icon = ICON_MAP[stat.icon] || Zap

  const display = stat.multiplier
    ? `${Math.round(count / 1000)}${stat.suffix}`
    : stat.decimals
      ? `${count.toFixed(stat.decimals)}${stat.suffix}`
      : `${count}${stat.suffix}`

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={start ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: index * 0.08, duration: 0.5 }}
      className="glass-card p-6 text-center group hover:scale-105 hover:border-brand-blue/40 transition-all duration-300"
    >
      <div className="flex justify-center mb-3">
        <div className="p-2.5 rounded-xl bg-brand-blue/10 text-brand-blue group-hover:scale-110 transition-transform duration-300">
          <Icon size={22} strokeWidth={1.75} />
        </div>
      </div>
      <div className="font-display font-extrabold text-3xl md:text-4xl gradient-text">
        {display}
      </div>
      <div className="text-text-secondary text-sm mt-2 font-body">{stat.label}</div>
    </motion.div>
  )
}

export default function Stats() {
  const [ref, visible] = useScrollReveal()

  return (
    <section id="stats" className="py-20 relative">
      <div className="section-container">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={visible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {CONFIG.impactStats.map((stat, i) => (
              <StatItem key={stat.label} stat={stat} start={visible} index={i} />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
