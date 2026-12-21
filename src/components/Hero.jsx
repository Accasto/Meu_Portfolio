import { SiGithub, SiWhatsapp } from '@icons-pack/react-simple-icons'
import { usePrefs } from '../prefs.jsx'
import { contact } from '../content.js'
import { Avatar, Reveal, wrapWide } from './ui.jsx'
import { LinkedinIcon } from './icons.jsx'

export default function Hero() {
  const { t } = usePrefs()
  const h = t.hero
  const whatsapp = `https://wa.me/${contact.phone}?text=${encodeURIComponent(h.whatsappText)}`

  const btn =
    'inline-flex min-h-11 items-center gap-2 rounded-full border px-5 text-sm font-medium transition-colors'
  const ghost = `${btn} border-line bg-surface hover:border-primary hover:bg-elevated`

  return (
    <section id="top" className="flex min-h-svh items-center pt-24 pb-12">
      <div className={`${wrapWide} grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-16`}>
        <Reveal className="order-2 max-w-3xl lg:order-1">
          <p className="text-sm font-medium text-link">{h.role}</p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">Lorenzo Accasto</h1>
          <p className="mt-5 text-base leading-relaxed text-muted sm:text-lg">{h.desc}</p>

          <div className="mt-7 flex flex-wrap gap-3">
            <a href={contact.linkedin} target="_blank" rel="noopener noreferrer" className={ghost}>
              <LinkedinIcon className="text-lg" /> LinkedIn
            </a>
            <a href={contact.github} target="_blank" rel="noopener noreferrer" className={ghost}>
              <SiGithub size="1.1em" /> GitHub
            </a>
            <a
              href={whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className={`${btn} border-primary bg-primary text-on-primary hover:brightness-110`}
            >
              <SiWhatsapp size="1.1em" /> WhatsApp
            </a>
          </div>
        </Reveal>

        <Reveal delay={120} className="order-1 mx-auto lg:order-2 lg:mx-0 lg:mr-6 xl:mr-16">
          <div className="relative size-48 sm:size-60 lg:size-80 xl:size-[26rem]">
            <div
              aria-hidden="true"
              className="absolute -inset-12 rounded-full bg-[radial-gradient(closest-side,var(--glow),transparent)] lg:-inset-16"
            />
            <div
              aria-hidden="true"
              className="absolute -inset-1.5 rounded-full bg-linear-to-br from-accent/80 via-primary/40 to-transparent shadow-[0_0_50px_6px_var(--glow)]"
            />
            <Avatar priority className="relative size-full rounded-full" />
          </div>
        </Reveal>
      </div>
    </section>
  )
}
