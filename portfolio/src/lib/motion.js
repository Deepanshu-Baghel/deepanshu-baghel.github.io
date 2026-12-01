import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { CustomEase } from 'gsap/CustomEase'

gsap.registerPlugin(ScrollTrigger, CustomEase)

// House eases: one vocabulary for the whole site.
CustomEase.create('cine', 'M0,0 C0.16,1 0.3,1 1,1') // fast-out, long settle
CustomEase.create('cineInOut', 'M0,0 C0.76,0 0.24,1 1,1') // deliberate in-out
CustomEase.create('shard', 'M0,0 C0.55,0 0.1,1 1,1') // shard travel

export const EASE = {
  primary: 'cine',
  inOut: 'cineInOut',
  shard: 'shard',
  exit: 'power3.in',
  soft: 'sine.inOut',
  pop: 'back.out(1.4)',
}

const mq = (q) => typeof window !== 'undefined' && window.matchMedia(q).matches

export const prefersReducedMotion = () => mq('(prefers-reduced-motion: reduce)')
export const isTouch = () => mq('(hover: none), (pointer: coarse)')
export const isSmallScreen = () => mq('(max-width: 767px)')

export { gsap, ScrollTrigger }

/**
 * Device motion profile. Desktop: full 3D, blur, fragments, parallax.
 * Tablet: fewer fragments, half parallax, no blur. Mobile: light 2D motion only.
 */
export function motionProfile() {
  const reduced = prefersReducedMotion()
  const mobile = isSmallScreen()
  const tablet = !mobile && (isTouch() || mq('(max-width: 1100px)'))
  const desktop = !mobile && !tablet
  return { reduced, mobile, tablet, desktop, blur: desktop, depth: desktop, parallax: desktop ? 1 : tablet ? 0.5 : 0 }
}
