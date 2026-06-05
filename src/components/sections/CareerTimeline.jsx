import { useRef, useState } from 'react'
import { motion, useScroll, useTransform, useMotionValueEvent } from 'framer-motion'
import { CONFIG } from '../../data/config'

const NODE_COLORS = ['#2563EB', '#10B981', '#7C3AED', '#EC4899', '#F97316']
const COUNT = CONFIG.careerTimeline.length

const PIN_START = 0.05
const PIN_END = 0.92

function stepSize() {
  return (PIN_END - PIN_START) / Math.max(COUNT - 1, 1)
}

function TimelineCard({ item, index, activeIndex, layout = 'carousel' }) {
  const color = NODE_COLORS[index]
  const isActive = activeIndex === index
  const isPast = index < activeIndex

  const widthClass =
    layout === 'grid'
      ? 'flex-1 min-w-0 px-1'
      : 'min-w-full w-full flex-shrink-0 px-2'

  return (
    <div className={widthClass}>
      <motion.div
        animate={{
          opacity: isActive || isPast ? 1 : 0.35,
          y: isActive ? 0 : 8,
          scale: isActive ? 1 : 0.96,
        }}
        transition={{ duration: 0.35, ease: 'easeOut' }}
        className="flex flex-col items-center h-full"
      >
        <div
          className={`glass-card p-4 w-full transition-colors duration-300 ${
            isActive ? 'border-brand-blue/50 shadow-[0_0_24px_rgba(37,99,235,0.25)]' : ''
          }`}
          style={{ borderColor: isActive ? `${color}60` : `${color}25` }}
        >
          <span
            className="font-mono text-xs font-bold px-2.5 py-0.5 rounded-full inline-block mb-2"
            style={{ background: `${color}18`, color }}
          >
            {item.year}
          </span>
          <h3 className="font-display font-bold text-sm text-text-primary leading-snug">
            {item.title}
          </h3>
          <p className="text-text-secondary text-xs font-body mt-2 leading-relaxed">
            {item.desc}
          </p>
        </div>
        <div
          className="w-px h-8 mt-1 flex-shrink-0 transition-all duration-300"
          style={{
            background: isActive || isPast
              ? `linear-gradient(180deg, ${color}60, ${color})`
              : `${color}30`,
            transform: isActive ? 'scaleY(1)' : 'scaleY(0.5)',
            transformOrigin: 'top',
          }}
        />
      </motion.div>
    </div>
  )
}

function TimelineDot({ index, activeIndex }) {
  const color = NODE_COLORS[index]
  const isActive = activeIndex === index
  const isPast = index < activeIndex

  return (
    <div className="flex justify-center items-center flex-1 min-w-0">
      <motion.div
        animate={{
          scale: isActive ? 1.35 : isPast ? 1 : 0.75,
          opacity: isActive || isPast ? 1 : 0.45,
        }}
        transition={{ duration: 0.3 }}
        style={{
          background: color,
          boxShadow: isActive ? `0 0 20px ${color}` : isPast ? `0 0 10px ${color}80` : 'none',
        }}
        className="w-3.5 h-3.5 rounded-full border-2 border-bg-primary relative z-10"
      />
    </div>
  )
}

function TimelineTrack({ scrollYProgress, activeIndex }) {
  const lineScale = useTransform(scrollYProgress, [PIN_START, PIN_END], [0, 1])

  return (
    <div className="relative h-4 mt-3 flex-shrink-0">
      <div className="absolute top-1/2 -translate-y-1/2 left-0 right-0 h-[2px] rounded-full bg-white/10" />
      <motion.div
        style={{
          scaleX: lineScale,
          originX: 0,
          background: 'linear-gradient(90deg, #2563EB, #10B981, #7C3AED, #EC4899, #F97316)',
          boxShadow: '0 0 12px rgba(37,99,235,0.45)',
        }}
        className="absolute top-1/2 -translate-y-1/2 left-0 right-0 h-[2px] rounded-full"
      />
      <div className="absolute top-1/2 -translate-y-1/2 left-0 right-0 flex">
        {CONFIG.careerTimeline.map((item, i) => (
          <TimelineDot key={item.year} index={i} activeIndex={activeIndex} />
        ))}
      </div>
    </div>
  )
}

function ScrollProgress({ scrollYProgress, activeIndex }) {
  const width = useTransform(scrollYProgress, [PIN_START, PIN_END], ['0%', '100%'])
  const hintOpacity = useTransform(scrollYProgress, [0, PIN_END, 1], [1, 1, 0])
  const doneOpacity = useTransform(scrollYProgress, [PIN_END, 1], [0, 1])

  return (
    <div className="mt-6 max-w-md mx-auto flex-shrink-0">
      <div className="flex justify-between mb-2 px-1">
        {CONFIG.careerTimeline.map((item, i) => (
          <span
            key={item.year}
            className={`font-mono text-[10px] transition-colors duration-300 ${
              i <= activeIndex ? 'text-brand-blue' : 'text-text-muted'
            }`}
          >
            {item.year}
          </span>
        ))}
      </div>
      <div className="h-1 rounded-full bg-white/10 overflow-hidden">
        <motion.div
          style={{ width, background: 'linear-gradient(90deg, #2563EB, #10B981)' }}
          className="h-full rounded-full"
        />
      </div>
      <motion.p style={{ opacity: hintOpacity }} className="text-center text-text-muted text-xs font-mono mt-3">
        Scroll to reveal each milestone ({activeIndex + 1}/{COUNT})
      </motion.p>
      <motion.p style={{ opacity: doneOpacity }} className="text-center text-brand-emerald text-xs font-mono mt-3">
        All milestones unlocked — continue scrolling
      </motion.p>
    </div>
  )
}

export default function CareerTimeline() {
  const sectionRef = useRef(null)
  const [activeIndex, setActiveIndex] = useState(0)

  const sectionHeightVh = COUNT * 55 + 15

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  })

  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    if (v < PIN_START) {
      setActiveIndex(0)
      return
    }
    if (v >= PIN_END) {
      setActiveIndex(COUNT - 1)
      return
    }
    const step = stepSize()
    const idx = Math.min(COUNT - 1, Math.round((v - PIN_START) / step))
    setActiveIndex(idx)
  })

  // Pan the card row: each card is min-w-full on mobile, wider breakpoints show more at once
  const maxShiftPct = COUNT > 1 ? -((COUNT - 1) / COUNT) * 100 : 0
  const trackX = useTransform(
    scrollYProgress,
    [PIN_START, PIN_END],
    ['0%', `${maxShiftPct}%`],
  )

  return (
    <section
      id="timeline"
      ref={sectionRef}
      className="relative bg-bg-primary"
      style={{ height: `${sectionHeightVh}vh` }}
    >
      <div className="blob w-96 h-96 bg-brand-blue/10 top-0 -left-48 pointer-events-none absolute" />

      <div className="sticky top-0 h-screen bg-bg-primary z-10">
        <div className="section-container h-full flex flex-col pt-20 pb-8 md:pt-24 md:pb-10">
          <div className="text-center mb-8 md:mb-10 flex-shrink-0">
            <p className="text-brand-cyan font-mono text-sm font-medium mb-2 tracking-widest uppercase">
              Journey
            </p>
            <h2 className="section-heading">
              Career <span className="gradient-text">Timeline</span>
            </h2>
            <p className="text-text-muted text-sm font-body mt-3">2022 → 2026</p>
          </div>

          <div className="flex-shrink-0">
            {/* Mobile / tablet — scroll-driven horizontal carousel */}
            <div className="xl:hidden overflow-hidden w-full">
              <motion.div style={{ x: trackX }} className="flex">
                {CONFIG.careerTimeline.map((item, i) => (
                  <TimelineCard
                    key={item.year}
                    item={item}
                    index={i}
                    activeIndex={activeIndex}
                    layout="carousel"
                  />
                ))}
              </motion.div>
            </div>

            {/* Desktop xl+ — all cards visible, highlight shifts left → right */}
            <div className="hidden xl:flex items-end min-h-[160px] w-full">
              {CONFIG.careerTimeline.map((item, i) => (
                <TimelineCard
                  key={item.year}
                  item={item}
                  index={i}
                  activeIndex={activeIndex}
                  layout="grid"
                />
              ))}
            </div>

            <TimelineTrack scrollYProgress={scrollYProgress} activeIndex={activeIndex} />
          </div>

          <div className="mt-auto flex-shrink-0">
            <ScrollProgress scrollYProgress={scrollYProgress} activeIndex={activeIndex} />
          </div>
        </div>
      </div>
    </section>
  )
}
