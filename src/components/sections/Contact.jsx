import { useState } from 'react'
import { motion } from 'framer-motion'
import { Copy, Check, Github, Linkedin } from 'lucide-react'
import { CONFIG } from '../../data/config'
import { useScrollReveal } from '../../hooks'

export default function Contact() {
  const [ref, visible] = useScrollReveal()
  const [copied, setCopied] = useState(false)

  const copyEmail = () => {
    navigator.clipboard.writeText(CONFIG.email)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const socials = [
    { label: 'LinkedIn', href: CONFIG.linkedin },
    { label: 'GitHub', href: CONFIG.github },
  ].filter(s => s.href)

  return (
    <section id="contact" className="py-24 md:py-32 pb-32">
      <div className="section-container" ref={ref}>
        <div className="grid md:grid-cols-2 gap-12 md:gap-20 items-start">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={visible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <h2 className="section-title text-text-primary mb-8">Contacts</h2>
            <p className="text-base text-text-secondary font-body mb-2">
              {CONFIG.location}
            </p>
            <p className="text-sm text-text-muted font-body">
              Based in {CONFIG.location.split(',')[0]}
            </p>
            {CONFIG.availability && (
              <p className="mt-4 text-sm font-semibold text-accent">
                Open to opportunities
              </p>
            )}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={visible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.15 }}
          >
            <div className="email-pill flex items-center mb-8 h-14 md:h-16">
              <a
                href={`mailto:${CONFIG.email}`}
                className="flex-1 pl-6 text-sm md:text-base font-semibold text-white truncate"
              >
                {CONFIG.email}
              </a>
              <button
                onClick={copyEmail}
                className="flex-shrink-0 px-6 h-full flex items-center gap-2 text-sm font-bold text-accent hover:opacity-70 transition-opacity"
              >
                {copied ? <Check size={16} /> : <Copy size={16} />}
                {copied ? 'Copied' : 'Copy'}
              </button>
            </div>

            <div className="grid grid-cols-2 gap-x-8 gap-y-4">
              {socials.map(s => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-display font-bold text-base md:text-lg text-text-primary hover:opacity-60 transition-opacity flex items-center gap-2"
                >
                  {s.label === 'GitHub' ? <Github size={16} /> : <Linkedin size={16} />}
                  {s.label}
                </a>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
