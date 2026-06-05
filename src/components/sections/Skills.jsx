import { motion } from 'framer-motion'
import { CONFIG } from '../../data/config'
import { useScrollReveal } from '../../hooks'

const SOFT_SKILLS = [
  'Problem Solving', 'System Design', 'Team Collaboration',
  'Agile Development', 'Technical Leadership', 'Client Communication',
  'Data Analysis', 'Automation Strategy', 'Code Review',
  'Documentation', 'Mentoring', 'Project Management',
]

const HARD_SKILLS = Object.values(CONFIG.skills).flat()

export default function Skills() {
  const [ref, visible] = useScrollReveal()

  return (
    <section id="skill" className="py-24 md:py-32 bg-bg-secondary">
      <div className="section-container" ref={ref}>
        <div className="grid md:grid-cols-2 gap-16 md:gap-24">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={visible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <h3 className="font-display font-extrabold text-2xl md:text-3xl text-text-primary mb-8">
              Soft Skills
            </h3>
            <ul className="flex flex-col gap-3">
              {SOFT_SKILLS.map((skill, i) => (
                <motion.li
                  key={skill}
                  initial={{ opacity: 0, x: -15 }}
                  animate={visible ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.4, delay: i * 0.04 }}
                  className="text-sm md:text-base text-text-secondary font-body border-b border-border-subtle pb-3"
                >
                  {skill}
                </motion.li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={visible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.15 }}
          >
            <h3 className="font-display font-extrabold text-2xl md:text-3xl text-text-primary mb-8">
              Hard Skills
            </h3>
            <ul className="flex flex-wrap gap-2">
              {HARD_SKILLS.map((skill, i) => (
                <motion.li
                  key={skill}
                  initial={{ opacity: 0, scale: 0.92 }}
                  animate={visible ? { opacity: 1, scale: 1 } : {}}
                  transition={{ duration: 0.3, delay: i * 0.015 }}
                  className="text-xs md:text-sm font-display font-semibold text-text-primary border border-border-subtle px-2.5 py-1"
                >
                  {skill}
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
