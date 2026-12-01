import { gsap } from '../lib/motion'

const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789<>/_-#*+'

/**
 * I · scramble/decode. Characters cycle through glyphs and lock in roughly left→right.
 * Writes textContent only (no layout thrash beyond the label itself); ends on the exact text.
 */
export function scrambleTimeline(node, text, { duration = 0.9, glyphs = GLYPHS } = {}) {
  const n = text.length
  const lockAt = Array.from({ length: n }, (_, i) => (i / n) * 0.65 + Math.random() * 0.35)
  const state = { p: 0 }
  return gsap
    .timeline({ onComplete: () => (node.textContent = text) })
    .from(node, { opacity: 0, duration: 0.15 }, 0)
    .to(
      state,
      {
        p: 1,
        duration,
        ease: 'none',
        onUpdate() {
          let s = ''
          for (let i = 0; i < n; i++) {
            const c = text[i]
            s += c === ' ' || state.p >= lockAt[i] ? c : glyphs[(Math.random() * glyphs.length) | 0]
          }
          node.textContent = s
        },
      },
      0,
    )
}
