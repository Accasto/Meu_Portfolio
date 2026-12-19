import { useEffect, useState } from 'react'
import { usePrefs } from '../prefs.jsx'
import { MenuIcon, MoonIcon, SunIcon } from './icons.jsx'

const ids = ['skills', 'projects', 'education', 'contact']

export default function Header() {
  const { t, lang, theme, toggleLang, toggleTheme } = usePrefs()
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('')

  useEffect(() => {
    const seen = new Map()
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) seen.set(e.target.id, e.isIntersecting)
        setActive(ids.find((id) => seen.get(id)) ?? '')
      },
      { rootMargin: '-35% 0px -55% 0px' }
    )
    let tries = 0
    const attach = () => {
      const els = ids.map((id) => document.getElementById(id)).filter(Boolean)
      els.forEach((el) => io.observe(el))
      if (els.length < ids.length && tries++ < 20) setTimeout(attach, 400)
    }
    attach()
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    if (!open) return
    const esc = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', esc)
    return () => window.removeEventListener('keydown', esc)
  }, [open])

  const round =
    'grid size-10 shrink-0 place-items-center rounded-full text-lg transition-colors hover:bg-elevated'

  return (
    <header className="fixed inset-x-0 top-3 z-50 flex justify-center px-3 sm:top-4">
      <div className="relative w-full max-w-6xl">
        <nav
          aria-label="Principal"
          className="flex items-center gap-1 rounded-full border border-line bg-surface/95 p-1.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_12px_30px_-12px_rgba(0,0,0,0.5)]"
        >
          <a
            href="#top"
            aria-label={t.ui.home}
            className="grid size-10 shrink-0 place-items-center rounded-full bg-primary text-sm font-bold text-on-primary"
          >
            LA
          </a>

          <ul className="mx-auto hidden items-center gap-1 md:flex">
            {ids.map((id) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  aria-current={active === id ? 'true' : undefined}
                  className={`block rounded-full px-4 py-2 text-sm font-medium transition-colors hover:bg-elevated ${
                    active === id ? 'bg-elevated text-fg' : 'text-muted'
                  }`}
                >
                  {t.nav[id]}
                </a>
              </li>
            ))}
          </ul>

          <div className="ml-auto flex items-center gap-1 md:ml-0">
            <button
              type="button"
              onClick={toggleLang}
              className="flex h-10 shrink-0 items-center rounded-full px-1 text-xs font-semibold transition-colors hover:bg-elevated"
            >
              <span className="sr-only">{t.ui.lang}</span>
              <span
                aria-hidden="true"
                className={`grid h-7 w-8 place-items-center rounded-full ${lang === 'pt' ? 'bg-primary text-on-primary' : 'text-muted'}`}
              >
                PT
              </span>
              <span
                aria-hidden="true"
                className={`grid h-7 w-8 place-items-center rounded-full ${lang === 'en' ? 'bg-primary text-on-primary' : 'text-muted'}`}
              >
                EN
              </span>
            </button>
            <button type="button" onClick={toggleTheme} aria-label={t.ui.theme} className={round}>
              {theme === 'dark' ? <SunIcon /> : <MoonIcon />}
            </button>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? t.ui.closeMenu : t.ui.menu}
              className={`${round} md:hidden`}
            >
              <MenuIcon open={open} />
            </button>
          </div>
        </nav>

        <div
          id="mobile-menu"
          inert={!open}
          className={`absolute inset-x-0 top-full mt-2 origin-top rounded-3xl border border-line bg-surface p-2 shadow-xl transition duration-200 md:hidden ${
            open ? 'translate-y-0 opacity-100' : 'pointer-events-none -translate-y-2 opacity-0'
          }`}
        >
          <ul>
            {ids.map((id) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  onClick={() => setOpen(false)}
                  className={`block rounded-2xl px-4 py-3 text-base font-medium hover:bg-elevated ${active === id ? 'bg-elevated' : ''}`}
                >
                  {t.nav[id]}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </header>
  )
}
