import { useRef } from 'react'
import { gsap, EASE, motionProfile } from '../../lib/motion'
import { useMotion } from '../../hooks/useIntro'
import { ConceptIcon } from '../TechIcon'
import KineticText from '../motion/KineticText'
import TextScramble from '../motion/TextScramble'
import { StaggerReveal } from '../motion/Reveal'

/**
 * A milestone. Cards alternate their entry side and hinge in from 3D perspective through a
 * directional mask; the node ignites (milestones activate progressively down the path).
 */
export default function TimelineEntry({ entry, index }) {
  const ref = useRef(null)
  const side = index % 2 ? 1 : -1

  useMotion(
    ref,
    (el) => {
      const p = motionProfile()
      const card = el.querySelector('.tl-card')
      return gsap
        .timeline({ defaults: { ease: EASE.primary } })
        .from(el.querySelector('.tl-node'), { scale: 0, duration: 0.6, ease: 'back.out(2.4)' })
        .add(() => el.classList.add('is-lit'), 0.15)
        .from(el.querySelector('.tl-when'), { x: -40, opacity: 0, duration: 0.9 }, 0.05)
        .fromTo(
          card,
          {
            x: side * (p.mobile ? 30 : 90),
            rotationY: p.depth ? side * -22 : 0,
            transformPerspective: 1200,
            transformOrigin: side < 0 ? '0% 50%' : '100% 50%',
            clipPath: side < 0 ? 'inset(0% 100% 0% 0% round 18px)' : 'inset(0% 0% 0% 100% round 18px)',
          },
          { x: 0, rotationY: 0, clipPath: 'inset(0% 0% 0% 0% round 18px)', duration: 1.15, clearProps: 'clipPath,transform' },
          0.1,
        )
    },
    { rootMargin: '0px 0px -18% 0px' },
  )

  return (
    <li className={`tl-entry ${entry.live ? 'is-live' : ''}`} ref={ref}>
      <div className="tl-when">
        <TextScramble text={String(index + 1).padStart(2, '0')} className="tl-index" delay={0.1} />
        <KineticText text={entry.period} type="velocity" direction="left" className="tl-period" delay={0.2} stagger={0.015} />
        <TextScramble text={entry.kind} className="tl-kind" delay={0.35} />
      </div>

      <span className="tl-node" aria-hidden="true">
        <span />
      </span>

      <article className="tl-card">
        <header className="tl-card-head">
          <span className="tl-icon">
            <ConceptIcon name={entry.icon} size={18} />
          </span>
          <div>
            <KineticText as="h3" text={entry.title} type="mask" className="tl-title" delay={0.45} />
            <p className="tl-org">
              {entry.org}
              {entry.live && <span className="tl-live">Ongoing</span>}
            </p>
          </div>
        </header>

        {entry.metrics && (
          <StaggerReveal as="dl" type="rise" className="tl-metrics" delay={0.6} stagger={0.08}>
            {entry.metrics.map((m) => (
              <div key={m.label}>
                <dt>
                  <TextScramble text={m.value} delay={0.7} />
                </dt>
                <dd>{m.label}</dd>
              </div>
            ))}
          </StaggerReveal>
        )}

        {entry.points.length > 0 &&
          (entry.tags ? (
            <StaggerReveal as="ul" type="scatter" className="tl-tags" ariaLabel="Scope delivered" delay={0.6} stagger={0.035} distance={30}>
              {entry.points.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </StaggerReveal>
          ) : (
            <StaggerReveal as="ul" type="left" className="tl-points" delay={0.8} stagger={0.07}>
              {entry.points.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </StaggerReveal>
          ))}
      </article>
    </li>
  )
}
