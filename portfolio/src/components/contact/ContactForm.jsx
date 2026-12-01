import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, CircleAlert, Check, LoaderCircle } from 'lucide-react'
import { CONTACT } from '../../data/content'
import { gsap, EASE } from '../../lib/motion'
import { useMotion } from '../../hooks/useIntro'

const customEndpoint = import.meta.env.VITE_CONTACT_ENDPOINT
const formAction = `https://formsubmit.co/${CONTACT.email}`

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

export function validate({ name, email, message }) {
  const errors = {}
  if (name.trim().length < 2) errors.name = 'Please enter your name.'
  else if (name.length > 100) errors.name = 'Name is too long.'
  if (!EMAIL_RE.test(email.trim())) errors.email = 'Please enter a valid email address.'
  if (message.trim().length < 10) errors.message = 'Message should be at least 10 characters.'
  else if (message.length > 5000) errors.message = 'Message is too long (5000 characters max).'
  return errors
}

export default function ContactForm() {
  const [values, setValues] = useState({ name: '', email: '', message: '' })
  const [touched, setTouched] = useState({})
  const [status, setStatus] = useState('idle') // idle | sending | success | error
  const [serverMsg, setServerMsg] = useState('')
  const trap = useRef(null)
  const formRef = useRef(null)
  const submitting = useRef(false)
  const [redirecting, setRedirecting] = useState(false)
  const busy = redirecting || status === 'sending'

  useEffect(() => {
    const reset = () => {
      submitting.current = false
      setRedirecting(false)
    }
    window.addEventListener('pageshow', reset)
    return () => window.removeEventListener('pageshow', reset)
  }, [])

  // fields arrive one by one after the panel hinges in; purely visual, never touches input state
  useMotion(
    formRef,
    (el) =>
      gsap
        .timeline()
        .from(el.querySelectorAll('.cf-title, .cf-field, .cf-submit'), { y: 22, opacity: 0, duration: 0.7, stagger: 0.08, ease: EASE.primary, clearProps: 'transform' }),
    { delay: 0.6 },
  )

  const errors = validate(values)
  const show = (k) => touched[k] && errors[k]

  const set = (k) => (e) => setValues((v) => ({ ...v, [k]: e.target.value }))
  const blur = (k) => () => setTouched((t) => ({ ...t, [k]: true }))

  const mailto = `mailto:${CONTACT.email}?subject=${encodeURIComponent(`Portfolio enquiry from ${values.name || 'a visitor'}`)}&body=${encodeURIComponent(values.message)}`

  async function onSubmit(e) {
    setTouched({ name: true, email: true, message: true })
    if (Object.keys(errors).length) {
      e.preventDefault()
      const firstBad = ['name', 'email', 'message'].find((k) => errors[k])
      document.getElementById(`cf-${firstBad}`)?.focus()
      return
    }
    if (trap.current?.value || submitting.current || status === 'sending') {
      e.preventDefault()
      return
    }
    if (!customEndpoint) {
      // Keep the form fields enabled so the browser includes them in the native POST.
      submitting.current = true
      setRedirecting(true)
      return
    }

    e.preventDefault()
    setStatus('sending')
    setServerMsg('')
    try {
      const payload = { name: values.name.trim(), email: values.email.trim(), message: values.message.trim() }
      const res = await fetch(customEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(payload),
      })
      if (!res.ok) throw new Error(`HTTP ${res.status}`)
      setStatus('success')
      setValues({ name: '', email: '', message: '' })
      setTouched({})
    } catch {
      setStatus('error')
      setServerMsg('Your message could not be sent. Please try again, or email me directly.')
    }
  }

  const field = (k, label, props = {}) => {
    const Tag = k === 'message' ? 'textarea' : 'input'
    return (
      <div className={`cf-field ${show(k) ? 'is-error' : ''}`}>
        <label htmlFor={`cf-${k}`}>{label}</label>
        <Tag
          id={`cf-${k}`}
          name={k}
          value={values[k]}
          onChange={set(k)}
          onBlur={blur(k)}
          aria-invalid={show(k) ? 'true' : 'false'}
          aria-describedby={show(k) ? `cf-${k}-err` : undefined}
          disabled={status === 'sending'}
          {...props}
        />
        <span className="cf-line" aria-hidden="true" />
        {show(k) && (
          <span className="cf-err" id={`cf-${k}-err`}>
            {errors[k]}
          </span>
        )}
      </div>
    )
  }

  return (
    <form ref={formRef} className="cf" action={formAction} method="post" onSubmit={onSubmit} noValidate aria-labelledby="cf-title">
      <h3 id="cf-title" className="cf-title">
        Send a message
      </h3>
      {field('name', 'Your name', { autoComplete: 'name', maxLength: 100 })}
      {field('email', 'Your email', { type: 'email', autoComplete: 'email', inputMode: 'email' })}
      {field('message', 'Your message', { rows: 5, maxLength: 5000 })}
      <input ref={trap} type="text" name="_honey" tabIndex={-1} autoComplete="off" className="cf-trap" aria-hidden="true" />

      {!customEndpoint && <input type="hidden" name="_subject" value="New portfolio enquiry" />}

      <button type="submit" className="btn btn-primary cf-submit" disabled={busy}>
        {busy ? (
          <>
            <LoaderCircle size={16} className="spin" aria-hidden="true" /> Sending…
          </>
        ) : (
          <>
            Send Message <ArrowUpRight size={16} aria-hidden="true" />
          </>
        )}
      </button>

      {!customEndpoint && <small>Continue to FormSubmit to finish sending your message.</small>}

      <div className="cf-status" role="status" aria-live="polite">
        {redirecting && <p>Waiting for FormSubmit. You may be asked to verify before sending.</p>}
        {status === 'success' && (
          <p className="cf-ok">
            <Check size={16} aria-hidden="true" /> Thanks, your message was submitted.
          </p>
        )}
        {status === 'error' && (
          <p className="cf-bad">
            <CircleAlert size={16} aria-hidden="true" /> {serverMsg}{' '}
            <a href={mailto}>Email {CONTACT.email}</a>
          </p>
        )}
      </div>
    </form>
  )
}
