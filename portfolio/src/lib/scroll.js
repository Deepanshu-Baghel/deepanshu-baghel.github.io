import Lenis from 'lenis'
import { gsap, ScrollTrigger, prefersReducedMotion, isTouch } from './motion'

let lenis = null

/**
 * Single smooth-scroll system: Lenis on mouse/trackpad devices, driven by GSAP's ticker
 * so ScrollTrigger reads the same frame. Touch and reduced-motion keep native scrolling.
 */
export function startSmoothScroll() {
  if (lenis || prefersReducedMotion() || isTouch()) return () => {}
  lenis = new Lenis({ duration: 1.05, easing: (t) => 1 - Math.pow(1 - t, 4) })
  lenis.on('scroll', ScrollTrigger.update)
  const tick = (time) => lenis.raf(time * 1000)
  gsap.ticker.add(tick)
  gsap.ticker.lagSmoothing(0)
  return () => {
    gsap.ticker.remove(tick)
    lenis.destroy()
    lenis = null
  }
}

const expoOut = (t) => (t === 1 ? 1 : 1 - Math.pow(2, -10 * t))

/** Starts scrolling immediately; returns the duration in seconds. */
export function smoothScrollTo(el, immediate = false) {
  const distance = Math.abs(el.getBoundingClientRect().top)
  if (immediate || prefersReducedMotion()) {
    if (lenis) lenis.scrollTo(el, { immediate: true, force: true })
    else el.scrollIntoView({ behavior: 'auto', block: 'start' })
    return 0
  }
  // fast for neighbours, capped for long jumps
  const duration = Math.min(0.7 + (distance / window.innerHeight) * 0.12, 1.25)
  if (lenis) lenis.scrollTo(el, { duration, easing: expoOut, force: true })
  else el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  return duration
}

export function lockScroll(locked) {
  if (lenis) locked ? lenis.stop() : lenis.start()
  document.documentElement.classList.toggle('is-locked', locked)
}
