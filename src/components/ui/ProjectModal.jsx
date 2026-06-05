import { motion, AnimatePresence } from 'framer-motion'
import { X, Github, ExternalLink, Lock } from 'lucide-react'

export default function ProjectModal({ project, onClose }) {
  if (!project) return null

  const cs = project.caseStudy
  const isPrivate = !project.github && !project.html_url

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
        onClick={onClose}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.92, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.92, y: 20 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          className="w-full max-w-2xl max-h-[85vh] overflow-y-auto p-8 relative bg-bg-primary border border-border-strong rounded-2xl shadow-2xl"
          onClick={e => e.stopPropagation()}
        >
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-lg text-text-muted hover:text-text-primary hover:bg-bg-primary transition-colors"
            aria-label="Close"
          >
            <X size={20} />
          </button>

          <div className="flex items-start gap-3 mb-4">
            {isPrivate && (
              <span className="flex items-center gap-1 text-xs font-mono px-2 py-1 rounded-full bg-bg-primary border border-border-subtle text-text-muted">
                <Lock size={10} /> Confidential
              </span>
            )}
            {project.featured && (
              <span className="text-xs font-mono px-2 py-1 rounded-full bg-brand-blue/20 text-brand-blue border border-brand-blue/30">
                Featured
              </span>
            )}
          </div>

          <h2 className="font-display font-bold text-2xl text-text-primary mb-2">{project.title || project.name}</h2>
          <p className="text-text-secondary font-body leading-relaxed mb-6">{project.description}</p>

          {cs && (
            <div className="flex flex-col gap-5 mb-6">
              {[
                { label: 'Problem',  text: cs.problem,  color: '#EC4899' },
                { label: 'Solution', text: cs.solution, color: '#2563EB' },
                { label: 'Impact',   text: cs.impact,   color: '#10B981' },
              ].map(({ label, text, color }) => (
                <div key={label} className="border-l-2 pl-4" style={{ borderColor: color }}>
                  <p className="font-display font-semibold text-sm mb-1" style={{ color }}>{label}</p>
                  <p className="text-text-secondary text-sm font-body leading-relaxed">{text}</p>
                </div>
              ))}
              {cs.stack && (
                <div>
                  <p className="font-display font-semibold text-sm text-brand-violet mb-2">Tech Stack</p>
                  <div className="flex flex-wrap gap-2">
                    {cs.stack.map(t => (
                      <span key={t} className="font-mono text-xs px-2.5 py-1 rounded-full bg-bg-primary border border-border-subtle text-text-secondary">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          <div className="flex flex-wrap gap-2 mb-6">
            {(project.tech || []).map(t => (
              <span key={t} className="font-mono text-xs px-2.5 py-1 rounded-md bg-bg-primary border border-border-subtle text-text-muted">
                {t}
              </span>
            ))}
          </div>

          <div className="flex gap-3">
            {(project.github || project.html_url) && (
              <a
                href={project.github || project.html_url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 rounded-lg border border-border-subtle hover:border-brand-blue/50 text-sm font-medium transition-colors"
              >
                <Github size={16} /> View Code
              </a>
            )}
            {(project.live || project.homepage) && (
              <a
                href={project.live || project.homepage}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 rounded-lg bg-brand-blue/20 border border-brand-blue/30 text-brand-blue text-sm font-medium hover:bg-brand-blue/30 transition-colors"
              >
                <ExternalLink size={16} /> Live Demo
              </a>
            )}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}
