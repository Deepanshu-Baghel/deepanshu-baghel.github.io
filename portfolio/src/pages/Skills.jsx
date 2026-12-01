import { lazy, Suspense, useCallback, useRef, useState } from 'react'
import { SKILL_GROUPS } from '../data/content'
import { isSmallScreen, isTouch } from '../lib/motion'
import { useInView } from '../hooks/useIntro'
import SkillGroup from '../components/skills/SkillGroup'
import KineticText from '../components/motion/KineticText'
import TextScramble from '../components/motion/TextScramble'
import SectionMarker from '../components/motion/SectionMarker'
import { ElementReveal } from '../components/motion/Reveal'
import { ParallaxLayer } from '../components/motion/Parallax'

const SkillsScene = lazy(() => import('../three/SkillsScene'))

// Hovering a technology lights up the same technology in every category (e.g. JavaScript).
function highlightRelated(grid, name) {
  if ((grid.dataset.hl || '') === (name || '')) return
  grid.dataset.hl = name || ''
  grid.classList.toggle('has-hl', !!name)
  grid.querySelectorAll('.sg-item').forEach((n) => n.classList.toggle('is-related', !!name && n.dataset.skill === name))
}

export default function Skills() {
  const root = useRef(null)
  const groups = useRef(null)
  const entered = useInView(root)
  const lite = isSmallScreen()
  const touch = isTouch()
  // tech under the pointer on the orb (state changes only on hover enter/leave, not per frame)
  const [focus, setFocus] = useState(null)
  const onFocus = useCallback((t) => setFocus(t), [])

  return (
    <section id="skills" tabIndex={-1} className="page page-skills" ref={root} aria-labelledby="skills-title">
      <SectionMarker index="02" label="Skills & Expertise" />
      <div className="sk-top">
        <header className="page-head">
          <p className="kicker">
            <TextScramble text="My toolkit" /> <span className="slashes" aria-hidden="true">////</span>
          </p>
          <h2 id="skills-title" className="page-title">
            <KineticText text="Skills &" type="rotate3d" />
            <KineticText text="Expertise" type="rotate3d" className="accent" delay={0.12} />
          </h2>
          <KineticText as="p" type="lines" className="page-sub" delay={0.35} text="Technologies and tools I use to build scalable, high-performance web applications." />
        </header>
        <ParallaxLayer className="sk-stage" speed={0.08}>
          <ElementReveal type="circle" className="sk-stage-inner" delay={0.15}>
            <Suspense fallback={null}>
              {entered && <SkillsScene active lite={lite} onFocus={onFocus} />}
            </Suspense>
          </ElementReveal>
          <div className={`sk-orb-label ${focus ? 'is-on' : ''}`} aria-live="polite">
            {focus ? (
              <>
                <b>{focus.name}</b>
                <span>{focus.group}</span>
              </>
            ) : (
              <span>{touch ? 'Swipe sideways to spin · scroll to orbit' : 'Drag to spin · scroll to orbit · hover a tile'}</span>
            )}
          </div>
        </ParallaxLayer>
        <ParallaxLayer as="span" className="sk-ghost" speed={-0.18} aria-hidden="true">
          Stack
        </ParallaxLayer>
      </div>

      <div
        className="sk-groups"
        ref={groups}
        onPointerOver={(e) => !touch && highlightRelated(groups.current, e.target.closest('.sg-item')?.dataset.skill)}
        onPointerLeave={() => highlightRelated(groups.current, null)}
      >
        {SKILL_GROUPS.map((g, i) => (
          <SkillGroup key={g.id} group={g} index={i} />
        ))}
      </div>
    </section>
  )
}
