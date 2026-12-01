import { useEffect, useLayoutEffect, useState } from 'react'
import { gsap, prefersReducedMotion } from '../lib/motion'
import { useSectionNav } from '../components/SectionNav'

/**
 * The one trigger mechanism every reveal uses.
 *  build(el) → timeline. It is built on mount (so `from` states hide content immediately)
 *  and played: trigger 'boot' → right after first paint/fonts (+delay);
 *              trigger 'view' → when the element enters the viewport (IntersectionObserver, +delay).
 *  once=false replays when the element re-enters from below.
 * Never blocks scrolling; everything is reverted on unmount. Reduced motion: no-op (content visible).
 */
export function useMotion(ref, build, { trigger = 'view', delay = 0, once = true, rootMargin = '0px 0px -10% 0px' } = {}) {
  const { whenBooted } = useSectionNav()
  useLayoutEffect(() => {
    const el = ref.current
    if (!el || prefersReducedMotion()) return
    let dead = false
    let io
    let call
    let tl
    const ctx = gsap.context(() => {
      tl = build(el)
      tl?.pause()
    }, el)
    if (!tl) return () => ctx.revert()
    const play = () => {
      call?.kill()
      call = gsap.delayedCall(delay, () => tl.play())
    }
    whenBooted().then(() => {
      if (dead) return
      if (trigger === 'boot') return play()
      io = new IntersectionObserver(
        ([e]) => {
          if (e.isIntersecting) {
            play()
            if (once) io.disconnect()
          } else if (!once && e.boundingClientRect.top > 0) {
            call?.kill()
            tl.pause(0)
          }
        },
        { rootMargin },
      )
      io.observe(el)
    })
    return () => {
      dead = true
      io?.disconnect()
      call?.kill()
      ctx.revert()
    }
    // build/options are read once per mount by design
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
}

/** Section-level choreography (non-text parts of a section). */
export function useReveal(scope, build, start) {
  useMotion(scope, () => build(), { rootMargin: start ?? '0px 0px -25% 0px' })
}

/** true once (after boot) the element has come near the viewport — for 3D intros and shatters. */
export function useInView(ref, rootMargin = '0px 0px -15% 0px') {
  const { whenBooted } = useSectionNav()
  const [inView, setInView] = useState(false)
  useEffect(() => {
    let io
    let alive = true
    whenBooted().then(() => {
      if (!alive || !ref.current) return
      io = new IntersectionObserver(
        ([e]) => {
          if (!e.isIntersecting) return
          setInView(true)
          io.disconnect()
        },
        { rootMargin },
      )
      io.observe(ref.current)
    })
    return () => {
      alive = false
      io?.disconnect()
    }
  }, [ref, rootMargin, whenBooted])
  return inView
}
