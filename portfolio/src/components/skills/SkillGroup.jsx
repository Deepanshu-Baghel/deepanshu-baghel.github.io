import { useRef } from 'react'
import { useMagnetic, useTilt } from '../../hooks/usePointerFx'
import { ConceptIcon, TechIcon } from '../TechIcon'
import KineticText from '../motion/KineticText'
import TextScramble from '../motion/TextScramble'
import { ElementReveal, LineDraw, StaggerReveal } from '../motion/Reveal'

function SkillItem({ item }) {
  const ref = useRef(null)
  useMagnetic(ref, 0.22)
  return (
    // li = entrance target, inner chip = magnetic target (never the same element, see MagneticButton)
    <li className="sg-cell">
      <span className="sg-item" ref={ref} data-skill={item.name}>
        <span className="sg-item-icon">
          <TechIcon item={item} size={18} />
        </span>
        {item.name}
      </span>
    </li>
  )
}

/** One category: its frame lines draw in, the title masks up, the items scatter into place. */
export default function SkillGroup({ group, index }) {
  const ref = useRef(null)
  useTilt(ref, 4)
  const d = (index % 3) * 0.12
  return (
    <article className="sg" ref={ref} aria-labelledby={`sg-${group.id}`}>
      <LineDraw className="sg-edge sg-edge--top" delay={d} />
      <LineDraw axis="y" className="sg-edge sg-edge--left" delay={d + 0.15} />
      <span className="sg-sweep" aria-hidden="true" />
      <header className="sg-head">
        <TextScramble text={String(index + 1).padStart(2, '0')} className="sg-num" delay={d} />
        <ElementReveal as="span" type="pop" className="sg-icon" delay={d + 0.1}>
          <ConceptIcon name={group.icon} size={18} />
        </ElementReveal>
        <KineticText as="h3" id={`sg-${group.id}`} text={group.title} type="mask" chars stagger={0.018} className="sg-title" delay={d + 0.15} />
      </header>
      <StaggerReveal as="ul" type="scatter" className="sg-items" delay={d + 0.3} stagger={0.05} duration={0.75}>
        {group.items.map((item) => (
          <SkillItem key={item.name} item={item} />
        ))}
      </StaggerReveal>
    </article>
  )
}
