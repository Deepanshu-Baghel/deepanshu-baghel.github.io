import { memo, useEffect, useRef } from 'react'
import { gsap, isTouch, isSmallScreen, prefersReducedMotion } from '../lib/motion'
import { useMotion } from '../hooks/useIntro'
import { useSectionNav } from './SectionNav'

// Key-light offset from viewport centre per section (vw / vh). Moved with a transform,
// so a section change is a compositor-only animation, not a full-screen repaint.
const LIGHT = {
  home: [18, -8],
  skills: [26, -24],
  journey: [-26, 12],
  projects: [10, -10],
  contact: [30, -18],
}

function ridgePath(seed, base, amp, w = 1600, h = 400) {
  let d = `M0 ${h}`
  for (let i = 0; i <= 32; i++) {
    const x = (i / 32) * w
    const n = Math.sin(i * 0.8 + seed) * 0.5 + Math.sin(i * 2.1 + seed * 2) * 0.3 + Math.sin(i * 4.7 + seed) * 0.15
    d += ` L${x.toFixed(0)} ${(h * (base - amp * (0.5 + n * 0.6))).toFixed(0)}`
  }
  return `${d} L${w} ${h} Z`
}

const RIDGES = [
  { d: ridgePath(1.2, 0.55, 0.45), fill: '#121215', rim: 'rgba(255,138,61,0.28)', depth: 10 },
  { d: ridgePath(3.7, 0.72, 0.35), fill: '#0d0d10', rim: 'rgba(255,181,107,0.14)', depth: 22 },
]

/** Persistent atmosphere shared by all pages: gradient, light, grain, dust, horizon. */
function GlobalBackground() {
  const { active: target } = useSectionNav()
  const root = useRef(null)
  const canvas = useRef(null)

  // key light drifts toward the active section's composition
  const light = useRef(null)
  useEffect(() => {
    const [x, y] = LIGHT[target] || LIGHT.home
    gsap.to(light.current, { x: `${x}vw`, y: `${y}vh`, duration: 1.6, ease: 'cineInOut', overwrite: true })
  }, [target])

  // opening beat: depth comes up — light blooms, grid surfaces, horizon layers rise
  useMotion(
    root,
    () =>
      gsap
        .timeline()
        .from('.bg-light-inner', { scale: 0.5, opacity: 0, duration: 1.8, ease: 'power2.out' })
        .from('.bg-grid', { opacity: 0, duration: 1.4 }, 0.1)
        .from('.bg-ridges', { y: 90, opacity: 0, duration: 1.6, stagger: 0.15, ease: 'cine', clearProps: 'transform' }, 0),
    { trigger: 'boot' },
  )

  // pointer parallax on the horizon (desktop only)
  useEffect(() => {
    if (isTouch() || prefersReducedMotion()) return
    const el = root.current
    const px = gsap.quickTo(el, '--px', { duration: 1.2, ease: 'power3.out' })
    const py = gsap.quickTo(el, '--py', { duration: 1.2, ease: 'power3.out' })
    const move = (e) => {
      px(e.clientX / window.innerWidth - 0.5)
      py(e.clientY / window.innerHeight - 0.5)
    }
    window.addEventListener('pointermove', move, { passive: true })
    return () => window.removeEventListener('pointermove', move)
  }, [])

  // low-count warm dust
  useEffect(() => {
    const c = canvas.current
    const g = c.getContext('2d')
    const count = isSmallScreen() ? 14 : 34
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
    let w = 0
    let h = 0
    let raf = 0
    const resize = () => {
      w = window.innerWidth
      h = window.innerHeight
      c.width = w * dpr
      c.height = h * dpr
      g.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    resize()
    const dots = Array.from({ length: count }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: Math.random() * 1.4 + 0.3,
      vx: (Math.random() - 0.5) * 0.08,
      vy: -Math.random() * 0.14 - 0.02,
      a: Math.random() * 0.45 + 0.1,
      warm: Math.random() > 0.55,
    }))
    const draw = () => {
      g.clearRect(0, 0, w, h)
      for (const d of dots) {
        d.x += d.vx
        d.y += d.vy
        if (d.y < -4) (d.y = h + 4), (d.x = Math.random() * w)
        if (d.x < -4) d.x = w + 4
        if (d.x > w + 4) d.x = -4
        g.fillStyle = d.warm ? `rgba(255,181,107,${d.a})` : `rgba(244,240,234,${d.a * 0.6})`
        g.beginPath()
        g.arc(d.x, d.y, d.r, 0, Math.PI * 2)
        g.fill()
      }
    }
    const loop = () => {
      draw()
      raf = requestAnimationFrame(loop)
    }
    const onVis = () => {
      cancelAnimationFrame(raf)
      if (!document.hidden && !prefersReducedMotion()) loop()
    }
    prefersReducedMotion() ? draw() : loop()
    window.addEventListener('resize', resize)
    document.addEventListener('visibilitychange', onVis)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
      document.removeEventListener('visibilitychange', onVis)
    }
  }, [])

  return (
    <div className="bg" ref={root} aria-hidden="true">
      <div className="bg-light" ref={light}>
        <div className="bg-light-inner" />
      </div>
      <div className="bg-grid" />
      <canvas className="bg-dust" ref={canvas} />
      {RIDGES.map((r, i) => (
        // one element per layer so pointer parallax is a composited transform, not an SVG repaint
        <svg key={i} className="bg-ridges" style={{ '--depth': r.depth }} viewBox="0 0 1600 400" preserveAspectRatio="none">
          <path d={r.d} fill={r.fill} />
          <path d={r.d.replace(/ L1600 400 Z$/, '').replace(/^M0 400 L/, 'M')} fill="none" stroke={r.rim} strokeWidth="1.2" vectorEffect="non-scaling-stroke" />
        </svg>
      ))}
      <div className="bg-vignette" />
      <div className="bg-grain" />
    </div>
  )
}

export default memo(GlobalBackground)
