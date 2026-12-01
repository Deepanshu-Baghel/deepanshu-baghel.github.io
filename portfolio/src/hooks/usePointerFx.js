import { useEffect } from 'react'
import { gsap, isTouch, prefersReducedMotion } from '../lib/motion'

const enabled = () => !isTouch() && !prefersReducedMotion()

/** Magnetic pull toward the cursor (buttons, icons). No-op on touch / reduced motion. */
export function useMagnetic(ref, strength = 0.35) {
  useEffect(() => {
    const el = ref.current
    if (!el || !strength || !enabled()) return
    // Created lazily on first hover: a quickTo tween made at mount sits on the same x/y as the
    // element's scroll-reveal tween and killed it, leaving revealed items stuck invisible.
    let xTo
    let yTo
    const move = (e) => {
      xTo ??= gsap.quickTo(el, 'x', { duration: 0.5, ease: 'power3.out' })
      yTo ??= gsap.quickTo(el, 'y', { duration: 0.5, ease: 'power3.out' })
      const r = el.getBoundingClientRect()
      xTo((e.clientX - (r.left + r.width / 2)) * strength)
      yTo((e.clientY - (r.top + r.height / 2)) * strength)
    }
    const leave = () => {
      xTo?.(0)
      yTo?.(0)
    }
    el.addEventListener('pointermove', move)
    el.addEventListener('pointerleave', leave)
    return () => {
      el.removeEventListener('pointermove', move)
      el.removeEventListener('pointerleave', leave)
      xTo?.tween.kill()
      yTo?.tween.kill()
    }
  }, [ref, strength])
}

/** Subtle 3D tilt that follows the pointer, with a CSS --mx/--my light position. */
export function useTilt(ref, max = 6) {
  useEffect(() => {
    const el = ref.current
    if (!el || !enabled()) return
    // lazy for the same reason as useMagnetic: don't sit on top of the element's entrance tween
    let rx
    let ry
    const move = (e) => {
      if (!rx) {
        gsap.set(el, { transformPerspective: 900 })
        rx = gsap.quickTo(el, 'rotationX', { duration: 0.6, ease: 'power3.out' })
        ry = gsap.quickTo(el, 'rotationY', { duration: 0.6, ease: 'power3.out' })
      }
      const r = el.getBoundingClientRect()
      const px = (e.clientX - r.left) / r.width
      const py = (e.clientY - r.top) / r.height
      ry((px - 0.5) * max * 2)
      rx(-(py - 0.5) * max * 2)
      el.style.setProperty('--mx', `${px * 100}%`)
      el.style.setProperty('--my', `${py * 100}%`)
      // unitless -0.5…0.5 for CSS layer displacement (calc(var(--tx) * 12px))
      el.style.setProperty('--tx', (px - 0.5).toFixed(3))
      el.style.setProperty('--ty', (py - 0.5).toFixed(3))
    }
    const leave = () => {
      rx?.(0)
      ry?.(0)
      el.style.setProperty('--tx', 0)
      el.style.setProperty('--ty', 0)
    }
    el.addEventListener('pointermove', move)
    el.addEventListener('pointerleave', leave)
    return () => {
      el.removeEventListener('pointermove', move)
      el.removeEventListener('pointerleave', leave)
      rx?.tween.kill()
      ry?.tween.kill()
    }
  }, [ref, max])
}
