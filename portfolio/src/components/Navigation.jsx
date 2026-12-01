import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { PAGES } from '../data/content'
import { gsap, prefersReducedMotion } from '../lib/motion'
import { lockScroll } from '../lib/scroll'
import { SectionLink, useSectionNav } from './SectionNav'
import ResumeButton from './ResumeButton'
import ScrollProgress from './motion/ScrollProgress'

const pad = (n) => String(n).padStart(2, '0')

export default function Navigation() {
  const { active: target } = useSectionNav()
  const [open, setOpen] = useState(false)
  const links = useRef(null)
  const pill = useRef(null)
  const sheet = useRef(null)

  // sliding active indicator
  useLayoutEffect(() => {
    const place = (instant) => {
      const a = links.current?.querySelector(`[data-id="${target}"]`)
      if (!a || !pill.current) return
      const vars = { x: a.offsetLeft, width: a.offsetWidth, duration: instant ? 0 : 0.7, ease: 'cine' }
      gsap.to(pill.current, vars)
    }
    place(!pill.current?.style.width)
    const onResize = () => place(true)
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [target])

  // mobile sheet
  useEffect(() => {
    if (!sheet.current) return
    lockScroll(open)
    const items = sheet.current.querySelectorAll('.msheet-item, .msheet-foot')
    if (open) {
      gsap.set(sheet.current, { visibility: 'visible' })
      if (prefersReducedMotion()) return gsap.set(sheet.current, { clipPath: 'inset(0 0 0% 0)' })
      gsap
        .timeline()
        .fromTo(sheet.current, { clipPath: 'inset(0 0 100% 0)' }, { clipPath: 'inset(0 0 0% 0)', duration: 0.6, ease: 'cineInOut' })
        .fromTo(items, { yPercent: 60, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.6, stagger: 0.05, ease: 'cine' }, '-=0.25')
    } else {
      gsap.to(sheet.current, {
        clipPath: 'inset(0 0 100% 0)',
        duration: prefersReducedMotion() ? 0 : 0.45,
        ease: 'power3.in',
        onComplete: () => gsap.set(sheet.current, { visibility: 'hidden' }),
      })
    }
  }, [open])

  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const idx = PAGES.findIndex((p) => p.id === target)

  return (
    <>
      <header className="nav">
        <SectionLink to="home" className="nav-brand" aria-label="Deepanshu Baghel — home">
          D<span>.</span>
        </SectionLink>

        <nav aria-label="Primary" className="nav-links" ref={links}>
          <span className="nav-pill" ref={pill} aria-hidden="true" />
          {PAGES.map((p) => (
            <SectionLink key={p.id} to={p.id} data-id={p.id} className="nav-link" aria-current={target === p.id ? 'page' : undefined}>
              <span className="roll" data-text={p.label}>
                <span>{p.label}</span>
              </span>
            </SectionLink>
          ))}
        </nav>

        <div className="nav-right">
          <span className="nav-count" aria-hidden="true">
            <b key={idx}>{pad(idx + 1)}</b> / 05
          </span>
          <ResumeButton className="nav-resume" magnetic />
          <button
            className="nav-burger"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
        <ScrollProgress />
      </header>

      <div id="mobile-menu" className="msheet" ref={sheet} style={{ visibility: 'hidden' }} aria-hidden={!open}>
        <nav aria-label="Mobile" className="msheet-nav">
          {PAGES.map((p, i) => (
            <SectionLink
              key={p.id}
              to={p.id}
              className="msheet-item"
              tabIndex={open ? 0 : -1}
              aria-current={target === p.id ? 'page' : undefined}
              onClick={() => setOpen(false)}
            >
              <span className="msheet-num">{pad(i + 1)}</span>
              <span className="msheet-label">{p.label}</span>
            </SectionLink>
          ))}
        </nav>
        <div className="msheet-foot">
          <ResumeButton tabIndex={open ? 0 : -1} />
        </div>
      </div>

      <SideRail current={target} />
    </>
  )
}

/** Left numbered rail + bottom page label, as in the reference composition. */
function SideRail({ current }) {
  const idx = PAGES.findIndex((p) => p.id === current)
  const label = useRef(null)
  useEffect(() => {
    if (!label.current || prefersReducedMotion()) return
    gsap.fromTo(label.current, { yPercent: 100, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.6, ease: 'cine' })
  }, [current])
  return (
    <>
      <nav className="rail" aria-label="Sections">
        {PAGES.map((p, i) => (
          <SectionLink key={p.id} to={p.id} className="rail-item" aria-current={i === idx ? 'page' : undefined} aria-label={`${pad(i + 1)} ${p.label}`}>
            <span className="rail-num">{pad(i + 1)}</span>
            <span className="rail-label">{p.label}</span>
          </SectionLink>
        ))}
      </nav>
      <div className="pageno" aria-hidden="true">
        <span className="pageno-num">{pad(idx + 1)}</span>
        <span className="pageno-mask">
          <span className="pageno-label" ref={label}>
            {PAGES[idx]?.label}
          </span>
        </span>
      </div>
    </>
  )
}
