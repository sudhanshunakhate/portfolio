import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Download, Sun, Moon } from 'lucide-react'
import { CONFIG } from '../../data/config'
import { useActiveSection } from '../../hooks'
import { useTheme } from '../../context/ThemeContext'

const NAV_ITEMS = ['about', 'skills', 'projects', 'timeline', 'experience', 'github', 'contact']

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrollPct, setScrollPct] = useState(0)
  const activeSection = useActiveSection(['hero', ...NAV_ITEMS])
  const { theme, toggleTheme } = useTheme()

  useEffect(() => {
    const handler = () => {
      setScrolled(window.scrollY > 40)
      const doc = document.documentElement
      const pct = (window.scrollY / (doc.scrollHeight - doc.clientHeight)) * 100
      setScrollPct(Math.min(pct, 100))
    }
    window.addEventListener('scroll', handler, { passive: true })
    return () => window.removeEventListener('scroll', handler)
  }, [])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [menuOpen])

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    setMenuOpen(false)
  }

  return (
    <>
      <div
        className="fixed top-0 left-0 h-0.5 z-[60] transition-all duration-150"
        style={{
          width: `${scrollPct}%`,
          background: 'linear-gradient(90deg, #2563EB, #10B981)',
        }}
      />

      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-bg-primary/90 backdrop-blur-xl border-b border-border-subtle shadow-lg shadow-black/10'
            : 'bg-bg-primary/70 backdrop-blur-md'
        }`}
      >
        <div className="section-container">
          <nav className="flex items-center justify-between gap-4 h-16 min-h-[4rem]">
            {/* Logo — never shrinks */}
            <button
              onClick={() => scrollTo('hero')}
              className="font-display font-bold text-xl tracking-tight flex-shrink-0 z-10"
            >
              <span className="gradient-text">{CONFIG.initials}</span>
              <span className="text-text-secondary">.dev</span>
            </button>

            {/* Desktop nav — only on xl+ to avoid crowding */}
            <ul className="hidden xl:flex items-center gap-5 flex-1 justify-center min-w-0">
              {NAV_ITEMS.map(item => (
                <li key={item} className="flex-shrink-0">
                  <button
                    onClick={() => scrollTo(item)}
                    className={`nav-link font-body text-sm font-medium capitalize transition-colors duration-200 whitespace-nowrap ${
                      activeSection === item
                        ? 'text-text-primary active'
                        : 'text-text-secondary hover:text-text-primary'
                    }`}
                  >
                    {item}
                  </button>
                </li>
              ))}
            </ul>

            {/* Right actions — xl+ only (full nav visible) */}
            <div className="hidden xl:flex items-center gap-2 flex-shrink-0">
              <button
                onClick={toggleTheme}
                className="p-2 rounded-lg text-text-secondary hover:text-text-primary border border-border-subtle hover:border-border-glow transition-all"
                aria-label="Toggle theme"
              >
                {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
              </button>
              {CONFIG.availability && (
                <span className="hidden 2xl:flex items-center gap-1.5 text-xs font-medium text-brand-emerald border border-brand-emerald/30 bg-brand-emerald/10 px-3 py-1.5 rounded-full whitespace-nowrap">
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-emerald animate-pulse" />
                  Open to work
                </span>
              )}
              <a
                href={CONFIG.resume}
                download
                className="flex items-center gap-2 text-sm font-medium text-text-primary border border-border-subtle hover:border-border-glow bg-bg-card hover:bg-bg-card/80 px-3 py-2 rounded-lg transition-all duration-200 whitespace-nowrap"
              >
                <Download size={14} />
                <span className="hidden xl:inline">Resume</span>
              </a>
            </div>

            {/* Mobile / tablet menu toggle */}
            <div className="flex items-center gap-2 lg:hidden flex-shrink-0">
              <button onClick={toggleTheme} className="p-2 text-text-secondary" aria-label="Toggle theme">
                {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
              </button>
              <button className="text-text-secondary hover:text-text-primary p-2" onClick={() => setMenuOpen(o => !o)}>
                {menuOpen ? <X size={22} /> : <Menu size={22} />}
              </button>
            </div>

            {/* lg only: compact resume + menu (nav links in drawer) */}
            <div className="hidden lg:flex xl:hidden items-center gap-2 flex-shrink-0">
              <a
                href={CONFIG.resume}
                download
                className="p-2 rounded-lg text-text-secondary hover:text-text-primary border border-border-subtle"
                aria-label="Download resume"
              >
                <Download size={16} />
              </a>
              <button className="text-text-secondary hover:text-text-primary p-2" onClick={() => setMenuOpen(o => !o)}>
                {menuOpen ? <X size={22} /> : <Menu size={22} />}
              </button>
            </div>
          </nav>
        </div>
      </motion.header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-y-0 right-0 w-72 z-[55] bg-bg-secondary border-l border-border-subtle flex flex-col p-8 gap-6 xl:hidden"
          >
            <div className="mt-16 flex flex-col gap-2">
              {NAV_ITEMS.map((item, i) => (
                <motion.button
                  key={item}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.06 }}
                  onClick={() => scrollTo(item)}
                  className="text-left py-3 px-4 text-text-secondary hover:text-text-primary hover:bg-bg-card rounded-lg capitalize font-medium transition-all"
                >
                  {item}
                </motion.button>
              ))}
            </div>
            <a
              href={CONFIG.resume}
              download
              className="flex items-center justify-center gap-2 py-3 rounded-lg border border-border-glow text-text-primary font-medium text-sm mt-4"
            >
              <Download size={16} /> Download Resume
            </a>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[54] bg-black/60 xl:hidden"
            onClick={() => setMenuOpen(false)}
          />
        )}
      </AnimatePresence>
    </>
  )
}
