import TextScramble from './TextScramble'
import { LineDraw } from './Reveal'

/** "02 ——— Skills & Expertise" chapter marker that opens each section of the scroll story. */
export default function SectionMarker({ index, label }) {
  return (
    <div className="section-marker" aria-hidden="true">
      <TextScramble text={index} className="section-marker-num" />
      <LineDraw className="section-marker-line" delay={0.1} />
      <TextScramble text={label} className="section-marker-label" delay={0.25} />
    </div>
  )
}
