// Reusable text-motion presets. Each preset declares how the text must be split
// (render contract for <SplitText>) and builds a GSAP timeline from that markup.
// Options (all optional): duration, stagger, distance, rotation, blur, ease, direction.
// Everything animates transform/opacity; blur only on desktop and cleared when done.

import { gsap, EASE } from '../lib/motion'

const R = gsap.utils.random
const $ = (el, sel) => el.querySelectorAll(sel)
const blurFrom = (p, o, px) => (p.blur && o.blur !== 0 ? { filter: `blur(${o.blur ?? px}px)`, clearProps: 'filter' } : {})

const DIRS = { up: [0, 1], down: [0, -1], left: [1, 0], right: [-1, 0] }

export const TEXT_PRESETS = {
  /** A · letters start as scattered fragments in depth and assemble into the word */
  assemble: {
    split: 'chars',
    open: true,
    build(el, o, p) {
      const d = o.distance ?? (p.desktop ? 150 : 70)
      return gsap.timeline().from($(el, '.split-char'), {
        x: () => R(-d, d),
        y: () => R(-d * 0.7, d * 0.7),
        ...(p.depth ? { z: () => R(-320, 220), rotationX: () => R(-110, 110), rotationY: () => R(-110, 110), transformPerspective: 700 } : {}),
        rotation: () => R(-(o.rotation ?? 70), o.rotation ?? 70),
        scale: () => R(0.3, 1.9),
        opacity: 0,
        ...blurFrom(p, o, 10),
        duration: o.duration ?? 1.15,
        ease: o.ease ?? EASE.primary,
        stagger: { each: o.stagger ?? 0.035, from: 'random' },
      })
    },
  },

  /** B · masked slide — words (or chars) rise/slide out of their clipping container */
  mask: {
    split: 'words',
    build(el, o) {
      const [dx, dy] = DIRS[o.direction ?? 'up']
      return gsap.timeline().from($(el, o.chars ? '.split-char' : '.split-inner'), {
        xPercent: dx * 110,
        yPercent: dy * 115,
        rotation: o.rotation ?? 0,
        duration: o.duration ?? 0.85,
        ease: o.ease ?? EASE.primary,
        stagger: o.stagger ?? 0.06,
      })
    },
  },

  /** C · split & reassemble — each letter is cut in two halves that travel apart and rejoin */
  split: {
    split: 'chars',
    open: true,
    halves: true,
    build(el, o, p) {
      const d = o.distance ?? (p.desktop ? 60 : 30)
      const tl = gsap.timeline({ defaults: { duration: o.duration ?? 1, ease: o.ease ?? EASE.primary } })
      tl.from($(el, '.half-top'), { y: -d, x: () => R(-d / 2, d / 2), rotation: () => R(-25, 25), opacity: 0, stagger: o.stagger ?? 0.04 }, 0)
      tl.from($(el, '.half-bot'), { y: d, x: () => R(-d / 2, d / 2), rotation: () => R(-25, 25), opacity: 0, stagger: o.stagger ?? 0.04 }, 0.06)
      return tl
    },
  },

  /** D · 3D rotation — words hinge up from behind the baseline */
  rotate3d: {
    split: 'words',
    open: true,
    build(el, o, p) {
      return gsap.timeline().from($(el, '.split-inner'), {
        rotationX: p.depth ? (o.rotation ?? -100) : 0,
        yPercent: p.depth ? 30 : 60,
        transformPerspective: 800,
        transformOrigin: '50% 100% -30px',
        opacity: 0,
        duration: o.duration ?? 1,
        ease: o.ease ?? EASE.primary,
        stagger: o.stagger ?? 0.09,
      })
    },
  },

  /** E · blur to sharp — letters drift in out of focus and converge */
  blur: {
    split: 'chars',
    open: true,
    build(el, o, p) {
      return gsap.timeline().from($(el, '.split-char'), {
        x: () => R(-(o.distance ?? 24), o.distance ?? 24),
        y: p.blur ? 0 : 12,
        opacity: 0,
        ...blurFrom(p, o, 14),
        duration: o.duration ?? 0.9,
        ease: o.ease ?? 'power3.out',
        stagger: { each: o.stagger ?? 0.03, from: o.from ?? 'start' },
      })
    },
  },

  /** F · directional velocity — characters arrive from alternating directions with skew */
  velocity: {
    split: 'chars',
    open: true,
    build(el, o, p) {
      const d = o.distance ?? (p.desktop ? 90 : 40)
      const dirs = [DIRS.left, DIRS.down, DIRS.right, DIRS.up]
      return gsap.timeline().from($(el, '.split-char'), {
        x: (i) => (o.direction ? DIRS[o.direction][0] : dirs[i % 4][0]) * -d,
        y: (i) => (o.direction ? DIRS[o.direction][1] : dirs[i % 4][1]) * -d,
        skewX: (i) => (o.direction ? DIRS[o.direction][0] : dirs[i % 4][0]) * 25,
        opacity: 0,
        duration: o.duration ?? 0.8,
        ease: o.ease ?? 'expo.out',
        stagger: o.stagger ?? 0.03,
      })
    },
  },

  /** G · liquid — SVG turbulence displacement settles to zero while letters rise */
  liquid: {
    split: 'chars',
    build(el, o) {
      const inner = el.querySelector('[aria-hidden]')
      const map = document.querySelector('#liquid feDisplacementMap')
      const tl = gsap.timeline()
      if (map && inner) {
        tl.set(inner, { filter: 'url(#liquid)' })
        tl.fromTo(map, { attr: { scale: o.strength ?? 90 } }, { attr: { scale: 0 }, duration: o.duration ?? 1.3, ease: 'power3.out' }, 0)
        tl.set(inner, { filter: 'none' })
      }
      tl.from($(el, '.split-char'), { yPercent: 105, scaleY: 1.6, transformOrigin: '50% 100%', duration: 0.9, ease: EASE.primary, stagger: o.stagger ?? 0.05 }, 0)
      return tl
    },
  },

  /** H · kinetic — letters drop in like weighted objects, overshoot a touch, settle */
  kinetic: {
    split: 'chars',
    open: true,
    build(el, o, p) {
      return gsap.timeline().from($(el, '.split-char'), {
        yPercent: o.fromBelow ? 140 : -140,
        rotation: () => R(-(o.rotation ?? 28), o.rotation ?? 28),
        transformOrigin: '50% 100%',
        opacity: 0,
        duration: o.duration ?? 0.95,
        ease: o.ease ?? (p.mobile ? 'power3.out' : 'back.out(1.7)'),
        stagger: o.stagger ?? 0.045,
      })
    },
  },

  /** J · cinematic word wipe — an orange block sweeps through each word's mask, then the word is left behind */
  words: {
    split: 'words',
    wipe: true,
    build(el, o) {
      const wipes = $(el, '.split-wipe')
      const words = $(el, '.split-inner')
      const each = o.stagger ?? 0.09
      const tl = gsap.timeline()
      tl.fromTo(wipes, { scaleX: 0, transformOrigin: '0% 50%' }, { scaleX: 1, duration: 0.42, ease: 'power3.inOut', stagger: each })
      tl.from(words, { opacity: 0, yPercent: 30, duration: 0.01, stagger: each }, 0.42)
      tl.to(wipes, { scaleX: 0, transformOrigin: '100% 50%', duration: 0.42, ease: 'power3.inOut', stagger: each }, 0.42)
      return tl
    },
  },

  /** paragraph lines — gentle masked word stagger, keeps body copy readable fast */
  lines: {
    split: 'words',
    build(el, o) {
      return gsap.timeline().from($(el, '.split-inner'), {
        yPercent: 100,
        duration: o.duration ?? 0.7,
        ease: o.ease ?? 'power3.out',
        stagger: o.stagger ?? 0.012,
      })
    },
  },
}

// Lighter equivalents on small/touch devices (same visual idea, fewer layers/filters)
const MOBILE = { assemble: 'velocity', split: 'mask', liquid: 'mask', rotate3d: 'mask' }

export function resolvePreset(type, p) {
  const t = p.mobile && MOBILE[type] ? MOBILE[type] : type
  return [t, TEXT_PRESETS[t] || TEXT_PRESETS.mask]
}
