import { useEffect, useRef } from 'react'
import { gsap, EASE, motionProfile, prefersReducedMotion } from '../../lib/motion'
import { useMotion } from '../../hooks/useIntro'

const R = gsap.utils.random

// Element-level entrances (frames, panels, images that aren't fragmented)
const ELEMENT = {
  perspective: (el, o, p) =>
    gsap.from(el, {
      rotationX: p.depth ? (o.rotation ?? 28) : 0,
      y: o.distance ?? 60,
      transformPerspective: 1200,
      transformOrigin: '50% 100%',
      opacity: 0,
      duration: o.duration ?? 1.1,
      ease: EASE.primary,
    }),
  // clip shapes can't tween to `none`: go to the fully-open shape, then clear it
  frame: (el, o) =>
    gsap.fromTo(
      el,
      { clipPath: 'inset(12% 12% 12% 12% round 22px)', scale: 0.96, opacity: 0 },
      { clipPath: 'inset(0% 0% 0% 0% round 22px)', scale: 1, opacity: 1, duration: o.duration ?? 1, ease: EASE.inOut, clearProps: 'clipPath,transform' },
    ),
  circle: (el, o) =>
    gsap.fromTo(el, { clipPath: 'circle(0% at 50% 50%)' }, { clipPath: 'circle(75% at 50% 50%)', duration: o.duration ?? 1.2, ease: EASE.inOut, clearProps: 'clipPath' }),
  wipe: (el, o) =>
    gsap.fromTo(
      el,
      { clipPath: o.direction === 'left' ? 'inset(0% 0% 0% 100%)' : 'inset(0% 100% 0% 0%)' },
      { clipPath: 'inset(0% 0% 0% 0%)', duration: o.duration ?? 1, ease: EASE.inOut, clearProps: 'clipPath' },
    ),
  rise: (el, o) => gsap.from(el, { y: o.distance ?? 40, opacity: 0, duration: o.duration ?? 0.9, ease: EASE.primary }),
  pop: (el, o) => gsap.from(el, { scale: 0, rotation: -90, opacity: 0, duration: o.duration ?? 0.7, ease: 'back.out(2)' }),
}

/** CinematicSectionReveal / ElementReveal — one element enters with a designed motion. */
export function ElementReveal({ type = 'rise', as: Tag = 'div', children, className = '', trigger, delay, once, ...o }) {
  const ref = useRef(null)
  useMotion(ref, (el) => gsap.timeline().add(ELEMENT[type](el, o, motionProfile())), { trigger, delay, once })
  return (
    <Tag ref={ref} className={className}>
      {children}
    </Tag>
  )
}
export const CinematicSectionReveal = ElementReveal

// Group entrances for lists
const GROUP = {
  rise: (items, o) => ({ y: o.distance ?? 24, opacity: 0, ease: EASE.primary }),
  pop: () => ({ scale: 0.4, opacity: 0, ease: 'back.out(1.8)' }),
  magnet: () => ({ y: 34, scale: 0.86, opacity: 0, ease: 'back.out(2.2)' }),
  left: (items, o) => ({ x: -(o.distance ?? 30), opacity: 0, ease: 'expo.out' }),
  scatter: (items, o) => ({ x: () => R(-(o.distance ?? 40), o.distance ?? 40), y: () => R(10, 40), rotation: () => R(-12, 12), opacity: 0, ease: EASE.primary }),
}

/** StaggerReveal — children (or `selector` matches) enter in sequence. */
export function StaggerReveal({ type = 'rise', as: Tag = 'div', selector, children, className = '', trigger, delay, once, stagger = 0.06, duration = 0.7, ...o }) {
  const ref = useRef(null)
  useMotion(
    ref,
    (el) => {
      const items = selector ? el.querySelectorAll(selector) : el.children
      return gsap.timeline().from(items, { ...GROUP[type](items, o), duration, stagger })
    },
    { trigger, delay, once },
  )
  return (
    <Tag ref={ref} className={className} {...(o.ariaLabel ? { 'aria-label': o.ariaLabel } : {})}>
      {children}
    </Tag>
  )
}

/** LineDraw — a hairline that draws itself (on view, or scrubbed with scroll). */
export function LineDraw({ axis = 'x', className = '', trigger, delay, origin, scrub }) {
  const ref = useRef(null)
  const prop = axis === 'x' ? 'scaleX' : 'scaleY'
  const transformOrigin = origin ?? (axis === 'x' ? '0% 50%' : '50% 0%')
  useMotion(ref, (el) => (scrub ? null : gsap.timeline().fromTo(el, { [prop]: 0, transformOrigin }, { [prop]: 1, duration: 1.1, ease: EASE.inOut })), {
    trigger,
    delay,
  })
  useEffect(() => {
    if (!scrub || prefersReducedMotion()) return
    const ctx = gsap.context(() => {
      gsap.fromTo(ref.current, { [prop]: 0, transformOrigin }, { [prop]: 1, ease: 'none', scrollTrigger: { trigger: ref.current, start: 'top 85%', end: 'bottom 60%', scrub: 0.5 } })
    })
    return () => ctx.revert()
  }, [scrub, prop, transformOrigin])
  return <span ref={ref} className={`line-draw line-draw--${axis} ${className}`} aria-hidden="true" />
}
