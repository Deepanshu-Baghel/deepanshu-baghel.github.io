import { prefersReducedMotion } from './motion'

/** Scrolls to a section and returns the time allowed for the navigation highlight. */
export function smoothScrollTo(el, immediate = false) {
  if (immediate || prefersReducedMotion()) {
    el.scrollIntoView({ behavior: 'instant', block: 'start' })
    return 0
  }
  el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  return 0.8
}

export function lockScroll(locked) {
  document.documentElement.classList.toggle('is-locked', locked)
}
