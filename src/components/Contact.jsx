import { useState } from 'react'
import Reveal from './Reveal.jsx'

const TYPES = ['Cinematic Edit', 'Event Highlights', 'Talking Head Video Edit', 'Music Video', 'Other']

export default function Contact({ cfg }) {
  const [f, setF] = useState({ name: '', email: '', type: TYPES[0], msg: '' })
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value })
  const links = [
    ['Email', 'mailto:' + cfg.email],
    ['WhatsApp', 'https://wa.me/' + (cfg.wa || '').replace(/\D/g, '')],
    ['Instagram', cfg.ig],
    ['LinkedIn', cfg.li],
  ].filter(([, h]) => /^(https:|mailto:)/.test(h || ''))
  // No server needed: this opens the visitor's email app with the message filled in.
  // Later you can send it to Supabase or an email service instead.
  const submit = (e) => {
    e.preventDefault()
    window.location.href = 'mailto:' + cfg.email + '?subject=' + encodeURIComponent('Project enquiry: ' + f.type) + '&body=' + encodeURIComponent(f.msg + '\n\n— ' + f.name + ' (' + f.email + ')')
  }
  return (
    <section id="contact">
      <div className="cwrap">
        <Reveal>
          <h2>Let’s make<br />something<br />unforgettable.</h2>
          <div className="links">
            {links.map(([n, h]) => (
              <a key={n} className={'btn' + (n === 'Email' ? ' fill' : '')} href={h} {...(h[0] === 'h' ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>{n}</a>
            ))}
          </div>
        </Reveal>
        <Reveal as="form" onSubmit={submit}>
          <input placeholder="Your name" required value={f.name} onChange={set('name')} />
          <input type="email" placeholder="Your email" required value={f.email} onChange={set('email')} />
          <select value={f.type} onChange={set('type')}>{TYPES.map((t) => <option key={t}>{t}</option>)}</select>
          <textarea placeholder="Tell me about your project" required value={f.msg} onChange={set('msg')} />
          <button className="btn fill" type="submit">Send message</button>
        </Reveal>
      </div>
    </section>
  )
}
