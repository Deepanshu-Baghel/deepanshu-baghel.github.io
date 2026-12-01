import { lazy, Suspense, useRef } from 'react'
import { Mail, Phone, MapPin } from 'lucide-react'
import { CONTACT } from '../data/content'
import { isSmallScreen } from '../lib/motion'
import { useInView } from '../hooks/useIntro'
import KineticText from '../components/motion/KineticText'
import ParticleText from '../components/motion/ParticleText'
import TextScramble from '../components/motion/TextScramble'
import SectionMarker from '../components/motion/SectionMarker'
import { ElementReveal, StaggerReveal } from '../components/motion/Reveal'
import { ParallaxLayer } from '../components/motion/Parallax'
import MagneticButton from '../components/MagneticButton'
import ContactForm from '../components/contact/ContactForm'
import { BrandIcon, LinkedInMark } from '../components/TechIcon'

const ContactScene = lazy(() => import('../three/ContactScene'))

const SOCIAL_ICON = {
  LinkedIn: <LinkedInMark size={20} />,
  GitHub: <BrandIcon name="siGithub" size={20} title="GitHub" />,
  LeetCode: <BrandIcon name="siLeetcode" size={20} title="LeetCode" />,
}

export default function Contact() {
  const root = useRef(null)
  const entered = useInView(root)

  return (
    <section id="contact" tabIndex={-1} className="page page-contact" ref={root} aria-labelledby="contact-title">
      <SectionMarker index="05" label="Let's Connect" />
      <div className="ct-grid">
        <div className="ct-copy">
          <p className="kicker">
            <TextScramble text="Let's connect" /> <span className="slashes" aria-hidden="true">////</span>
          </p>
          <h2 id="contact-title" className="page-title ct-title">
            <KineticText text="Let's Build" type="kinetic" />
            <KineticText text="Something" type="velocity" delay={0.3} />
            <span className="split">
              <ParticleText text="Great." fallback="kinetic" delay={0.5} />
            </span>
          </h2>
          <KineticText
            as="p"
            type="lines"
            className="page-sub"
            delay={0.55}
            text="Have an idea, an opportunity, or a project in mind? Let's connect and turn it into something meaningful."
          />

          <StaggerReveal as="ul" type="left" className="ct-list" delay={0.7} stagger={0.1} distance={50}>
            <li className="ct-item">
              <span className="ct-icon">
                <Mail size={18} aria-hidden="true" />
              </span>
              <span>
                <small>Email</small>
                <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
              </span>
            </li>
            <li className="ct-item">
              <span className="ct-icon">
                <Phone size={18} aria-hidden="true" />
              </span>
              <span>
                <small>Phone</small>
                <a href={CONTACT.phoneHref}>{CONTACT.phone}</a>
              </span>
            </li>
            <li className="ct-item">
              <span className="ct-icon">
                <MapPin size={18} aria-hidden="true" />
              </span>
              <span>
                <small>Location</small>
                {CONTACT.location}
              </span>
            </li>
          </StaggerReveal>

          <div className="ct-bottom">
            <StaggerReveal as="ul" type="pop" className="ct-social" ariaLabel="Profiles" delay={0.9} stagger={0.08}>
              {CONTACT.socials.map((s) => (
                <li key={s.name}>
                  <MagneticButton strength={0.4}>
                    {s.url ? (
                      <a href={s.url} target="_blank" rel="noopener noreferrer" className="ct-soc" aria-label={`${s.name} profile (opens in new tab)`}>
                        {SOCIAL_ICON[s.name]}
                      </a>
                    ) : (
                      <span className="ct-soc is-pending" title={`${s.name} link coming soon`} aria-label={`${s.name} link coming soon`}>
                        {SOCIAL_ICON[s.name]}
                      </span>
                    )}
                  </MagneticButton>
                </li>
              ))}
            </StaggerReveal>
            <ElementReveal as="p" type="wipe" className="ct-avail" delay={1.1}>
              <span className="pulse" aria-hidden="true" />
              <span>
                <small>Available for</small>
                New Opportunities
              </span>
            </ElementReveal>
          </div>
        </div>

        <div className="ct-side">
          <ParallaxLayer className="ct-scene" speed={0.14}>
            <Suspense fallback={null}>
              {entered && <ContactScene active lite={isSmallScreen()} />}
            </Suspense>
          </ParallaxLayer>
          <ElementReveal type="perspective" rotation={32} distance={80} delay={0.3}>
            <ContactForm />
          </ElementReveal>
        </div>
      </div>
    </section>
  )
}
