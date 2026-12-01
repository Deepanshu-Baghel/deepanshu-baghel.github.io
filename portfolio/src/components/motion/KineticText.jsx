import { useRef } from 'react'
import { motionProfile } from '../../lib/motion'
import { resolvePreset } from '../../motion/presets'
import { useMotion } from '../../hooks/useIntro'
import SplitText from '../SplitText'

/**
 * Typography with a motion preset.
 *  type: assemble | mask | split | rotate3d | blur | velocity | liquid | kinetic | words | lines
 *  trigger: 'view' (default) | 'boot';  delay, once
 *  any other prop is a preset option: duration, stagger, distance, rotation, blur, ease, direction…
 * On phones heavy presets swap to lighter equivalents; with reduced motion the text is simply shown.
 */
export default function KineticText({ text, type = 'mask', as = 'span', className = '', id, trigger, delay, once, ...options }) {
  const ref = useRef(null)
  const profile = motionProfile()
  const [, preset] = resolvePreset(type, profile)
  useMotion(ref, (el) => preset.build(el, options, profile), { trigger, delay, once })
  return (
    <SplitText
      innerRef={ref}
      as={as}
      text={text}
      mode={options.chars ? 'chars' : preset.split}
      open={preset.open}
      halves={preset.halves}
      wipe={preset.wipe}
      className={className}
      id={id}
    />
  )
}

// Named entry points for the common styles (same engine, readable call sites)
export const CharacterAssembly = (p) => <KineticText type="assemble" {...p} />
export const MaskReveal = (p) => <KineticText type="mask" {...p} />
export const SplitReveal = (p) => <KineticText type="split" {...p} />
export const BlurReveal = (p) => <KineticText type="blur" {...p} />
export const WordReveal = (p) => <KineticText type="words" {...p} />
export const KineticHeading = (p) => <KineticText type="kinetic" {...p} />
export const TextDistortion = (p) => <KineticText type="liquid" {...p} />
