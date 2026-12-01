import { useRef } from 'react'
import { useMotion } from '../../hooks/useIntro'
import { scrambleTimeline } from '../../motion/scramble'

/** Small labels that decode into place. Screen readers always get the final text. */
export default function TextScramble({ text, as: Tag = 'span', className = '', trigger, delay, once, duration }) {
  const ref = useRef(null)
  useMotion(ref, (el) => scrambleTimeline(el.querySelector('.scr'), text, { duration }), { trigger, delay, once })
  return (
    <Tag ref={ref} className={`scramble ${className}`}>
      <span className="sr-only">{text}</span>
      <span className="scr" aria-hidden="true">
        {text}
      </span>
    </Tag>
  )
}
