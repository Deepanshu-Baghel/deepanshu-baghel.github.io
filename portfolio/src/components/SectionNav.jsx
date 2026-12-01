import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react'
import { PAGES } from '../data/content'
import { ScrollTrigger } from '../lib/motion'
import { smoothScrollTo, lockScroll } from '../lib/scroll'

const Ctx = createContext(null)
export const useSectionNav = () => useContext(Ctx)

const ids = PAGES.map((p) => p.id)

function deferred() {
  let resolve
  const promise = new Promise((r) => (resolve = r))
  return { promise, resolve }
}

// Old route URLs (/skills, …) and #hash links both resolve to a section id.
function idFromLocation() {
  const hash = window.location.hash.slice(1)
  if (ids.includes(hash)) return hash
  const path = window.location.pathname.replace(/\/+$/, '') || '/'
  return PAGES.find((p) => p.path === path)?.id ?? null
}

/**
 * One continuous page: all sections stay mounted. This provider owns
 *  - scroll-spy (which section is under the viewport's centre line)
 *  - click-to-scroll (immediate, never blocked by animation)
 *  - the "booted" signal the loader resolves so intros don't play under it.
 */
export function SectionNavProvider({ children }) {
  const [active, setActive] = useState('home')
  const [booted, setBooted] = useState(false)
  const boot = useRef(deferred())
  const lockUntil = useRef(0)

  const markBooted = useCallback(() => {
    boot.current.resolve()
    setBooted(true)
  }, [])
  const whenBooted = useCallback(() => boot.current.promise, [])

  // scroll-spy: a 1px line at 45% of the viewport decides the active section
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        if (performance.now() < lockUntil.current) return
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id)
      },
      { rootMargin: '-45% 0px -55% 0px' },
    )
    ids.forEach((id) => {
      const el = document.getElementById(id)
      if (el) io.observe(el)
    })
    return () => io.disconnect()
  }, [])

  const scrollToSection = useCallback((id, { immediate = false } = {}) => {
    const el = document.getElementById(id)
    if (!el) return
    lockScroll(false) // e.g. mobile menu was open
    setActive(id)
    const seconds = smoothScrollTo(el, immediate)
    // keep the clicked item highlighted while we fly past other sections
    lockUntil.current = performance.now() + seconds * 1000 + 120
    el.focus({ preventScroll: true })
  }, [])

  // keep the URL shareable/reload-safe without adding history entries or triggering a scroll
  useEffect(() => {
    if (!booted) return
    window.history.replaceState(null, '', active === 'home' ? '/' : `/#${active}`)
  }, [active, booted])

  // deep links (#contact, legacy /contact) and manual hash edits
  useEffect(() => {
    // the browser would otherwise restore the old offset after our deep-link jump
    window.history.scrollRestoration = 'manual'
    const initial = idFromLocation()
    if (initial && initial !== 'home') {
      document.fonts?.ready.then(() => {
        ScrollTrigger.refresh()
        scrollToSection(initial, { immediate: true })
      })
    } else if (window.location.pathname !== '/') window.history.replaceState(null, '', '/')
    const onHash = () => {
      const id = window.location.hash.slice(1)
      // the browser has already jumped there natively (Lenis follows native scroll);
      // scrolling again would start from Lenis' stale offset and undo the jump
      if (ids.includes(id)) setActive(id)
    }
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [scrollToSection])

  const value = useMemo(
    () => ({ active, index: ids.indexOf(active), booted, whenBooted, markBooted, scrollToSection }),
    [active, booted, whenBooted, markBooted, scrollToSection],
  )
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

/** Real #anchor (works without JS, middle-click etc.) that scrolls smoothly in-page. */
export function SectionLink({ to, children, onClick, ...rest }) {
  const { scrollToSection } = useSectionNav()
  return (
    <a
      href={`#${to}`}
      onClick={(e) => {
        onClick?.(e)
        if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return
        e.preventDefault()
        scrollToSection(to)
      }}
      {...rest}
    >
      {children}
    </a>
  )
}
