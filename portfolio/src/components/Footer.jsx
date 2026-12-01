import { ArrowUp } from 'lucide-react'
import { CONTACT, PAGES, PROFILE } from '../data/content'
import { SectionLink } from './SectionNav'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-top">
        <SectionLink to="home" className="footer-brand" aria-label="Back to top">
          D<span>.</span>
        </SectionLink>
        <nav aria-label="Footer" className="footer-links">
          {PAGES.map((p) => (
            <SectionLink key={p.id} to={p.id}>
              {p.label}
            </SectionLink>
          ))}
        </nav>
        <SectionLink to="home" className="footer-top-btn" aria-label="Back to top">
          <ArrowUp size={18} aria-hidden="true" />
        </SectionLink>
      </div>
      <div className="footer-bottom">
        <span>
          © {new Date().getFullYear()} {PROFILE.first} {PROFILE.last} · {PROFILE.role}
        </span>
        <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
      </div>
    </footer>
  )
}
