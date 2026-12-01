import { useEffect, useRef, useState } from 'react'
import { PROFILE } from '../../data/content'
import { gsap, EASE, prefersReducedMotion } from '../../lib/motion'
import { useTilt } from '../../hooks/usePointerFx'
import { useMotion } from '../../hooks/useIntro'
import { useSectionNav } from '../SectionNav'
import { FloatingElement } from '../motion/Parallax'
import Shatter from '../Shatter'
import { assembleImage } from '../../motion/imageAssembly'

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

/**
 * Wait for the real photo to load so fragments never assemble an empty frame.
 * Uses the load event, not img.decode(): decode() can stay pending while the browser isn't
 * painting (background/occluded tab), which left the portrait hidden. 2.5s cap as a backstop.
 */
function usePhotoReady() {
  const [ready, setReady] = useState(!PROFILE.photo)
  useEffect(() => {
    if (!PROFILE.photo) return
    const img = new Image()
    const done = () => setReady(true)
    img.onload = done
    img.onerror = done
    img.src = PROFILE.photo
    if (img.complete) done()
    const t = setTimeout(done, 2500)
    return () => clearTimeout(t)
  }, [])
  return ready
}

/**
 * Multi-layer portrait reveal: back plate wipes up → frame + corner marks draw →
 * portrait assembles from fragments → glass shard and tag float in → light streak.
 */
export default function HeroPhoto({ delay = 0.35 }) {
  const stage = useRef(null)
  const { booted } = useSectionNav()
  const photoReady = usePhotoReady()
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

  // fragments start once the frame has opened (and the photo, if any, is decoded)
  useEffect(() => {
    if (!booted || !photoReady) return
    if (prefersReducedMotion()) return setAssemble(true)
    // the photo's pieces fly in from across the screen, so they launch while the frame is opening
    const call = gsap.delayedCall(delay + (PROFILE.photo ? 0.15 : 0.45), () => setAssemble(true))
    return () => call.kill()
  }, [booted, photoReady, delay])

  // Photo: screen-wide WebGL fragment assembly, then the sharp DOM image cross-fades in.
  const frameRef = useRef(null)
  const imgRef = useRef(null)
  useEffect(() => {
    const img = imgRef.current
    if (!PROFILE.photo || !img) return
    if (prefersReducedMotion()) return
    gsap.set(img, { opacity: 0 })
    if (!assemble) return
    let alive = true
    let shown = false
    const reveal = () => {
      if (!alive || shown) return
      shown = true
      gsap.to(img, { opacity: 1, duration: 0.15, ease: 'none' })
      gsap.fromTo(frameRef.current.querySelector('.hp-sweep'), { xPercent: -130, opacity: 1 }, { xPercent: 130, opacity: 1, duration: 0.9, ease: 'power2.inOut' })
    }
    // background tab: nobody would see the flight, just show the photo
    if (document.hidden) return reveal()
    assembleImage({ frame: frameRef.current, src: PROFILE.photo, objectPos: [0.5, 0.3] })
      .then(reveal)
      .catch(reveal) // no WebGL → the photo still appears
    // safety net: the portrait can never stay hidden, whatever happens to the effect
    const backstop = setTimeout(reveal, 6000)
    return () => {
      alive = false
      clearTimeout(backstop)
    }
  }, [assemble])

  return (
    <div className="hp" ref={stage}>
      <div className="hp-backplate" />
      <div className="hp-frame" ref={frameRef}>
        {PROFILE.photo ? (
          <img ref={imgRef} className="hp-img" src={PROFILE.photo} alt="Portrait of Deepanshu Baghel" decoding="async" />
        ) : (
          <Shatter itemKey="portrait" ready={assemble} cols={4} rows={5} render={() => <Portrait />} />
        )}
        <div className="hp-light" />
        <span className="hp-sweep" aria-hidden="true" />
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
