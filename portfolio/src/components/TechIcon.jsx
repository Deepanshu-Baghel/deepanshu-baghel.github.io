// Explicit imports keep both icon packages tree-shaken (a namespace import would ship every icon).
import {
  siHtml5, siCss, siJavascript, siReact, siNodedotjs, siExpress, siMongodb,
  siOpenjdk, siGit, siGithub, siRazorpay, siLeetcode,
} from 'simple-icons'
import {
  Layers, Server, Database, CodeXml, Wrench, Plug, Smartphone, Braces, Gauge, KeyRound,
  Fingerprint, MessageSquare, LayoutDashboard, Rocket, Globe, GraduationCap, Briefcase, Sparkles,
} from 'lucide-react'

const SI = { siHtml5, siCss, siJavascript, siReact, siNodedotjs, siExpress, siMongodb, siOpenjdk, siGit, siGithub, siRazorpay, siLeetcode }
const Lucide = { Layers, Server, Database, CodeXml, Wrench, Plug, Smartphone, Braces, Gauge, KeyRound, Fingerprint, MessageSquare, LayoutDashboard, Rocket, Globe, GraduationCap, Briefcase, Sparkles }

/** Real brand logo (simple-icons, rendered in the site palette) or a lucide concept icon. */
export function BrandIcon({ name, size = 22, title }) {
  const icon = SI[name]
  if (!icon) return null
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" role="img" aria-label={title || icon.title}>
      <path d={icon.path} />
    </svg>
  )
}

export function ConceptIcon({ name, size = 20, ...rest }) {
  const Icon = Lucide[name]
  return Icon ? <Icon size={size} strokeWidth={1.6} aria-hidden="true" {...rest} /> : null
}

export function TechIcon({ item, size }) {
  return item.logo ? <BrandIcon name={item.logo} size={size} title={item.name} /> : <ConceptIcon name={item.icon} size={size} />
}

/** LinkedIn's mark isn't distributed by simple-icons/lucide; a neutral monogram instead. */
export function LinkedInMark({ size = 20 }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" rx="4" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <text x="12" y="16.6" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="Inter Variable, sans-serif" fill="currentColor">
        in
      </text>
    </svg>
  )
}
