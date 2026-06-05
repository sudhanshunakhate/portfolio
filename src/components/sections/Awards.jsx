import { motion } from 'framer-motion'
import { ExternalLink } from 'lucide-react'
import { CONFIG } from '../../data/config'
import { useScrollReveal } from '../../hooks'

export default function Awards() {
  const [ref, visible] = useScrollReveal()

  return (
    <section id="award" className="py-24 md:py-32 bg-bg-secondary">
      <div className="section-container" ref={ref}>
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={visible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="section-title text-text-primary mb-12 md:mb-16"
        >
          Honors &<br />Awards
        </motion.h2>

        <div className="flex flex-col gap-0 divide-y divide-border-subtle">
          {CONFIG.certifications.map((cert, i) => (
            <motion.a
              key={cert.name}
              href="#"
              initial={{ opacity: 0, x: -20 }}
              animate={visible ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="group flex items-center justify-between py-5 hover:opacity-70 transition-opacity"
            >
              <div>
                <p className="text-xs font-semibold text-text-muted uppercase tracking-wider mb-1">
                  {cert.issuer}
                </p>
                <p className="font-display font-bold text-base md:text-lg text-text-primary">
                  {cert.name}
                </p>
              </div>
              <div className="flex items-center gap-3 flex-shrink-0">
                <span className="text-xs text-text-muted">{cert.year}</span>
                <ExternalLink size={14} className="text-text-muted opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  )
}
