import { motion } from 'framer-motion'
import { CONFIG } from '../../data/config'
import { useScrollReveal } from '../../hooks'

export default function Education() {
  const [ref, visible] = useScrollReveal()

  return (
    <section id="education" className="py-24 md:py-32">
      <div className="section-container" ref={ref}>
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={visible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="section-title text-text-primary mb-12 md:mb-16"
        >
          Education
        </motion.h2>

        <div className="flex flex-col gap-10">
          {CONFIG.education.map((edu, i) => (
            <motion.div
              key={edu.degree}
              initial={{ opacity: 0, y: 30 }}
              animate={visible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="border-b border-border-subtle pb-10 last:border-0"
            >
              <p className="text-sm text-text-muted font-medium mb-3">{edu.period}</p>
              <h3 className="font-display font-extrabold text-xl md:text-2xl text-text-primary mb-2">
                {edu.degree}
              </h3>
              <p className="text-base text-text-secondary font-body">{edu.school}</p>
              {edu.gpa && (
                <p className="text-sm text-text-muted mt-1">{edu.gpa}</p>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
