import { useCallback, useLayoutEffect, useRef, useState } from 'react'
import { ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react'
import { PROJECTS } from '../data/content'
import { gsap, EASE, motionProfile, prefersReducedMotion } from '../lib/motion'
import { useMotion } from '../hooks/useIntro'
import { useTilt } from '../hooks/usePointerFx'
import { resolvePreset } from '../motion/presets'
import { scrambleTimeline } from '../motion/scramble'
import SplitText from '../components/SplitText'
import Shatter from '../components/Shatter'
import { BrandIcon, ConceptIcon } from '../components/TechIcon'
import ProjectVisual from '../components/projects/ProjectVisual'
import { SectionLink } from '../components/SectionNav'
import MagneticButton from '../components/MagneticButton'
import KineticText from '../components/motion/KineticText'
import TextScramble from '../components/motion/TextScramble'
import SectionMarker from '../components/motion/SectionMarker'
import { StaggerReveal } from '../components/motion/Reveal'
import { FloatingElement, ParallaxLayer } from '../components/motion/Parallax'

const pad = (n) => String(n).padStart(2, '0')

/**
 * Cinematic hierarchy for a project's copy (used on first entrance and on every switch):
 * number → title assembles → category decodes → description lines → features → stack → CTA.
 */
function projectCopyTimeline(info, at = 0) {
  const p = motionProfile()
  const [, title] = resolvePreset('assemble', p)
  const [, lines] = resolvePreset('lines', p)
  const cat = info.querySelector('.pj-cat')
  return gsap
    .timeline({ defaults: { ease: EASE.primary } })
    .from(info.querySelector('.pj-count'), { yPercent: 100, opacity: 0, duration: 0.6 }, at)
    .add(title.build(info.querySelector('.pj-name'), { duration: 0.95, distance: p.desktop ? 110 : 40 }, p), at + 0.1)
    .add(scrambleTimeline(cat, cat.textContent, { duration: 0.7 }), at + 0.35)
    .add(lines.build(info.querySelector('.pj-desc'), { stagger: 0.01 }, p), at + 0.45)
    .from(info.querySelectorAll('.pj-features li'), { y: 16, x: () => gsap.utils.random(-14, 14), opacity: 0, duration: 0.55, stagger: 0.03 }, at + 0.6)
    .from(info.querySelectorAll('.pj-stack li'), { scale: 0, rotation: -60, opacity: 0, duration: 0.55, stagger: 0.07, ease: 'back.out(2)' }, at + 0.75)
    .from(info.querySelectorAll('.pj-cta .magnetic-host'), { y: 24, opacity: 0, duration: 0.7, stagger: 0.1, ease: 'back.out(1.8)' }, at + 0.95)
}

export default function Projects() {
  const root = useRef(null)
  const showcase = useRef(null)
  const stage = useRef(null)
  const [active, setActive] = useState(0)
  const [assemble, setAssemble] = useState(false)
  const shownProject = useRef(0)
  const p = PROJECTS[active]
  useTilt(stage, 4)

  // entrance: frame opens → fragments assemble → number → copy hierarchy → floating metadata
  useMotion(
    showcase,
    (el) =>
      gsap
        .timeline({ defaults: { ease: EASE.primary } })
        .fromTo(
          el.querySelector('.pj-frame'),
          { clipPath: 'inset(10% 10% 10% 10% round 22px)', scale: 0.94 },
          { clipPath: 'inset(0% 0% 0% 0% round 22px)', scale: 1, duration: 0.9, ease: EASE.inOut, clearProps: 'clipPath,transform' },
        )
        .call(() => setAssemble(true), null, 0.25)
        .from(el.querySelector('.pj-bignum'), { yPercent: 60, opacity: 0, duration: 1 }, 0.55)
        .add(projectCopyTimeline(el.querySelector('.pj-info')), 0.6)
        .from(el.querySelectorAll('.pj-chip'), { scale: 0.6, opacity: 0, duration: 0.7, stagger: 0.12, ease: 'back.out(2)' }, 1.3),
    { rootMargin: '0px 0px -25% 0px' },
  )
  // reduced motion: no timeline, so show the visual directly
  useLayoutEffect(() => {
    if (prefersReducedMotion()) setAssemble(true)
  }, [])

  // switching projects: the visual shatters/reassembles (Shatter) while the copy replays its hierarchy
  useLayoutEffect(() => {
    if (shownProject.current === active) return
    shownProject.current = active
    if (prefersReducedMotion()) return
    const ctx = gsap.context(() => {
      gsap
        .timeline()
        .from('.pj-bignum', { yPercent: 50, opacity: 0, duration: 0.8, ease: EASE.primary }, 0)
        .add(projectCopyTimeline(root.current.querySelector('.pj-info'), 0.05), 0)
        .from('.pj-chip', { scale: 0.7, opacity: 0, duration: 0.5, stagger: 0.08 }, 0.5)
    }, root)
    return () => ctx.revert()
  }, [active])

  const go = useCallback((i) => setActive((i + PROJECTS.length) % PROJECTS.length), [])
  // roving tabindex: arrow keys move selection and focus together
  const onKey = (e) => {
    const step = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0
    if (!step) return
    e.preventDefault()
    const next = (active + step + PROJECTS.length) % PROJECTS.length
    go(next)
    requestAnimationFrame(() => document.getElementById(`pj-tab-${PROJECTS[next].id}`)?.focus())
  }

  return (
    <section id="projects" tabIndex={-1} className="page page-projects" ref={root} aria-labelledby="projects-title">
      <SectionMarker index="04" label="Featured Projects" />
      <header className="page-head pj-head">
        <p className="kicker">
          <TextScramble text="Featured work" /> <span className="slashes" aria-hidden="true">////</span>
        </p>
        <h2 id="projects-title" className="page-title">
          <KineticText text="Featured" type="words" />
          <KineticText text="Projects" type="words" className="accent" delay={0.15} />
        </h2>
        <KineticText as="p" type="lines" className="page-sub" delay={0.3} text="Real-world applications I've built, solved problems for, and taken toward deployment." />
      </header>

      <div className="pj-showcase" ref={showcase}>
        <div className="pj-visual-wrap">
          <ParallaxLayer as="span" className="pj-bignum" speed={-0.12} aria-hidden="true">
            {pad(active + 1)}
          </ParallaxLayer>
          {/* frame = entrance target, visual = tilt target (kept on separate elements) */}
          <div className="pj-frame">
            <div className="pj-visual" ref={stage}>
              <Shatter itemKey={p.id} ready={assemble} cols={4} rows={3} render={(id) => <ProjectVisual id={id} />} />
              <span className="pj-shine" aria-hidden="true" />
            </div>
          </div>
          <FloatingElement className="pj-chip pj-chip--a" amp={12} period={4.2} aria-hidden="true">
            <b>{p.features.length}</b> key features
          </FloatingElement>
          <FloatingElement className="pj-chip pj-chip--b" amp={10} period={5.4} aria-hidden="true">
            <b>{p.stack.length}</b> technologies
          </FloatingElement>
        </div>

        <div className="pj-info" key={p.id} id="pj-panel" role="tabpanel" aria-labelledby={`pj-tab-${p.id}`}>
          <p className="pj-count">
            <b>{pad(active + 1)}</b> / {pad(PROJECTS.length)}
          </p>
          <h3 className="pj-name">
            <SplitText text={p.name} mode="chars" open />
          </h3>
          <p className="pj-cat">{p.category}</p>
          <SplitText as="p" className="pj-desc" text={p.description} />
          <ul className="pj-features" aria-label="Features">
            {p.features.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
          <ul className="pj-stack" aria-label="Technology">
            {p.stack.map((s) =>
              typeof s === 'string' ? (
                <li key={s}>
                  <BrandIcon name={s} size={17} />
                </li>
              ) : (
                <li key={s.name} title={s.name}>
                  <ConceptIcon name={s.icon} size={17} aria-label={s.name} role="img" aria-hidden={undefined} />
                </li>
              ),
            )}
          </ul>
          <div className="pj-cta">
            {p.url && (
              <MagneticButton>
                <a href={p.url} target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-sm" aria-label={`Visit ${p.name} live site (opens in new tab)`}>
                  <span>Visit {new URL(p.url).hostname.replace(/^www\./, '')}</span> <ArrowUpRight size={15} aria-hidden="true" className="btn-arrow" />
                </a>
              </MagneticButton>
            )}
            <MagneticButton>
              <SectionLink to="contact" className="btn btn-ghost btn-sm">
                <span>Discuss this project</span> <ArrowUpRight size={15} aria-hidden="true" className="btn-arrow" />
              </SectionLink>
            </MagneticButton>
          </div>
        </div>
      </div>

      <StaggerReveal className="pj-tabs" type="rise" delay={0.4} stagger={0.08}>
        <button className="pj-arrow" onClick={() => go(active - 1)} aria-label="Previous project">
          <ChevronLeft size={18} />
        </button>
        <div className="pj-tablist" role="tablist" aria-label="Projects">
          {PROJECTS.map((proj, i) => (
            <button
              key={proj.id}
              id={`pj-tab-${proj.id}`}
              role="tab"
              aria-selected={i === active}
              aria-controls="pj-panel"
              tabIndex={i === active ? 0 : -1}
              className={`pj-tab ${i === active ? 'is-active' : ''}`}
              onClick={() => go(i)}
              onKeyDown={onKey}
            >
              <span className="pj-tab-num">{pad(i + 1)}</span>
              <span className="pj-tab-name">{proj.name}</span>
              <span className="pj-tab-bar" aria-hidden="true" />
            </button>
          ))}
        </div>
        <button className="pj-arrow" onClick={() => go(active + 1)} aria-label="Next project">
          <ChevronRight size={18} />
        </button>
      </StaggerReveal>
    </section>
  )
}
