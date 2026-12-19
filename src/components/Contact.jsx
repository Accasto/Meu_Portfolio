import { useState } from 'react'
import { SiGithub } from '@icons-pack/react-simple-icons'
import { usePrefs } from '../prefs.jsx'
import { contact } from '../content.js'
import { Reveal, Section } from './ui.jsx'
import { LinkedinIcon, MailIcon, PinIcon } from './icons.jsx'

const input =
  'w-full rounded-2xl border border-line bg-bg px-4 py-3 text-base placeholder:text-muted/70 focus:border-primary focus:outline-none'

export default function Contact() {
  const { t } = usePrefs()
  const c = t.contact
  const [name, setName] = useState('')
  const [message, setMessage] = useState('')

  const rows = [
    [LinkedinIcon, 'LinkedIn', 'lorenzo-accasto', contact.linkedin, true],
    [SiGithub, 'GitHub', 'Accasto', contact.github, true],
    [PinIcon, c.location, c.place, contact.map, true],
    [MailIcon, c.email, contact.email, `mailto:${contact.email}`, false],
  ]

  const submit = (e) => {
    e.preventDefault()
    const body = `${message}\n\n${c.from}: ${name}`
    window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent(c.subject)}&body=${encodeURIComponent(body)}`
  }

  return (
    <Section id="contact" title={c.title}>
      <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
        <Reveal>
          <ul className="space-y-4">
            {rows.map(([Icon, label, value, href, external]) => (
              <li key={label}>
                <a
                  href={href}
                  {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  className="flex min-h-20 items-center gap-4 rounded-3xl border border-line bg-surface px-5 py-4 transition-colors hover:border-primary hover:bg-elevated"
                >
                  <span className="grid size-11 shrink-0 place-items-center rounded-full bg-elevated text-xl text-link">
                    <Icon size="1em" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-xs text-muted">{label}</span>
                    <span className="block truncate font-medium">{value}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={80}>
          <form onSubmit={submit} className="flex h-full flex-col gap-4 rounded-3xl border border-line bg-surface p-6 sm:p-8">
            <h3 className="text-xl font-semibold tracking-tight">{c.formTitle}</h3>
            <label className="block">
              <span className="sr-only">{c.name}</span>
              <input
                className={input}
                name="name"
                autoComplete="name"
                required
                placeholder={c.name}
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </label>
            <label className="block flex-1">
              <span className="sr-only">{c.message}</span>
              <textarea
                className={`${input} h-full min-h-40 resize-y`}
                name="message"
                required
                placeholder={c.message}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
              />
            </label>
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="submit"
                className="inline-flex min-h-11 items-center rounded-full bg-primary px-6 text-sm font-medium text-on-primary transition hover:brightness-110"
              >
                {c.send}
              </button>
              <p className="text-xs text-muted">{c.note}</p>
            </div>
          </form>
        </Reveal>
      </div>
    </Section>
  )
}
