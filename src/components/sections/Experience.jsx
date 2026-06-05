import { motion } from 'framer-motion'
import { CONFIG } from '../../data/config'
import { useScrollReveal } from '../../hooks'

const GRADIENTS = ['exp-gradient-0', 'exp-gradient-1', 'exp-gradient-2']

export default function Experience() {
  const [ref, visible] = useScrollReveal()

  return (
    <section id="experience" className="py-24 md:py-32">
      <div className="section-container" ref={ref}>
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={visible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="section-title text-text-primary mb-12 md:mb-16"
        >
          Work Experience
        </motion.h2>

        <div className="flex flex-col gap-6">
          {CONFIG.experience.map((exp, i) => (
            <motion.div
              key={exp.company}
              initial={{ opacity: 0, y: 40 }}
              animate={visible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.12 }}
              className={`experience-card ${GRADIENTS[i % GRADIENTS.length]}`}
            >
              <div className="grid md:grid-cols-[280px_1fr] gap-6 md:gap-10">
                <div>
                  <p className="text-sm text-text-muted font-medium mb-3">{exp.period}</p>
                  <h3 className="font-display font-extrabold text-xl md:text-2xl text-text-primary leading-tight mb-2">
                    {exp.role.split('·')[0].trim()}
                  </h3>
                  <p className="font-display font-bold text-base text-text-primary">{exp.company}</p>
                  <p className="text-xs text-text-muted mt-1">{exp.location}</p>
                </div>
                <p className="text-sm md:text-base text-text-secondary leading-relaxed font-body">
                  {exp.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
