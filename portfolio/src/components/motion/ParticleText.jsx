import { useRef } from 'react'
import { gsap, motionProfile } from '../../lib/motion'
import { useMotion } from '../../hooks/useIntro'
import KineticText from './KineticText'

/**
 * Pixel/particle convergence for one high-impact word: the glyphs are sampled from an
 * offscreen canvas, ~500 particles fly in and lock to them, then the real (selectable,
 * accessible) DOM text cross-fades in and the canvas is removed. Desktop only.
 */
function particleTimeline(el) {
  const dom = el.querySelector('.ptext-dom')
  const state = { p: 0 }
  let canvas
  let g
  let parts = []
  const PAD = 140

  const setup = () => {
    const cs = getComputedStyle(dom)
    const r = dom.getBoundingClientRect()
    const w = Math.ceil(r.width + PAD * 2)
    const h = Math.ceil(r.height + PAD * 2)
    canvas = document.createElement('canvas')
    canvas.className = 'ptext-canvas'
    canvas.width = w
    canvas.height = h
    canvas.style.cssText = `left:${-PAD}px;top:${-PAD}px;width:${w}px;height:${h}px`
    el.appendChild(canvas)
    g = canvas.getContext('2d')

    // rasterise the word once to find where particles must land
    const off = document.createElement('canvas')
    off.width = w
    off.height = h
    const o = off.getContext('2d', { willReadFrequently: true })
    o.font = `${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`
    if ('letterSpacing' in o) o.letterSpacing = cs.letterSpacing
    o.textBaseline = 'alphabetic'
    const m = o.measureText(dom.textContent)
    const asc = m.actualBoundingBoxAscent
    const y = PAD + (r.height - (asc + m.actualBoundingBoxDescent)) / 2 + asc
    o.fillStyle = '#fff'
    o.fillText(dom.textContent, PAD, y)
    const data = o.getImageData(0, 0, w, h).data
    const step = 4
    for (let py = 0; py < h; py += step)
      for (let px = 0; px < w; px += step)
        if (data[(py * w + px) * 4 + 3] > 140)
          parts.push({
            tx: px,
            ty: py,
            sx: px + gsap.utils.random(-PAD * 1.2, PAD * 1.6),
            sy: py + gsap.utils.random(-PAD, PAD),
            d: ((px - PAD) / r.width) * 0.35 + Math.random() * 0.15,
            warm: px / w,
          })
  }

  const draw = () => {
    g.clearRect(0, 0, canvas.width, canvas.height)
    for (const q of parts) {
      const t = Math.min(Math.max((state.p - q.d) / 0.5, 0), 1)
      const e = 1 - Math.pow(1 - t, 3)
      g.globalAlpha = 0.25 + 0.75 * t
      g.fillStyle = q.warm > 0.5 ? '#FFB56B' : '#FF8A3D'
      g.fillRect(q.sx + (q.tx - q.sx) * e, q.sy + (q.ty - q.sy) * e, 2.6, 2.6)
    }
  }

  gsap.set(dom, { opacity: 0 })
  return gsap
    .timeline({
      onComplete: () => {
        canvas?.remove()
        parts = []
      },
    })
    .call(setup)
    .to(state, { p: 1, duration: 1.4, ease: 'none', onUpdate: () => canvas && draw() })
    .to(dom, { opacity: 1, duration: 0.35 }, '-=0.25')
    .add(() => canvas && gsap.to(canvas, { opacity: 0, duration: 0.3 }), '<')
}

function Particles({ text, className, trigger, delay }) {
  const ref = useRef(null)
  useMotion(ref, particleTimeline, { trigger, delay })
  return (
    <span ref={ref} className={`ptext ${className}`}>
      <span className="ptext-dom">{text}</span>
    </span>
  )
}

export default function ParticleText({ fallback = 'mask', ...props }) {
  return motionProfile().desktop ? <Particles {...props} /> : <KineticText type={fallback} {...props} />
}
