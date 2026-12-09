import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import Seo from '../components/Seo.jsx'
import PageHero from '../components/PageHero.jsx'
import VisitPanel from '../components/VisitPanel.jsx'
import MapEmbed from '../components/MapEmbed.jsx'
import Reveal from '../components/Reveal.jsx'
import { PAGES } from '../data/seo.js'
import { FORM_OPTIONS } from '../data/services.js'
import { BIZ } from '../data/business.js'

// Submission mode is chosen from build-time env vars (see README):
//   VITE_FORM_ENDPOINT  -> POSTs JSON to a form service (e.g. Formspree) and reports the real result
//   VITE_CONTACT_EMAIL  -> opens the visitor's email app with the message filled in
//   neither             -> prepares the message to copy, and points to the phone. Nothing is ever
//                          reported as "sent" unless a message was actually delivered.
const ENDPOINT = import.meta.env.VITE_FORM_ENDPOINT
const EMAIL = import.meta.env.VITE_CONTACT_EMAIL
const MODE = ENDPOINT ? 'endpoint' : EMAIL ? 'email' : 'copy'

const BUTTON_LABEL = { endpoint: 'Send message', email: 'Open email to send', copy: 'Copy my message' }

function composeText(v) {
  return [
    `Name: ${v.name}`,
    `Email: ${v.email}`,
    v.phone ? `Phone: ${v.phone}` : null,
    `Service: ${v.service}`,
    '',
    v.message,
  ]
    .filter((l) => l !== null)
    .join('\n')
}

export default function Contact() {
  const [params] = useSearchParams()
  const initialService = FORM_OPTIONS.includes(params.get('service')) ? params.get('service') : ''
  const [status, setStatus] = useState('idle') // idle | sending | sent | opened | copied | error
  const [error, setError] = useState('')

  async function onSubmit(e) {
    e.preventDefault()
    const form = e.currentTarget
    const data = Object.fromEntries(new FormData(form))
    if (data.company) return // honeypot
    const values = {
      name: data.name?.trim(),
      email: data.email?.trim(),
      phone: data.phone?.trim(),
      service: data.service,
      message: data.message?.trim(),
    }

    if (MODE === 'endpoint') {
      setStatus('sending')
      setError('')
      try {
        const res = await fetch(ENDPOINT, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(values),
        })
        if (!res.ok) throw new Error(`Request failed (${res.status})`)
        setStatus('sent')
        form.reset()
      } catch {
        setStatus('error')
        setError(`We couldn’t send that. Please call ${BIZ.phone} instead.`)
      }
      return
    }

    if (MODE === 'email') {
      const subject = encodeURIComponent(`Website inquiry: ${values.service}`)
      const body = encodeURIComponent(composeText(values))
      window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`
      setStatus('opened')
      return
    }

    try {
      await navigator.clipboard.writeText(composeText(values))
      setStatus('copied')
    } catch {
      setStatus('error')
      setError(`Your browser blocked copying. Please call ${BIZ.phone}.`)
    }
  }

  return (
    <>
      <Seo {...PAGES['/contact']} />
      <PageHero eyebrow="Contact" title="Come by, call, or send a note.">
        The quickest way to reach OrganiCare is by phone. Questions about a specific garment are best answered with the
        item in front of us.
      </PageHero>

      <section className="section contact">
        <div className="wrap contact__grid">
          <Reveal className="contact__info">
            <VisitPanel />
          </Reveal>

          <Reveal className="contact__form" delay={100}>
            <h2>Send a message</h2>
            {import.meta.env.DEV && MODE === 'copy' && (
              <p className="form-dev">
                Dev note: no form backend is configured. Set VITE_FORM_ENDPOINT or VITE_CONTACT_EMAIL (see README).
              </p>
            )}

            {status === 'sent' ? (
              <div className="form-result" role="status">
                <h3>Message sent.</h3>
                <p>Thank you. We’ll get back to you. For anything urgent, call {BIZ.phone}.</p>
              </div>
            ) : (
              <form onSubmit={onSubmit} noValidate={false}>
                <div className="field">
                  <label htmlFor="name">Name</label>
                  <input id="name" name="name" type="text" autoComplete="name" required />
                </div>
                <div className="field-row">
                  <div className="field">
                    <label htmlFor="email">Email</label>
                    <input id="email" name="email" type="email" autoComplete="email" required />
                  </div>
                  <div className="field">
                    <label htmlFor="phone">Phone <span>(optional)</span></label>
                    <input id="phone" name="phone" type="tel" autoComplete="tel" />
                  </div>
                </div>
                <div className="field">
                  <label htmlFor="service">Service needed</label>
                  <select id="service" name="service" required defaultValue={initialService}>
                    <option value="" disabled>
                      Select a service
                    </option>
                    {FORM_OPTIONS.map((o) => (
                      <option key={o} value={o}>
                        {o}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="field">
                  <label htmlFor="message">Message</label>
                  <textarea id="message" name="message" rows="5" required />
                </div>
                <div className="field field--hp" aria-hidden="true">
                  <label htmlFor="company">Company</label>
                  <input id="company" name="company" type="text" tabIndex={-1} autoComplete="off" />
                </div>

                <button type="submit" className="btn btn--primary" disabled={status === 'sending'}>
                  <span>{status === 'sending' ? 'Sending…' : BUTTON_LABEL[MODE]}</span>
                </button>

                <div className="form-status" role="status" aria-live="polite">
                  {status === 'copied' && (
                    <p>
                      Your message is copied. <strong>Nothing has been sent yet.</strong> Call{' '}
                      <a href={`tel:${BIZ.tel}`}>{BIZ.phone}</a> or stop by the shop.
                    </p>
                  )}
                  {status === 'opened' && (
                    <p>Your email app should have opened with the message filled in. It is sent once you send it from there.</p>
                  )}
                  {status === 'error' && <p className="form-error">{error}</p>}
                  {status === 'idle' && MODE === 'copy' && (
                    <p>
                      Prefer to talk? Call <a href={`tel:${BIZ.tel}`}>{BIZ.phone}</a>.
                    </p>
                  )}
                </div>
              </form>
            )}
          </Reveal>
        </div>
      </section>

      <section className="section contact-map">
        <div className="wrap">
          <MapEmbed />
        </div>
      </section>
    </>
  )
}
