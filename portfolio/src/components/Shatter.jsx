import { useLayoutEffect, useMemo, useRef, useState } from 'react'
import { gsap, EASE, prefersReducedMotion, motionProfile } from '../lib/motion'
import { unitShards, stripShards } from '../lib/fragments'

/**
 * ImageFragmentReveal / ImageAssembly / slice reveal — element-sized entrance & swap.
 * pattern: 'tri' (geometric fragments) | 'v' | 'h' (vertical / horizontal slices).
 * - First time `ready` is true: `render(itemKey)` assembles from scattered shards, then a light sweep.
 * - When `itemKey` changes: the current item breaks apart in depth while the next assembles.
 * After each animation it collapses back to one plain layer (shards only exist mid-animation).
 * Each shard is a clipped copy of the content, so it uses 2D transforms only (no preserve-3d,
 * no filters) and a small grid — cheap to composite, never blocks scrolling.
 */
export default function Shatter({ itemKey, render, ready = true, cols = 3, rows = 3, slices = 7, pattern = 'tri', className = '', onDone }) {
  const root = useRef(null)
  const [layers, setLayers] = useState([]) // [{ key, mode: 'in' | 'out' | 'static' }]
  const shown = useRef(null)
  // fragment budget scales with the device: desktop full, tablet −1 col, phone 2×3 / 4 slices
  const geo = useMemo(() => {
    const p = motionProfile()
    if (pattern !== 'tri') return stripShards(p.mobile ? 4 : p.tablet ? Math.ceil(slices * 0.7) : slices, pattern)
    return p.mobile ? unitShards(2, 3) : unitShards(p.tablet ? Math.max(2, cols - 1) : cols, rows)
  }, [cols, rows, slices, pattern, itemKey])

  // decide which layers to render
  useLayoutEffect(() => {
    if (!ready) return
    if (prefersReducedMotion()) {
      shown.current = itemKey
      setLayers([{ key: itemKey, mode: 'static' }])
      return
    }
    if (shown.current === itemKey) return
    const prev = shown.current
    shown.current = itemKey
    setLayers(prev == null ? [{ key: itemKey, mode: 'in' }] : [{ key: prev, mode: 'out' }, { key: itemKey, mode: 'in' }])
  }, [itemKey, ready])

  // animate whatever shard layers are mounted
  useLayoutEffect(() => {
    if (!layers.some((l) => l.mode !== 'static')) return
    const R = gsap.utils.random
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          setLayers([{ key: shown.current, mode: 'static' }])
          onDone?.()
        },
      })
      const outs = root.current.querySelectorAll('.sh-layer[data-mode="out"] .sh-piece')
      const ins = root.current.querySelectorAll('.sh-layer[data-mode="in"] .sh-piece')
      outs.forEach((p) =>
        tl.to(
          p,
          {
            x: `${R(-40, 40)}%`,
            y: `${R(-30, 30)}%`,
            rotation: R(-40, 40),
            scale: R(0.6, 0.9),
            opacity: 0,
            duration: 0.6,
            ease: EASE.shard,
          },
          R(0, 0.15),
        ),
      )
      const inStart = outs.length ? 0.18 : 0
      if (pattern !== 'tri') {
        // slices: alternate from above/below (or left/right), slight lean, then lock flush
        const axis = pattern === 'v' ? 'yPercent' : 'xPercent'
        ins.forEach((p, i) =>
          tl.fromTo(
            p,
            { [axis]: (i % 2 ? 1 : -1) * R(25, 45), rotation: (i % 2 ? 1 : -1) * R(2, 5), opacity: 0 },
            { [axis]: 0, rotation: 0, opacity: 1, duration: 0.9, ease: EASE.primary },
            inStart + i * 0.06,
          ),
        )
      } else
      ins.forEach((p) =>
        tl.fromTo(
          p,
          {
            x: `${R(-35, 35)}%`,
            y: `${R(-35, 35)}%`,
            rotation: R(-35, 35),
            scale: R(0.7, 1.2),
            opacity: 0,
          },
          { x: 0, y: 0, rotation: 0, scale: 1, opacity: 1, duration: 0.85, ease: EASE.primary },
          inStart + R(0, 0.25),
        ),
      )
      const sweep = root.current.querySelector('.sh-sweep')
      tl.fromTo(sweep, { xPercent: -130, opacity: 1 }, { xPercent: 130, duration: 0.8, ease: 'power2.inOut' }, '-=0.45')
      tl.set(sweep, { opacity: 0 })
    }, root)
    return () => ctx.revert()
  }, [layers])

  return (
    <div className={`sh ${className}`} ref={root}>
      {layers.map((l) =>
        l.mode === 'static' ? (
          <div className="sh-layer" key={`s-${l.key}`}>
            {render(l.key)}
          </div>
        ) : (
          <div className="sh-layer" data-mode={l.mode} key={`${l.mode}-${l.key}`} aria-hidden={l.mode === 'out'}>
            {geo.map((s, i) => (
              <div className="sh-piece" key={i} style={{ clipPath: s.clip, transformOrigin: s.origin }} aria-hidden={i > 0}>
                {render(l.key)}
              </div>
            ))}
          </div>
        ),
      )}
      <div className="sh-sweep" aria-hidden="true" />
    </div>
  )
}

export { Shatter as ImageFragmentReveal, Shatter as ImageAssembly }
