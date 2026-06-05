import { useState, useEffect, useRef, useCallback } from 'react'

// ─── Intersection Observer scroll reveal ───
export function useScrollReveal(options = {}) {
  const ref = useRef(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          observer.unobserve(el)
        }
      },
      { threshold: 0.15, rootMargin: '0px 0px -60px 0px', ...options }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return [ref, isVisible]
}

// ─── Typewriter effect ───
export function useTypewriter(words = [], speed = 80, pause = 2000) {
  const [displayText, setDisplayText] = useState('')
  const [wordIndex, setWordIndex]   = useState(0)
  const [charIndex, setCharIndex]   = useState(0)
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    if (!words.length) return

    const current = words[wordIndex % words.length]

    const timeout = setTimeout(() => {
      if (!isDeleting) {
        setDisplayText(current.slice(0, charIndex + 1))
        if (charIndex + 1 === current.length) {
          setTimeout(() => setIsDeleting(true), pause)
        } else {
          setCharIndex(c => c + 1)
        }
      } else {
        setDisplayText(current.slice(0, charIndex - 1))
        if (charIndex - 1 === 0) {
          setIsDeleting(false)
          setWordIndex(w => w + 1)
          setCharIndex(0)
        } else {
          setCharIndex(c => c - 1)
        }
      }
    }, isDeleting ? speed / 2 : speed)

    return () => clearTimeout(timeout)
  }, [words, wordIndex, charIndex, isDeleting, speed, pause])

  return displayText
}

// ─── Count-up animation ───
export function useCountUp(target, duration = 2000, start = false, decimals = 0) {
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (!start) return
    let startTime = null
    const step = (timestamp) => {
      if (!startTime) startTime = timestamp
      const progress = Math.min((timestamp - startTime) / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      const val = eased * target
      setCount(decimals ? parseFloat(val.toFixed(decimals)) : Math.floor(val))
      if (progress < 1) requestAnimationFrame(step)
    }
    requestAnimationFrame(step)
  }, [target, duration, start, decimals])

  return count
}

// ─── GitHub repos fetcher ───
export function useGitHub(username) {
  const [repos, setRepos]       = useState([])
  const [loading, setLoading]   = useState(true)
  const [error, setError]       = useState(null)
  const [stats, setStats]       = useState({ stars: 0, forks: 0, langs: {} })

  useEffect(() => {
    if (!username || username === 'yourusername') {
      setLoading(false)
      return
    }

    const fetchData = async () => {
      try {
        const res = await fetch(
          `https://api.github.com/users/${username}/repos?sort=stars&per_page=20&type=public`
        )
        if (!res.ok) throw new Error('GitHub API error')
        const data = await res.json()

        const sorted = data
          .filter(r => !r.fork)
          .sort((a, b) => b.stargazers_count - a.stargazers_count)
          .slice(0, 12)

        const totalStars = data.reduce((acc, r) => acc + r.stargazers_count, 0)
        const totalForks = data.reduce((acc, r) => acc + r.forks_count, 0)

        // Aggregate languages
        const langs = {}
        data.forEach(r => {
          if (r.language) langs[r.language] = (langs[r.language] || 0) + 1
        })

        setRepos(sorted)
        setStats({ stars: totalStars, forks: totalForks, langs })
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [username])

  return { repos, loading, error, stats }
}

// ─── Mouse position tracker ───
export function useMouse() {
  const [mouse, setMouse] = useState({ x: 0, y: 0 })

  useEffect(() => {
    const handler = (e) => setMouse({ x: e.clientX, y: e.clientY })
    window.addEventListener('mousemove', handler, { passive: true })
    return () => window.removeEventListener('mousemove', handler)
  }, [])

  return mouse
}

// ─── Active section for nav highlight ───
export function useActiveSection(sectionIds = []) {
  const [active, setActive] = useState(sectionIds[0] || '')

  useEffect(() => {
    const observers = sectionIds.map(id => {
      const el = document.getElementById(id)
      if (!el) return null

      const obs = new IntersectionObserver(
        ([entry]) => { if (entry.isIntersecting) setActive(id) },
        { threshold: 0.4 }
      )
      obs.observe(el)
      return obs
    })

    return () => observers.forEach(o => o?.disconnect())
  }, [sectionIds])

  return active
}
