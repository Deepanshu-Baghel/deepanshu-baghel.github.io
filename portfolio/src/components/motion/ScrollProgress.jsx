import { useEffect, useRef } from 'react'
import { gsap, ScrollTrigger } from '../../lib/motion'

/** Hairline under the navbar showing page progress. One trigger, quickSetter, no React renders. */
export default function ScrollProgress() {
  const bar = useRef(null)
  useEffect(() => {
    const set = gsap.quickSetter(bar.current, 'scaleX')
    const st = ScrollTrigger.create({ start: 0, end: 'max', onUpdate: (s) => set(s.progress) })
    set(st.progress)
    return () => st.kill()
  }, [])
  return (
    <div className="scroll-progress" aria-hidden="true">
      <span ref={bar} />
    </div>
  )
}
