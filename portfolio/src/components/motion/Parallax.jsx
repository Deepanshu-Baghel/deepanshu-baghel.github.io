import { useEffect, useRef } from 'react'
import { gsap, motionProfile } from '../../lib/motion'

/**
 * Scroll parallax on an existing element: moves ±speed·viewport while it crosses the screen.
 * Desktop full, tablet half, phones off (native, calm scrolling). One scrubbed trigger per layer.
 */
export function useParallax(ref, speed = 0.12, { rotate = 0 } = {}) {
  useEffect(() => {
    const p = motionProfile()
    if (p.reduced || !p.parallax || !ref.current) return
    const amp = speed * p.parallax * window.innerHeight
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ref.current,
        { y: amp, rotation: -rotate },
        { y: -amp, rotation: rotate, ease: 'none', scrollTrigger: { trigger: ref.current, start: 'top bottom', end: 'bottom top', scrub: true } },
      )
    })
    return () => ctx.revert()
  }, [ref, speed, rotate])
}

export function ParallaxLayer({ speed, rotate, as: Tag = 'div', className = '', children, ...rest }) {
  const ref = useRef(null)
  useParallax(ref, speed, { rotate })
  return (
    <Tag ref={ref} className={className} {...rest}>
      {children}
    </Tag>
  )
}

/**
 * FloatingElement — idle bob (CSS animation, compositor-only). The bob runs on an inner
 * wrapper so the outer element stays free for GSAP entrances (CSS animations beat inline transforms).
 */
export function FloatingElement({ as: Tag = 'div', amp = 10, period = 5, className = '', children, ...rest }) {
  return (
    <Tag className={className} {...rest}>
      <span className="floating" style={{ '--float-amp': `${amp}px`, '--float-t': `${period}s` }}>
        {children}
      </span>
    </Tag>
  )
}
