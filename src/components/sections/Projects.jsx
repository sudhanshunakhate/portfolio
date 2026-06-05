import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Github, ExternalLink, Star, GitFork, Lock, Loader2, ArrowUpRight } from 'lucide-react'
import { CONFIG } from '../../data/config'
import { useGitHub, useScrollReveal } from '../../hooks'
import ProjectModal from '../ui/ProjectModal'

const LANG_COLORS = {
  JavaScript: '#F7DF1E', TypeScript: '#3178C6', Python: '#3776AB',
  Java: '#ED8B00', HTML: '#E34F26', CSS: '#1572B6', Go: '#00ADD8',
  Rust: '#BE4B0D', Vue: '#4FC08D', Shell: '#89E051',
}

function ProjectCard({ project, index, onSelect }) {
  const isGitHubRepo = project.stargazers_count !== undefined && typeof project.id === 'number'
  const title       = project.title || project.name
  const description = project.description || 'No description provided.'
  const tech        = project.tech || (project.language ? [project.language] : [])
  const stars       = project.stargazers_count
  const forks       = project.forks_count
  const githubUrl   = project.github || project.html_url
  const liveUrl     = project.live || project.homepage
  const highlight   = project.highlight || LANG_COLORS[project.language] || '#2563EB'
  const isPrivate   = !githubUrl && !isGitHubRepo
  const hasCaseStudy = !!project.caseStudy

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ delay: index * 0.08, duration: 0.5 }}
      whileHover={{ y: -8 }}
      className="glass-card p-6 flex flex-col gap-4 group hover:shadow-[0_20px_60px_rgba(37,99,235,0.2)] transition-all duration-300 cursor-pointer"
      onClick={() => hasCaseStudy && onSelect(project)}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex flex-col gap-1.5 flex-1">
          <div className="flex items-center gap-2 flex-wrap">
            {project.featured && (
              <span className="text-[10px] font-mono font-medium px-2 py-0.5 rounded-full bg-brand-blue/20 text-brand-blue border border-brand-blue/30">
                Featured
              </span>
            )}
            {isPrivate && (
              <span className="text-[10px] font-mono font-medium px-2 py-0.5 rounded-full bg-bg-primary text-text-muted border border-border-subtle flex items-center gap-1">
                <Lock size={9} /> Confidential
              </span>
            )}
            {project.category && (
              <span className="text-[10px] font-mono text-text-muted">{project.category}</span>
            )}
          </div>
          <h3 className="font-display font-bold text-text-primary group-hover:text-brand-blue transition-colors duration-200">
            {title}
          </h3>
        </div>
        <div
          className="w-3 h-3 rounded-full flex-shrink-0 mt-1"
          style={{ background: highlight, boxShadow: `0 0 12px ${highlight}80` }}
        />
      </div>

      <p className="text-text-secondary text-sm leading-relaxed font-body flex-1 line-clamp-3">
        {description}
      </p>

      <div className="flex flex-wrap gap-1.5">
        {tech.slice(0, 5).map(t => (
          <span key={t} className="font-mono text-[10px] px-2 py-1 rounded-md bg-bg-primary border border-border-subtle text-text-muted">
            {t}
          </span>
        ))}
        {tech.length > 5 && (
          <span className="font-mono text-[10px] px-2 py-1 rounded-md bg-bg-primary text-text-muted">+{tech.length - 5}</span>
        )}
      </div>

      <div className="flex items-center justify-between pt-2 border-t border-border-subtle">
        <div className="flex items-center gap-4 text-text-muted text-xs font-mono">
          {stars !== undefined && (
            <span className="flex items-center gap-1"><Star size={12} /> {stars}</span>
          )}
          {forks !== undefined && (
            <span className="flex items-center gap-1"><GitFork size={12} /> {forks}</span>
          )}
        </div>
        <div className="flex items-center gap-2">
          {hasCaseStudy && (
            <span className="flex items-center gap-1 text-xs text-brand-blue font-mono group-hover:gap-2 transition-all">
              Case Study <ArrowUpRight size={12} />
            </span>
          )}
          {githubUrl && (
            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={e => e.stopPropagation()}
              className="p-1.5 rounded-md text-text-muted hover:text-text-primary hover:bg-bg-primary transition-all"
            >
              <Github size={15} />
            </a>
          )}
          {liveUrl && (
            <a
              href={liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={e => e.stopPropagation()}
              className="p-1.5 rounded-md text-text-muted hover:text-brand-emerald hover:bg-bg-primary transition-all"
            >
              <ExternalLink size={15} />
            </a>
          )}
        </div>
      </div>
    </motion.div>
  )
}

const CATEGORIES = ['All', 'AI / ML', 'Automation', 'Full Stack', 'Data Science', 'Enterprise']

export default function Projects() {
  const [filter, setFilter]     = useState('All')
  const [showAll, setShowAll]   = useState(false)
  const [selected, setSelected] = useState(null)
  const { repos, loading }      = useGitHub(CONFIG.githubUsername)
  const [ref, visible]          = useScrollReveal()

  const githubProjects = repos.map(r => ({
    ...r,
    category: 'Open Source',
    title: r.name,
  }))

  const enterpriseAsProjects = CONFIG.enterpriseProjects.map(p => ({
    ...p,
    category: 'Enterprise',
    featured: false,
    caseStudy: {
      problem:    'Enterprise client requirement — details under NDA.',
      solution:   p.description,
      impact:     p.impact,
      stack:      p.tech,
    },
  }))

  const allProjects = [
    ...CONFIG.manualProjects,
    ...enterpriseAsProjects,
    ...githubProjects,
  ]

  const filtered = filter === 'All'
    ? allProjects
    : allProjects.filter(p => (p.category || '').toLowerCase().includes(filter.toLowerCase()))

  const displayed = showAll ? filtered : filtered.slice(0, 6)

  return (
    <section id="projects" className="py-28 relative">
      <div className="blob w-96 h-96 bg-brand-orange/10 -bottom-20 -right-40" />

      <div className="section-container">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={visible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <div className="text-center mb-12">
            <p className="text-brand-pink font-mono text-sm font-medium mb-2 tracking-widest uppercase">Portfolio</p>
            <h2 className="section-heading">
              Featured <span className="gradient-text">Projects</span>
            </h2>
            <p className="text-text-secondary mt-4 max-w-xl mx-auto font-body">
              AI/ML systems, enterprise automation, full-stack apps, and open-source work — click any card for the full case study.
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-2 mb-10">
            {CATEGORIES.map(cat => (
              <button
                key={cat}
                onClick={() => { setFilter(cat); setShowAll(false) }}
                className={`px-4 py-2 rounded-full text-sm font-body font-medium transition-all duration-200 ${
                  filter === cat
                    ? 'bg-brand-blue text-white shadow-[0_0_20px_rgba(37,99,235,0.4)]'
                    : 'text-text-secondary border border-border-subtle hover:border-border-glow bg-bg-card hover:text-text-primary'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {loading && filter !== 'Enterprise' && (
            <div className="flex justify-center py-4">
              <Loader2 size={24} className="text-brand-blue animate-spin" />
            </div>
          )}

          <AnimatePresence mode="wait">
            <motion.div key={filter} className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {displayed.map((project, i) => (
                <ProjectCard
                  key={project.id || project.title || project.name}
                  project={project}
                  index={i}
                  onSelect={setSelected}
                />
              ))}
            </motion.div>
          </AnimatePresence>

          {filtered.length === 0 && (
            <p className="text-center text-text-muted font-body py-12">
              No projects in this category yet. Push repos to GitHub to auto-populate Open Source!
            </p>
          )}

          {filtered.length > 6 && (
            <div className="flex justify-center mt-10">
              <button
                onClick={() => setShowAll(s => !s)}
                className="border border-border-glow text-text-primary px-8 py-3 rounded-xl font-display font-semibold text-sm hover:bg-brand-blue/10 hover:shadow-[0_0_30px_rgba(37,99,235,0.3)] transition-all duration-300"
              >
                {showAll ? 'Show Less' : `Show All ${filtered.length} Projects`}
              </button>
            </div>
          )}
        </motion.div>
      </div>

      <ProjectModal project={selected} onClose={() => setSelected(null)} />
    </section>
  )
}
