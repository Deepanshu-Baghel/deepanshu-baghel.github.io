import { useEffect, useRef, useState } from 'react'
import { PROFILE } from '../../data/content'
import { gsap, EASE, prefersReducedMotion } from '../../lib/motion'
import { useTilt } from '../../hooks/usePointerFx'
import { useMotion } from '../../hooks/useIntro'
import { useSectionNav } from '../SectionNav'
import { FloatingElement } from '../motion/Parallax'
import Shatter from '../Shatter'

function Portrait() {
  if (PROFILE.photo) {
    return <img className="hp-img" src={PROFILE.photo} alt="Portrait of Deepanshu Baghel" decoding="async" />
  }
  // Designed placeholder: keeps the full composition until the real photo is added in content.js
  return (
    <div className="hp-placeholder" role="img" aria-label="Portrait placeholder">
      <div className="hp-ph-arcs" />
      <div className="hp-ph-mono">
        D<span>.</span>
      </div>
      <div className="hp-ph-caption">Portrait</div>
    </div>
  )
}

export default function HeroPhoto({ delay = 0.35 }) {
  const stage = useRef(null)
  const { booted } = useSectionNav()
  const [assemble, setAssemble] = useState(false)
  useTilt(stage, 5)

  useMotion(
    stage,
    () =>
      gsap
        .timeline({ defaults: { ease: EASE.primary } })
        .fromTo('.hp-backplate', { clipPath: 'inset(100% 0% 0% 0% round 26px)' }, { clipPath: 'inset(0% 0% 0% 0% round 26px)', duration: 0.9, ease: EASE.inOut, clearProps: 'clipPath' })
        .fromTo('.hp-frame', { clipPath: 'inset(50% 50% 50% 50% round 24px)' }, { clipPath: 'inset(0% 0% 0% 0% round 24px)', duration: 0.8, ease: EASE.inOut, clearProps: 'clipPath' }, 0.15)
        .from('.hp-corner', { scale: 0, opacity: 0, duration: 0.6, stagger: 0.1, ease: 'back.out(2)' }, 0.5)
        .from('.hp-glass', { x: 60, y: 40, rotation: 25, opacity: 0, duration: 1.1 }, 1)
        .from('.hp-tag', { x: -40, opacity: 0, duration: 0.8 }, 1.2),
    { trigger: 'boot', delay },
  )

  useEffect(() => {
    if (PROFILE.photo || !booted) return
    if (prefersReducedMotion()) return setAssemble(true)
    const call = gsap.delayedCall(delay + 0.45, () => setAssemble(true))
    return () => call.kill()
  }, [booted, delay])
  return (
    <div className="hp" ref={stage}>
      <div className="hp-backplate" />
      <div className="hp-frame">
        {PROFILE.photo ? (
          <Portrait />
        ) : (
          <Shatter itemKey="portrait" ready={assemble} cols={4} rows={5} render={() => <Portrait />} />
        )}
        <div className="hp-light" />
      </div>
      <span className="hp-corner hp-corner--tl" />
      <span className="hp-corner hp-corner--br" />
      <div className="hp-glass" />
      <FloatingElement className="hp-tag-wrap" amp={10} period={4.5}>
        <div className="hp-tag">
          <span className="dot" /> Building real products
        </div>
      </FloatingElement>
    </div>
  )
}
