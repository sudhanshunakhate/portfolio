import { motion } from 'framer-motion'
import { CONFIG } from '../../data/config'
import { useTypewriter } from '../../hooks'

export default function Hero({ introDone = true }) {
  const role = useTypewriter(CONFIG.roles, 70, 1800)
  const name = CONFIG.name.toUpperCase()
  const nameParts = name.split(' ')

  return (
    <section
      id="about"
      className="relative min-h-screen flex flex-col overflow-hidden px-6 pt-32 pb-16 md:pt-36"
    >
      <div className="relative z-10 flex-1 w-full max-w-3xl mx-auto flex flex-col items-center justify-center text-center">
        {/* Giant centered name */}
        <motion.div
          initial={{ clipPath: 'inset(52% 0 0 0)', opacity: 0 }}
          animate={introDone ? { clipPath: 'inset(0% 0 0 0)', opacity: 1 } : {}}
          transition={{ duration: 1, ease: [0.76, 0, 0.24, 1], delay: 0.1 }}
          className="mb-10 md:mb-14"
        >
          <h1 className="hero-name text-text-primary">
            {nameParts.map((part, i) => (
              <span key={i} className="block leading-[0.88]">{part}</span>
            ))}
          </h1>
        </motion.div>

        {/* Bio */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={introDone ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.45 }}
          className="max-w-xl"
        >
          <p className="text-sm text-text-muted mb-6 font-medium">
            Based in {CONFIG.location.split(',')[0]}
          </p>

          <p className="text-base md:text-lg text-text-secondary leading-relaxed mb-1 font-body">
            <span className="font-semibold text-text-primary">{role}</span>
            <span className="inline-block w-0.5 h-5 bg-text-primary ml-1 animate-pulse align-middle" />
          </p>

          <p className="text-sm md:text-base text-text-secondary leading-relaxed font-body mt-4">
            {CONFIG.aboutText.trim()}
          </p>

          <a
            href={CONFIG.resume}
            download
            className="inline-flex items-center gap-2 mt-8 text-sm font-semibold text-text-primary border-b-2 border-text-primary pb-0.5 hover:opacity-70 transition-opacity"
          >
            View CV
          </a>
        </motion.div>
      </div>
    </section>
  )
}
