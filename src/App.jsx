import { useEffect, useState, useCallback } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Sun, Moon } from 'lucide-react'

import FloatingNav from './components/layout/FloatingNav'
import IntroSplash from './components/ui/IntroSplash'

import Hero       from './components/sections/Hero'
import Experience from './components/sections/Experience'
import Works      from './components/sections/Works'
import Awards     from './components/sections/Awards'
import Education  from './components/sections/Education'
import Skills     from './components/sections/Skills'
import Contact    from './components/sections/Contact'

import { CONFIG } from './data/config'
import { useTheme } from './context/ThemeContext'

export default function App() {
  const { theme, toggleTheme } = useTheme()
  const [introDone, setIntroDone] = useState(false)

  const handleIntroComplete = useCallback(() => setIntroDone(true), [])

  useEffect(() => {
    document.title = `${CONFIG.name} | AI/ML & Full Stack Developer`
  }, [])

  useEffect(() => {
    document.body.style.overflow = introDone ? '' : 'hidden'
    return () => { document.body.style.overflow = '' }
  }, [introDone])

  return (
    <div className="relative min-h-screen bg-bg-primary text-text-primary">
      <AnimatePresence mode="wait">
        {!introDone && (
          <IntroSplash key="intro-splash" onComplete={handleIntroComplete} />
        )}
      </AnimatePresence>

      <FloatingNav visible={introDone} />

      <AnimatePresence>
        {introDone && (
          <motion.button
            key="theme-toggle"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ delay: 0.35, duration: 0.4 }}
            onClick={toggleTheme}
            className="theme-toggle"
            aria-label="Toggle theme"
          >
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </motion.button>
        )}
      </AnimatePresence>

      <main className={introDone ? 'intro-landed' : ''}>
        <Hero introDone={introDone} />
        <Experience />
        <Works />
        <Awards />
        <Education />
        <Skills />
        <Contact />
      </main>
    </div>
  )
}
