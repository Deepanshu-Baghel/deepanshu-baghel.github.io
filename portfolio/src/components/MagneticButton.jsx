import { useRef } from 'react'
import { useMagnetic } from '../hooks/usePointerFx'

/**
 * Wraps any button/link so it leans toward the cursor; the label moves a bit further for depth.
 * The outer host is left for entrance animations — magnetic x/y tweens on the same element
 * would kill an entrance that hasn't played yet (hovered while scrolling in → stuck hidden).
 */
export default function MagneticButton({ children, className = '', strength = 0.3 }) {
  const wrap = useRef(null)
  const inner = useRef(null)
  useMagnetic(wrap, strength)
  useMagnetic(inner, strength * 0.5)
  return (
    <span className={`magnetic-host ${className}`}>
      <span className="magnetic" ref={wrap}>
        <span className="magnetic-inner" ref={inner}>
          {children}
        </span>
      </span>
    </span>
  )
}
