import { useRef, useState } from 'react'
import { Download } from 'lucide-react'
import { PROFILE } from '../data/content'
import { useMagnetic } from '../hooks/usePointerFx'

/**
 * Downloads the resume PDF from /public. If the file hasn't been added yet we say so
 * instead of downloading the SPA's HTML fallback as a broken "pdf".
 */
export default function ResumeButton({ className = '', magnetic, ...rest }) {
  const link = useRef(null)
  useMagnetic(link, magnetic ? 0.25 : 0)
  const [msg, setMsg] = useState('')
  const timer = useRef(0)

  const onClick = async (e) => {
    e.preventDefault()
    try {
      const res = await fetch(PROFILE.resumeUrl, { method: 'HEAD' })
      const type = res.headers.get('content-type') || ''
      if (!res.ok || !type.includes('pdf')) throw new Error('missing')
      const a = document.createElement('a')
      a.href = PROFILE.resumeUrl
      a.download = 'Deepanshu_Baghel_Resume.pdf'
      document.body.appendChild(a)
      a.click()
      a.remove()
    } catch {
      setMsg('Resume PDF is being updated — please email me for a copy.')
      clearTimeout(timer.current)
      timer.current = setTimeout(() => setMsg(''), 4200)
    }
  }

  return (
    <>
      <a ref={link} href={PROFILE.resumeUrl} className={`btn-resume ${className}`} onClick={onClick} download {...rest}>
        <Download size={15} aria-hidden="true" className="btn-arrow btn-arrow--down" />
        <span>Download Resume</span>
      </a>
      <span className={`toast ${msg ? 'is-on' : ''}`} role="status" aria-live="polite">
        {msg}
      </span>
    </>
  )
}
