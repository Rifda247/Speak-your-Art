import { useState } from 'react'
import Reveal from './Reveal.jsx'
import { CONTACT_EMAIL, FORM_ENDPOINT, INSTAGRAM_URL, TIKTOK_URL } from '../config.js'

const EMPTY = { name: '', email: '', subject: '', message: '' }
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

function validate(values) {
  const errors = {}
  if (values.name.trim().length < 2) errors.name = 'Enter your name (at least 2 characters).'
  if (!values.email.trim()) errors.email = 'Enter your email address.'
  else if (!EMAIL_RE.test(values.email.trim())) errors.email = 'Enter a valid email, like name@example.com.'
  if (values.subject.trim().length < 3) errors.subject = 'Add a subject (at least 3 characters).'
  if (values.message.trim().length < 10) errors.message = 'Write a message of at least 10 characters.'
  return errors
}

export default function Contact() {
  const [values, setValues] = useState(EMPTY)
  const [errors, setErrors] = useState({})
  const [touched, setTouched] = useState({})
  // idle | sending | opened | sent | failed
  const [status, setStatus] = useState('idle')

  const update = (e) => {
    const { name, value } = e.target
    const next = { ...values, [name]: value }
    setValues(next)
    if (touched[name]) setErrors(validate(next))
    if (status !== 'idle' && status !== 'sending') setStatus('idle')
  }

  const blur = (e) => {
    setTouched((t) => ({ ...t, [e.target.name]: true }))
    setErrors(validate(values))
  }

  const submit = async (e) => {
    e.preventDefault()
    const found = validate(values)
    setErrors(found)
    setTouched({ name: true, email: true, subject: true, message: true })
    if (Object.keys(found).length) {
      const first = ['name', 'email', 'subject', 'message'].find((k) => found[k])
      document.getElementById(`field-${first}`)?.focus()
      return
    }

    if (FORM_ENDPOINT) {
      setStatus('sending')
      try {
        const res = await fetch(FORM_ENDPOINT, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(values),
        })
        if (!res.ok) throw new Error(`Request failed: ${res.status}`)
        setStatus('sent')
        setValues(EMPTY)
        setTouched({})
      } catch {
        setStatus('failed')
      }
      return
    }

    // No backend configured: hand the message to the visitor's email app.
    // Nothing is delivered until they press send there.
    const body = `${values.message.trim()}\n\n${values.name.trim()}\n${values.email.trim()}`
    const href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(values.subject.trim())}&body=${encodeURIComponent(body)}`
    window.location.href = href
    setStatus('opened')
  }

  const field = (name) => ({
    id: `field-${name}`,
    name,
    value: values[name],
    onChange: update,
    onBlur: blur,
    'aria-invalid': errors[name] && touched[name] ? 'true' : 'false',
    'aria-describedby': errors[name] && touched[name] ? `err-${name}` : undefined,
  })
  const err = (name) =>
    errors[name] && touched[name] ? (
      <span id={`err-${name}`} className="field__error">
        {errors[name]}
      </span>
    ) : null

  return (
    <section id="contact" className="contact" aria-labelledby="contact-title">
      <div className="contact__grid">
        <div className="contact__intro">
          <h2 id="contact-title" className="section-title">
            LET&rsquo;S START A CONVERSATION.
          </h2>
          <p className="section-sub">We&rsquo;d Love to Hear From You.</p>

          <Reveal as="div" className="contact__copy">
            <p>
              Whether you&rsquo;re an aspiring poet, creative enthusiast, potential sponsor,
              organisation or someone interested in collaborating with us, we&rsquo;d love to hear
              from you.
            </p>
            <p>
              Speak Your Art is open to meaningful conversations, creative collaborations and
              partnerships that support artistic expression and the growth of the creative
              community.
            </p>
          </Reveal>

          <dl className="contact__list">
            <div>
              <dt>Email</dt>
              <dd>
                <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
              </dd>
            </div>
            <div>
              <dt>Instagram</dt>
              <dd>
                <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">
                  Follow on Instagram
                </a>
              </dd>
            </div>
            <div>
              <dt>TikTok</dt>
              <dd>
                <a href={TIKTOK_URL} target="_blank" rel="noopener noreferrer">
                  Follow on TikTok
                </a>
              </dd>
            </div>
            <div>
              <dt>Sponsorship and partnerships</dt>
              <dd>
                <a
                  href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent('Sponsorship and partnership enquiry')}`}
                >
                  Send a sponsorship or partnership enquiry
                </a>
              </dd>
            </div>
          </dl>
        </div>

        <form className="form" onSubmit={submit} noValidate aria-label="Contact form">
          <div className="field">
            <label htmlFor="field-name">Name</label>
            <input type="text" autoComplete="name" {...field('name')} />
            {err('name')}
          </div>
          <div className="field">
            <label htmlFor="field-email">Email</label>
            <input type="email" autoComplete="email" inputMode="email" {...field('email')} />
            {err('email')}
          </div>
          <div className="field">
            <label htmlFor="field-subject">Subject</label>
            <input type="text" list="subject-ideas" {...field('subject')} />
            <datalist id="subject-ideas">
              <option value="General enquiry" />
              <option value="Competition question" />
              <option value="Sponsorship enquiry" />
              <option value="Partnership enquiry" />
            </datalist>
            {err('subject')}
          </div>
          <div className="field">
            <label htmlFor="field-message">Message</label>
            <textarea rows="5" {...field('message')} />
            {err('message')}
          </div>

          <button className="btn btn--ink-solid" type="submit" disabled={status === 'sending'}>
            {status === 'sending' ? 'Sending…' : FORM_ENDPOINT ? 'Send message' : 'Compose email'}
          </button>

          <div className="form__status" role="status" aria-live="polite">
            {status === 'opened' && (
              <p className="status status--info">
                Your email app should open with this message ready. It has not been sent yet: press
                Send there to deliver it. If nothing opened, email us directly at{' '}
                <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
              </p>
            )}
            {status === 'sent' && (
              <p className="status status--ok">Message sent. Thank you, we will reply by email.</p>
            )}
            {status === 'failed' && (
              <p className="status status--bad">
                The message could not be sent. Check your connection and try again, or email us at{' '}
                <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
              </p>
            )}
          </div>
        </form>
      </div>
    </section>
  )
}
