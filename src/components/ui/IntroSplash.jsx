import { useEffect, useId, useRef } from 'react'
import { motion, useAnimation } from 'framer-motion'

const CX = 200
const CY = 200
const R = 152
const IR = 112

const V = {
  top:    { x: CX,     y: CY - R },
  right:  { x: CX + R, y: CY },
  bottom: { x: CX,     y: CY + R },
  left:   { x: CX - R, y: CY },
}

const VI = {
  top:    { x: CX,      y: CY - IR },
  right:  { x: CX + IR, y: CY },
  bottom: { x: CX,      y: CY + IR },
  left:   { x: CX - IR, y: CY },
}

const EDGES = [
  {
    id: 'tr',
    outer: `M ${V.top.x} ${V.top.y} L ${V.right.x} ${V.right.y}`,
    inner: `M ${VI.top.x} ${VI.top.y} L ${VI.right.x} ${VI.right.y}`,
    text: 'AI  ·  LLM',
    delay: 0.12,
  },
  {
    id: 'rb',
    outer: `M ${V.right.x} ${V.right.y} L ${V.bottom.x} ${V.bottom.y}`,
    inner: `M ${VI.right.x} ${VI.right.y} L ${VI.bottom.x} ${VI.bottom.y}`,
    text: 'JAVA  ·  REACT',
    delay: 0.24,
  },
  {
    id: 'bl',
    outer: `M ${V.bottom.x} ${V.bottom.y} L ${V.left.x} ${V.left.y}`,
    inner: `M ${VI.bottom.x} ${VI.bottom.y} L ${VI.left.x} ${VI.left.y}`,
    text: 'RAG',
    delay: 0.36,
  },
  {
    id: 'lt',
    outer: `M ${V.left.x} ${V.left.y} L ${V.top.x} ${V.top.y}`,
    inner: `M ${VI.left.x} ${VI.left.y} L ${VI.top.x} ${VI.top.y}`,
    text: 'LANGCHAIN GRAPH',
    delay: 0.48,
    small: true,
  },
]

const wait = (ms) => new Promise(resolve => setTimeout(resolve, ms))

function EdgeText({ pathId, text, delay, echo = false, small = false }) {
  const cls = echo
    ? `diamond-text-echo${small ? ' diamond-text-echo--sm' : ''}`
    : small
      ? 'diamond-text-outer diamond-text-outer--sm'
      : 'diamond-text-outer'

  return (
    <motion.text
      className={cls}
      initial={{ opacity: 0 }}
      animate={{ opacity: echo ? 0.38 : 1 }}
      transition={{ duration: 0.7, delay: delay + (echo ? 0.1 : 0), ease: 'easeOut' }}
    >
      <textPath href={`#${pathId}`} startOffset="50%" textAnchor="middle">
        {text}
      </textPath>
    </motion.text>
  )
}

export default function IntroSplash({ onComplete }) {
  const uid = useId().replace(/:/g, '')
  const skipped = useRef(false)
  const overlayCtrl = useAnimation()
  const diamondCtrl = useAnimation()
  const labelCtrl = useAnimation()

  useEffect(() => {
    let cancelled = false

    const run = async () => {
      diamondCtrl.set({ opacity: 0, scale: 0.75, rotateZ: 0, rotateX: 22 })
      labelCtrl.set({ opacity: 0 })

      await Promise.all([
        diamondCtrl.start({
          opacity: 1,
          scale: 1,
          rotateX: 22,
          rotateZ: 0,
          transition: { duration: 0.95, ease: [0.76, 0, 0.24, 1] },
        }),
        labelCtrl.start({
          opacity: 0.35,
          transition: { delay: 0.7, duration: 0.4 },
        }),
      ])
      if (cancelled || skipped.current) return
      await wait(500)

      labelCtrl.start({ opacity: 0, transition: { duration: 0.3 } })
      await diamondCtrl.start({
        rotateZ: 360,
        rotateX: 22,
        transition: { duration: 0.9, ease: 'easeInOut' },
      })
      if (cancelled || skipped.current) return
      await wait(250)

      await Promise.all([
        diamondCtrl.start({
          scale: 32,
          rotateX: 10,
          rotateZ: 360,
          transition: { duration: 1, ease: [0.76, 0, 0.24, 1] },
        }),
        overlayCtrl.start({
          opacity: 0,
          transition: { delay: 0.45, duration: 0.5, ease: 'easeIn' },
        }),
      ])
      if (cancelled || skipped.current) return
      onComplete()
    }

    run()
    return () => { cancelled = true }
  }, [diamondCtrl, overlayCtrl, labelCtrl, onComplete])

  const handleSkip = () => {
    skipped.current = true
    onComplete()
  }

  return (
    <motion.div
      key="intro-splash"
      animate={overlayCtrl}
      initial={{ opacity: 1 }}
      className="fixed inset-0 z-[200] bg-bg-primary flex items-center justify-center overflow-hidden cursor-pointer"
      onClick={handleSkip}
      role="button"
      aria-label="Skip intro"
    >
      <div className="diamond-perspective">
        <motion.div
          animate={diamondCtrl}
          initial={{ opacity: 0, scale: 0.75, rotateZ: 0, rotateX: 22 }}
          className="diamond-svg-3d"
          style={{ transformOrigin: 'center center', transformStyle: 'preserve-3d' }}
        >
          <svg viewBox="0 0 400 400" className="diamond-svg" aria-hidden>
            <defs>
              <filter id={`${uid}-depth`} x="-10%" y="-10%" width="120%" height="120%">
                <feDropShadow dx="0" dy="1" stdDeviation="0" floodOpacity="0.15" />
              </filter>
            </defs>

            {EDGES.map(({ id, outer, inner, text, delay, small }) => {
              const outerId = `${uid}-o-${id}`
              const innerId = `${uid}-i-${id}`
              return (
                <g key={id}>
                  <path id={outerId} d={outer} fill="none" />
                  <path id={innerId} d={inner} fill="none" />
                  <EdgeText pathId={innerId} text={text} delay={delay} echo small={small} />
                  <EdgeText pathId={outerId} text={text} delay={delay} small={small} />
                </g>
              )
            })}
          </svg>
        </motion.div>
      </div>

      <motion.span
        animate={labelCtrl}
        initial={{ opacity: 0 }}
        className="absolute right-5 top-1/2 -translate-y-1/2 section-label hidden sm:block"
      >
        Skills
      </motion.span>
    </motion.div>
  )
}
