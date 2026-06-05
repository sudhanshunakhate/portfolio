import { Heart } from 'lucide-react'
import { CONFIG } from '../../data/config'

export default function Footer() {
  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-border-subtle bg-bg-secondary py-12">
      <div className="section-container">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">

          {/* Logo */}
          <button onClick={() => scrollTo('hero')} className="font-display font-bold text-xl">
            <span className="gradient-text">{CONFIG.initials}</span>
            <span className="text-text-muted">.dev</span>
          </button>

          {/* Nav */}
          <nav className="flex flex-wrap justify-center gap-6">
            {CONFIG.footerLinks.map(link => (
              <button
                key={link}
                onClick={() => scrollTo(link.toLowerCase())}
                className="text-text-muted font-body text-sm hover:text-text-primary transition-colors capitalize"
              >
                {link}
              </button>
            ))}
          </nav>

          {/* Copy */}
          <p className="text-text-muted font-body text-sm flex items-center gap-1.5">
            © {year} {CONFIG.name}. Built with
            <Heart size={13} className="text-brand-pink fill-brand-pink" />
            &amp; React
          </p>
        </div>
      </div>
    </footer>
  )
}
