import { lazy, Suspense, useEffect, useRef } from 'react'
import { ArrowUpRight, Send } from 'lucide-react'
import { PROFILE, STATS } from '../data/content'
import { gsap, isSmallScreen, prefersReducedMotion } from '../lib/motion'
import { useSectionNav, SectionLink } from '../components/SectionNav'
import MagneticButton from '../components/MagneticButton'
import HeroPhoto from '../components/home/HeroPhoto'
import KineticText from '../components/motion/KineticText'
import TextScramble from '../components/motion/TextScramble'
import { ElementReveal, LineDraw, StaggerReveal } from '../components/motion/Reveal'

const HeroScene = lazy(() => import('../three/HeroScene'))

const fmt = (n) => n.toLocaleString('en-IN')

// Opening scene timing (seconds after first paint). Every step uses a different motion style.
const T = { meta: 0.05, hi: 0.15, first: 0.25, last: 0.6, role: 0.95, intro: 1.1, badges: 1.3, cta: 1.4, photo: 0.35, stats: 1.45 }

export default function Home() {
  const root = useRef(null)
  const { booted } = useSectionNav()
  const lite = isSmallScreen()

  // statistics count up when they reach the viewport (below the fold on phones)
  useEffect(() => {
    if (!booted || prefersReducedMotion()) return
    const ctx = gsap.context(() => {
      root.current.querySelectorAll('.stat-value').forEach((el) => {
        const end = Number(el.dataset.value)
        const o = { v: 0 }
        gsap.to(o, {
          v: end,
          duration: 1.8,
          delay: lite ? 0 : T.stats,
          ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 95%', once: true },
          onUpdate: () => (el.firstChild.textContent = fmt(Math.round(o.v))),
        })
      })
    }, root)
    return () => ctx.revert()
  }, [booted, lite])

  return (
    <section id="home" tabIndex={-1} className="page page-home" ref={root} aria-labelledby="home-title">
      <div className="home-grid">
        <div className="home-copy">
          <div className="home-meta" aria-hidden="true">
            <TextScramble text="Portfolio — 2026" trigger="boot" delay={T.meta} />
            <LineDraw className="home-meta-line" trigger="boot" delay={T.meta + 0.1} />
            <TextScramble text="Aligarh, India" trigger="boot" delay={T.meta + 0.2} />
          </div>

          <KineticText as="p" text="Hi, I'm" type="blur" className="home-kicker kicker" trigger="boot" delay={T.hi} />
          <h1 id="home-title" className="home-name">
            <KineticText text={PROFILE.first} type="assemble" className="name-first" trigger="boot" delay={T.first} />
            <KineticText text={PROFILE.last} type="liquid" className="name-last" trigger="boot" delay={T.last} />
          </h1>
          <p className="home-role">
            <LineDraw className="home-role-line" trigger="boot" delay={T.role} />
            <TextScramble text={PROFILE.role} trigger="boot" delay={T.role + 0.15} duration={1} />
          </p>
          <KineticText as="p" text={PROFILE.intro} type="lines" className="home-intro" trigger="boot" delay={T.intro} />
          <StaggerReveal as="ul" type="pop" className="home-badges" ariaLabel="Highlights" trigger="boot" delay={T.badges} stagger={0.08}>
            {PROFILE.badges.map((b) => (
              <li key={b}>{b}</li>
            ))}
          </StaggerReveal>
          <StaggerReveal type="magnet" className="home-cta" trigger="boot" delay={T.cta} stagger={0.12} duration={0.9}>
            <MagneticButton>
              <SectionLink to="projects" className="btn btn-primary">
                <span>Explore My Work</span> <ArrowUpRight size={17} aria-hidden="true" className="btn-arrow" />
              </SectionLink>
            </MagneticButton>
            <MagneticButton>
              <SectionLink to="contact" className="btn btn-ghost">
                <Send size={15} aria-hidden="true" className="btn-arrow" /> <span>Let&apos;s Connect</span>
              </SectionLink>
            </MagneticButton>
          </StaggerReveal>
        </div>

        {/* no parallax here: a scroll-linked offset re-measured after load moved the photo
            right after its pieces had landed */}
        <div className="home-visual">
          <HeroPhoto delay={T.photo} />
          <Suspense fallback={null}>
            <HeroScene active={booted} lite={lite} />
          </Suspense>
          <ElementReveal as="span" type="wipe" className="home-vertical" trigger="boot" delay={0.9}>
            Full Stack
          </ElementReveal>
        </div>
      </div>

      <div className="stats-wrap">
        <LineDraw trigger={lite ? 'view' : 'boot'} delay={lite ? 0 : T.stats - 0.2} />
        <StaggerReveal as="ul" type="rise" className="stats" ariaLabel="At a glance" delay={lite ? 0 : T.stats} stagger={0.1}>
          {STATS.map((s) => (
            <li className="stat" key={s.label}>
              <span className="stat-value" data-value={s.value}>
                <span>{fmt(s.value)}</span>
                <em>{s.suffix}</em>
              </span>
              <span className="stat-label">
                {s.label}
                <small>{s.context}</small>
              </span>
            </li>
          ))}
        </StaggerReveal>
      </div>
    </section>
  )
}
