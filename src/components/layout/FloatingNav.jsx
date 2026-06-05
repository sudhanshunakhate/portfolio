import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useActiveSection } from '../../hooks'

const NAV_ITEMS = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'work', label: 'Work' },
  { id: 'award', label: 'Award' },
  { id: 'education', label: 'Education' },
  { id: 'skill', label: 'Skill' },
  { id: 'contact', label: 'Contact' },
]

export default function FloatingNav({ visible = false }) {
  const activeSection = useActiveSection(NAV_ITEMS.map(n => n.id))
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 80)
    window.addEventListener('scroll', handler, { passive: true })
    return () => window.removeEventListener('scroll', handler)
  }, [])

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <AnimatePresence>
      {visible && (
        <motion.nav
          initial={{ y: -24, opacity: 0, scale: 0.92 }}
          animate={{ y: 0, opacity: 1, scale: 1 }}
          exit={{ y: -24, opacity: 0, scale: 0.92 }}
          transition={{ type: 'spring', stiffness: 260, damping: 22, delay: 0.15 }}
          className={`fixed left-0 right-0 z-50 flex justify-center pointer-events-none px-4 ${
            scrolled ? 'top-4' : 'top-5'
          }`}
        >
          <div className="nav-pill flex items-center gap-0.5 pointer-events-auto overflow-x-auto scrollbar-hide">
            {NAV_ITEMS.map(item => {
              const isActive = activeSection === item.id
              return (
                <button
                  key={item.id}
                  onClick={() => scrollTo(item.id)}
                  className={`nav-pill-link flex flex-col items-center gap-0.5 ${isActive ? 'active' : ''}`}
                >
                  {isActive && (
                    <span className="w-1 h-1 rounded-full bg-current flex-shrink-0" />
                  )}
                  <span>{item.label}</span>
                </button>
              )
            })}
          </div>
        </motion.nav>
      )}
    </AnimatePresence>
  )
}
