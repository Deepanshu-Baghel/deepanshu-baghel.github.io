import { useEffect, useRef } from 'react'
import { JOURNEY } from '../data/content'
import { gsap, ScrollTrigger, prefersReducedMotion } from '../lib/motion'
import { useInView } from '../hooks/useIntro'
import TimelineEntry from '../components/journey/TimelineEntry'
import KineticText from '../components/motion/KineticText'
import TextScramble from '../components/motion/TextScramble'
import SectionMarker from '../components/motion/SectionMarker'
import { ParallaxLayer } from '../components/motion/Parallax'
import Shatter from '../components/Shatter'

// gradients defined once, outside the sliced copies of the landscape
function HorizonDefs() {
  return (
    <svg className="fx-defs" aria-hidden="true" focusable="false">
      <defs>
        <radialGradient id="jr-planet" cx="40%" cy="35%" r="70%">
          <stop offset="0%" stopColor="#3a2a20" />
          <stop offset="60%" stopColor="#17171a" />
          <stop offset="100%" stopColor="#0d0d0f" />
        </radialGradient>
        <linearGradient id="jr-path" x1="0" x2="1">
          <stop offset="0" stopColor="#FF8A3D" stopOpacity="0" />
          <stop offset="0.5" stopColor="#FF8A3D" />
          <stop offset="1" stopColor="#FFB56B" stopOpacity="0.2" />
        </linearGradient>
      </defs>
    </svg>
  )
}

function Horizon() {
  return (
    <svg className="jr-horizon" viewBox="0 0 800 420" preserveAspectRatio="xMidYMax slice">
      <circle cx="590" cy="150" r="120" fill="url(#jr-planet)" />
      <circle cx="590" cy="150" r="120" fill="none" stroke="rgba(255,181,107,0.35)" strokeWidth="1" />
      <path d="M0 330 L90 270 L150 300 L230 220 L300 280 L380 240 L450 300 L540 250 L620 300 L700 260 L800 300 L800 420 L0 420Z" fill="#141417" />
      <path d="M0 330 L90 270 L150 300 L230 220 L300 280 L380 240 L450 300 L540 250 L620 300 L700 260 L800 300" fill="none" stroke="rgba(255,138,61,0.45)" strokeWidth="1.2" />
      <path d="M0 380 L120 330 L210 360 L330 310 L460 370 L560 330 L680 370 L800 340 L800 420 L0 420Z" fill="#0c0c0e" />
      <path className="jr-trail" d="M40 400 C 200 380, 260 330, 380 335 S 560 300, 760 250" fill="none" stroke="url(#jr-path)" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  )
}

export default function Journey() {
  const root = useRef(null)
  const scene = useRef(null)
  const entered = useInView(scene)

  // the path draws itself with scroll; a glowing head travels at its tip
  useEffect(() => {
    if (prefersReducedMotion()) return
    const spine = root.current.querySelector('.tl-spine')
    const setScale = gsap.quickSetter(root.current.querySelector('.tl-progress'), 'scaleY')
    const setHead = gsap.quickSetter(root.current.querySelector('.tl-head'), 'y', 'px')
    const st = ScrollTrigger.create({
      trigger: root.current.querySelector('.tl'),
      start: 'top 65%',
      end: 'max',
      onUpdate: (s) => {
        setScale(s.progress)
        setHead(s.progress * spine.offsetHeight)
      },
    })
    setScale(st.progress)
    return () => st.kill()
  }, [])

  return (
    <section id="journey" tabIndex={-1} className="page page-journey" ref={root} aria-labelledby="journey-title">
      <HorizonDefs />
      <SectionMarker index="03" label="Developer Journey" />
      <div className="jr-hero">
        <header className="page-head">
          <p className="kicker">
            <TextScramble text="My path" /> <span className="slashes" aria-hidden="true">////</span>
          </p>
          <h2 id="journey-title" className="page-title">
            <KineticText text="Developer" type="split" />
            <KineticText text="Journey" type="split" className="accent" delay={0.15} />
          </h2>
          <KineticText as="p" type="lines" className="page-sub" delay={0.4} text="A timeline of learning, experience, and growth as a developer." />
        </header>

        <ParallaxLayer className="jr-scene" speed={0.1} aria-hidden="true">
          <div className="jr-scene-inner" ref={scene}>
            <Shatter itemKey="horizon" pattern="v" slices={9} ready={entered} render={() => <Horizon />} />
          </div>
          <div className="jr-explorer">
            <span />
          </div>
        </ParallaxLayer>
      </div>

      <div className="tl">
        <span className="tl-spine" aria-hidden="true">
          <span className="tl-progress" />
          <span className="tl-head" />
        </span>
        <ol className="tl-list" aria-label="Timeline">
          {JOURNEY.map((e, i) => (
            <TimelineEntry key={e.org} entry={e} index={i} />
          ))}
        </ol>
      </div>
    </section>
  )
}
