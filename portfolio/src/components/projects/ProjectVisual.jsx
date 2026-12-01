import { Lock, KeyRound, Globe, Ship, MapPin, ShieldCheck, MessageSquare, CreditCard, ArrowRight, FileText, Briefcase, Sparkles, Check } from 'lucide-react'

// Stylized concept visuals built from the projects' real feature sets.
// Labelled as concept art: they are not screenshots of the deployed products.

function Chrome({ label, children }) {
  return (
    <div className="pv">
      <div className="pv-bar">
        <i />
        <i />
        <i />
        <span className="pv-url">{label}</span>
      </div>
      <div className="pv-body">{children}</div>
      <span className="pv-note">Concept visual</span>
    </div>
  )
}

function KaamSetHai() {
  return (
    <Chrome label="marketplace · booking & live tracking">
      <div className="pv-k">
        <div className="pv-k-map">
          <svg viewBox="0 0 300 220" preserveAspectRatio="none" aria-hidden="true">
            <path d="M20 190 C 80 170, 90 110, 150 110 S 230 60, 280 30" className="pv-route" />
          </svg>
          <span className="pv-pin pv-pin--a">
            <MapPin size={14} />
          </span>
          <span className="pv-pin pv-pin--b">
            <MapPin size={14} />
          </span>
          <span className="pv-k-eta">Worker en route</span>
        </div>
        <div className="pv-k-side">
          <div className="pv-card">
            <b>Booking</b>
            <div className="pv-steps">
              <span className="on">Booked</span>
              <span className="on">Assigned</span>
              <span className="cur">On the way</span>
              <span>Done</span>
            </div>
          </div>
          <div className="pv-row">
            <ShieldCheck size={14} /> OTP + KYC verified
          </div>
          <div className="pv-row">
            <CreditCard size={14} /> Razorpay checkout
          </div>
          <div className="pv-row">
            <MessageSquare size={14} /> Live chat
          </div>
        </div>
      </div>
    </Chrome>
  )
}

function Zorvex() {
  const items = [Lock, KeyRound, Lock, KeyRound, Lock, KeyRound]
  return (
    <Chrome label="b2b sourcing · catalog · rfq">
      <div className="pv-z">
        <div className="pv-z-grid">
          {items.map((Icon, i) => (
            <div className="pv-z-tile" key={i}>
              <Icon size={22} strokeWidth={1.4} />
              <i />
              <i className="short" />
            </div>
          ))}
        </div>
        <div className="pv-z-side">
          <div className="pv-card">
            <b>RFQ → Quotation → Order</b>
            <div className="pv-z-flow">
              <span>RFQ</span>
              <ArrowRight size={12} />
              <span>Quote</span>
              <ArrowRight size={12} />
              <span className="cur">Order</span>
            </div>
          </div>
          <div className="pv-row">
            <Ship size={14} /> Shipment tracking
          </div>
          <div className="pv-row">
            <Globe size={14} /> i18n · SEO
          </div>
          <div className="pv-z-globe" />
        </div>
      </div>
    </Chrome>
  )
}

function ResumeAnalyzer() {
  // keyword rows are illustrative of JD matching, not real output
  const keywords = ['React.js', 'Node.js', 'REST APIs', 'MongoDB']
  return (
    <Chrome label="ai resume evaluation · jd matching">
      <div className="pv-r">
        <div className="pv-r-doc">
          <div className="pv-r-doc-head">
            <FileText size={14} /> Resume
          </div>
          <i />
          <i className="short" />
          <i />
          <i className="hl" />
          <i />
          <i className="short hl" />
          <i />
          <i className="short" />
        </div>
        <div className="pv-r-mid">
          <svg className="pv-r-ring" viewBox="0 0 120 120" aria-hidden="true">
            <circle cx="60" cy="60" r="48" className="track" />
            <circle cx="60" cy="60" r="48" className="arc" />
          </svg>
          <span className="pv-r-ai">
            <Sparkles size={20} />
          </span>
          <b>Match scoring</b>
          <span className="pv-r-tags">
            <em>NLP</em>
            <em>OpenAI</em>
          </span>
        </div>
        <div className="pv-r-jd">
          <div className="pv-r-doc-head">
            <Briefcase size={14} /> Job description
          </div>
          {keywords.map((k) => (
            <div className="pv-r-kw" key={k}>
              <Check size={12} /> {k}
            </div>
          ))}
        </div>
      </div>
    </Chrome>
  )
}

const VISUALS = { kaamsethai: KaamSetHai, zorvex: Zorvex, 'resume-analyzer': ResumeAnalyzer }

export default function ProjectVisual({ id }) {
  const V = VISUALS[id]
  return <V />
}
