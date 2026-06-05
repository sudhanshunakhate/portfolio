import { motion } from 'framer-motion'
import { MapPin, Zap } from 'lucide-react'
import { CONFIG } from '../../data/config'
import { useScrollReveal, useCountUp } from '../../hooks'

function StatCard({ label, value, suffix, start, decimals = 0 }) {
  const count = useCountUp(value, 2000, start, decimals)
  const display = decimals ? `${count.toFixed(decimals)}${suffix}` : `${count}${suffix}`
  return (
    <div className="glass-card p-5 text-center transition-all duration-300 hover:scale-105">
      <div className="font-display font-extrabold text-3xl gradient-text">
        {display}
      </div>
      <div className="text-text-secondary text-sm mt-1 font-body">{label}</div>
    </div>
  )
}

export default function About() {
  const [ref, visible] = useScrollReveal()

  return (
    <section id="about" className="py-28 relative">
      {/* Blob */}
      <div className="blob w-72 h-72 bg-brand-pink/10 -top-20 right-1/4" />

      <div className="section-container">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={visible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="grid lg:grid-cols-2 gap-16 items-center"
        >
          {/* Left */}
          <div className="flex flex-col gap-6">
            <div>
              <p className="text-brand-violet font-mono text-sm font-medium mb-2 tracking-widest uppercase">About me</p>
              <h2 className="section-heading">
                Crafting the Future,{' '}
                <span className="gradient-text">One Line at a Time</span>
              </h2>
            </div>

            <p className="text-text-secondary leading-relaxed font-body text-lg">
              {CONFIG.aboutText}
            </p>

            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-3 text-text-secondary">
                <MapPin size={16} className="text-brand-violet flex-shrink-0" />
                <span className="font-body">{CONFIG.location}</span>
              </div>
              <div className="flex items-center gap-3 text-text-secondary">
                <Zap size={16} className="text-brand-emerald flex-shrink-0" />
                <span className="font-body">AI/ML · Full Stack · Enterprise Automation</span>
              </div>
            </div>

            <div className="flex flex-wrap gap-2 mt-2">
              {['Python', 'React', 'YOLO', 'FastAPI', 'Spring Boot', 'Power BI', 'TensorFlow', 'Docker'].map(t => (
                <span
                  key={t}
                  className="font-mono text-xs px-3 py-1.5 rounded-full bg-bg-card border border-border-subtle text-text-secondary hover:border-brand-violet/50 hover:text-text-primary transition-all"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>

          {/* Right — Stats grid */}
          <div className="grid grid-cols-2 gap-4">
            {CONFIG.aboutStats.map((s, i) => (
              <StatCard key={s.label} {...s} start={visible} />
            ))}

            {/* Education card */}
            {CONFIG.education.map(e => (
              <div key={e.degree} className="col-span-2 glass-card p-5">
                <p className="text-xs font-mono text-text-muted uppercase tracking-widest mb-1">Education</p>
                <p className="font-display font-semibold text-text-primary">{e.degree}</p>
                <div className="flex items-center justify-between mt-1">
                  <p className="text-text-secondary text-sm font-body">{e.school}</p>
                  <div className="flex gap-3 text-xs font-mono">
                    <span className="text-brand-emerald">{e.gpa}</span>
                    <span className="text-text-muted">{e.period}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
