import { useEffect } from 'react'
import { SectionNavProvider, useSectionNav } from './components/SectionNav'
import GlobalBackground from './components/GlobalBackground'
import Navigation from './components/Navigation'
import CustomCursor from './components/CustomCursor'
import Footer from './components/Footer'
import { startSmoothScroll } from './lib/scroll'
import { ScrollTrigger } from './lib/motion'
import Home from './pages/Home'
import Skills from './pages/Skills'
import Journey from './pages/Journey'
import Projects from './pages/Projects'
import Contact from './pages/Contact'

function Shell() {
  const { markBooted } = useSectionNav()

  useEffect(() => startSmoothScroll(), [])
  // No blocking loader: content is in the DOM immediately; the hero choreography starts as
  // soon as fonts are ready (so split text measures correctly), capped at 700ms.
  useEffect(() => {
    let done = false
    const go = () => !done && ((done = true), markBooted())
    document.fonts?.ready.then(go)
    const t = setTimeout(go, 700)
    return () => clearTimeout(t)
  }, [markBooted])
  useEffect(() => {
    // trigger positions depend on final font metrics / lazy content height
    const refresh = () => ScrollTrigger.refresh()
    document.fonts?.ready.then(refresh)
    window.addEventListener('load', refresh)
    return () => window.removeEventListener('load', refresh)
  }, [])

  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <GlobalBackground />
      <Navigation />
      <main id="main" tabIndex={-1}>
        <Home />
        <Skills />
        <Journey />
        <Projects />
        <Contact />
      </main>
      <Footer />
      <CustomCursor />
      <svg className="fx-defs" aria-hidden="true" focusable="false">
        <filter id="liquid" x="-20%" y="-30%" width="140%" height="160%">
          <feTurbulence type="fractalNoise" baseFrequency="0.012 0.08" numOctaves="2" seed="4" result="noise" />
          <feDisplacementMap in="SourceGraphic" in2="noise" scale="0" xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </svg>
    </>
  )
}

export default function App() {
  return (
    <SectionNavProvider>
      <Shell />
    </SectionNavProvider>
  )
}
