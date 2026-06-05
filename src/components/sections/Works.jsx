import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ExternalLink, ArrowUpRight, ChevronDown } from 'lucide-react'
import { CONFIG } from '../../data/config'
import { useScrollReveal } from '../../hooks'
import ProjectModal from '../ui/ProjectModal'

const enterpriseAsProjects = CONFIG.enterpriseProjects.map(p => ({
  ...p,
  category: 'Enterprise',
  featured: false,
  tech: p.tech,
  github: '',
  live: '',
}))

const allProjects = [...CONFIG.manualProjects, ...enterpriseAsProjects]

const spotlightProjects = CONFIG.spotlightProjects
  .map(id => allProjects.find(p => p.id === id))
  .filter(Boolean)

const moreProjects = allProjects.filter(
  p => !CONFIG.spotlightProjects.includes(p.id)
)

const CARD_CLASSES = ['work-preview-0', 'work-preview-1', 'work-preview-2', 'work-preview-3', 'work-preview-4', 'work-preview-5']

function ProjectCard({ project, index, visible, onSelect }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 50 }}
      animate={visible ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="work-card bg-bg-primary group"
    >
      <div className={`h-48 md:h-64 ${CARD_CLASSES[index % CARD_CLASSES.length]} relative overflow-hidden`}>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="font-display font-extrabold text-4xl md:text-6xl text-text-primary/10 uppercase tracking-widest">
            {project.title.split(' ')[0]}
          </span>
        </div>
        <div className="absolute top-4 right-4 flex gap-2">
          {project.github && (
            <a href={project.github} target="_blank" rel="noopener noreferrer"
              className="px-3 py-1.5 text-xs font-semibold bg-bg-primary/90 rounded-full hover:bg-bg-primary transition-colors flex items-center gap-1">
              GitHub <ExternalLink size={11} />
            </a>
          )}
          {project.live && (
            <a href={project.live} target="_blank" rel="noopener noreferrer"
              className="px-3 py-1.5 text-xs font-semibold bg-bg-primary/90 rounded-full hover:bg-bg-primary transition-colors flex items-center gap-1">
              Visit Live <ExternalLink size={11} />
            </a>
          )}
          <button
            onClick={() => onSelect(project)}
            className="px-3 py-1.5 text-xs font-semibold bg-text-primary text-bg-primary rounded-full hover:opacity-80 transition-opacity flex items-center gap-1"
          >
            Learn More <ArrowUpRight size={11} />
          </button>
        </div>
      </div>

      <div className="p-6 md:p-8">
        <div className="flex flex-wrap gap-2 mb-4">
          <span className="text-xs font-semibold px-2.5 py-1 rounded-full border border-border-subtle text-text-muted">
            {project.category}
          </span>
          {project.tech?.slice(0, 4).map(t => (
            <span key={t} className="text-xs font-medium px-2.5 py-1 rounded-full bg-bg-secondary text-text-secondary">
              {t}
            </span>
          ))}
        </div>
        <h3 className="font-display font-extrabold text-xl md:text-2xl text-text-primary mb-3">
          {project.title}
        </h3>
        <p className="text-sm text-text-secondary leading-relaxed font-body">
          {project.description}
          {project.caseStudy && (
            <button
              onClick={() => onSelect(project)}
              className="ml-1 font-semibold text-text-primary hover:opacity-70 transition-opacity"
            >
              Read More
            </button>
          )}
        </p>
      </div>
    </motion.article>
  )
}

export default function Works() {
  const [ref, visible] = useScrollReveal()
  const [selected, setSelected] = useState(null)
  const [showMore, setShowMore] = useState(false)

  return (
    <section id="work" className="py-24 md:py-32">
      <div className="section-container" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={visible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-12 md:mb-16"
        >
          <h2 className="section-title text-text-primary mb-3">Works</h2>
          <p className="text-sm text-text-muted font-medium">Exclusively built by me.</p>
        </motion.div>

        <div className="flex flex-col gap-10">
          {spotlightProjects.map((project, i) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={i}
              visible={visible}
              onSelect={setSelected}
            />
          ))}
        </div>

        {moreProjects.length > 0 && (
          <div className="mt-12 flex flex-col items-center">
            <button
              onClick={() => setShowMore(v => !v)}
              className="inline-flex items-center gap-2 text-sm font-semibold text-text-primary border-b-2 border-text-primary pb-0.5 hover:opacity-70 transition-opacity"
            >
              {showMore ? 'Show less' : `See more projects (${moreProjects.length})`}
              <ChevronDown
                size={16}
                className={`transition-transform duration-300 ${showMore ? 'rotate-180' : ''}`}
              />
            </button>

            <AnimatePresence>
              {showMore && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.45, ease: [0.76, 0, 0.24, 1] }}
                  className="w-full overflow-hidden"
                >
                  <div className="flex flex-col gap-10 pt-10">
                    {moreProjects.map((project, i) => (
                      <ProjectCard
                        key={project.id}
                        project={project}
                        index={i}
                        visible={showMore}
                        onSelect={setSelected}
                      />
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )}
      </div>

      <AnimatePresence>
        {selected && (
          <ProjectModal project={selected} onClose={() => setSelected(null)} />
        )}
      </AnimatePresence>
    </section>
  )
}
