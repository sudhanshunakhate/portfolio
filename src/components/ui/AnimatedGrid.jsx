export default function AnimatedGrid({ className = '' }) {
  return (
    <div className={`absolute inset-0 overflow-hidden pointer-events-none ${className}`}>
      <div
        className="absolute inset-0 opacity-[0.04] dark:opacity-[0.06]"
        style={{
          backgroundImage: `
            linear-gradient(var(--grid-color, rgba(37,99,235,0.8)) 1px, transparent 1px),
            linear-gradient(90deg, var(--grid-color, rgba(37,99,235,0.8)) 1px, transparent 1px)
          `,
          backgroundSize: '64px 64px',
          maskImage: 'radial-gradient(ellipse 80% 70% at 50% 50%, black 20%, transparent 100%)',
          WebkitMaskImage: 'radial-gradient(ellipse 80% 70% at 50% 50%, black 20%, transparent 100%)',
        }}
      />
      <div
        className="absolute inset-0 animate-grid-drift opacity-30"
        style={{
          background: 'radial-gradient(circle at 50% 50%, rgba(37,99,235,0.15) 0%, transparent 60%)',
        }}
      />
    </div>
  )
}
