import { useState } from 'react'
import { profile } from '../data.js'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [status, setStatus] = useState('idle') // idle | sending | sent | error

  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  async function submit(e) {
    e.preventDefault()

    // No form service set up yet: open the visitor's email app instead
    if (!profile.formspreeUrl) {
      const body = encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`)
      window.location.href = `mailto:${profile.email}?subject=Portfolio message&body=${body}`
      return
    }

    setStatus('sending')
    try {
      const res = await fetch(profile.formspreeUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(form),
      })
      if (!res.ok) throw new Error()
      setStatus('sent')
      setForm({ name: '', email: '', message: '' })
    } catch {
      setStatus('error')
    }
  }

  const links = [
    { icon: '@', label: 'Email', value: profile.email, href: `mailto:${profile.email}` },
    { icon: '</>', label: 'GitHub', value: profile.github.replace('https://', ''), href: profile.github },
    { icon: 'in', label: 'LinkedIn', value: profile.linkedin.replace('https://', ''), href: profile.linkedin },
  ]

  return (
    <section id="contact" className="section contact">
      <div className="contact-info">
        <p className="eyebrow">Contact</p>
        <h2>Let's Work Together</h2>
        <p className="lead">Have a project idea or opportunity? I'd love to hear from you.</p>
        <ul className="contact-list">
          {links.map((l) => (
            <li key={l.label}>
              <span className="icon" aria-hidden="true">{l.icon}</span>
              <div>
                <p className="eyebrow small grey">{l.label}</p>
                <a href={l.href} target="_blank" rel="noreferrer">{l.value}</a>
              </div>
            </li>
          ))}
        </ul>
      </div>

      <form className="card form" onSubmit={submit}>
        <h3>Send a message</h3>
        <label>Name
          <input name="name" value={form.name} onChange={update} placeholder="Your name" required />
        </label>
        <label>Email
          <input name="email" type="email" value={form.email} onChange={update} placeholder="you@example.com" required />
        </label>
        <label>Message
          <textarea name="message" rows="5" value={form.message} onChange={update} placeholder="Tell me about your project…" required />
        </label>
        <button className="btn btn-primary" disabled={status === 'sending'}>
          {status === 'sending' ? 'Sending…' : 'Send Message →'}
        </button>
        {status === 'sent' && <p className="form-msg ok" role="status">Thanks! Your message was sent.</p>}
        {status === 'error' && (
          <p className="form-msg err" role="alert">
            Message didn't send. Please try again or email me at {profile.email}.
          </p>
        )}
      </form>
    </section>
  )
}
