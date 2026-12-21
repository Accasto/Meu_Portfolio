import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react'
import { usePrefs } from './prefs.jsx'
import Cursor from './components/Cursor.jsx'
import Splash from './components/Splash.jsx'
import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import { Reveal, wrapWide } from './components/ui.jsx'

const loaders = {
  skills: () => import('./components/Skills.jsx'),
  projects: () => import('./components/Projects.jsx'),
  education: () => import('./components/Education.jsx'),
  contact: () => import('./components/Contact.jsx'),
}
const parts = Object.fromEntries(Object.entries(loaders).map(([k, l]) => [k, lazy(l)]))
const heights = {
  skills: 'min-h-[110rem] md:min-h-[84rem]',
  projects: 'min-h-[100rem] md:min-h-[78rem]',
  education: 'min-h-[100rem] md:min-h-[64rem]',
  contact: 'min-h-[56rem] md:min-h-[34rem]',
}

function LazySection({ id, force }) {
  const ref = useRef(null)
  const [near, setNear] = useState(false)
  const Part = parts[id]

  useEffect(() => {
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setNear(true)
          io.disconnect()
        }
      },
      { rootMargin: '500px 0px' }
    )
    io.observe(ref.current)
    return () => io.disconnect()
  }, [])

  if (near || force) {
    return (
      <Suspense fallback={<div id={id} className={heights[id]} />}>
        <Part />
      </Suspense>
    )
  }
  return <div ref={ref} id={id} className={heights[id]} />
}

export default function App() {
  const { t } = usePrefs()
  const [splash, setSplash] = useState(true)
  const [forceBelow, setForceBelow] = useState(false)
  const done = useCallback(() => setSplash(false), [])

  useEffect(() => {
    const idle = window.requestIdleCallback ?? ((f) => setTimeout(f, 1500))
    const id = idle(() => Object.values(loaders).forEach((l) => l()))
    return () => (window.cancelIdleCallback ?? clearTimeout)(id)
  }, [])

  useEffect(() => {
    const onClick = (e) => {
      const link = e.target.closest?.('a[href^="#"]')
      if (!link) return
      const id = link.getAttribute('href').slice(1)
      e.preventDefault()
      const go = () => {
        const el = id === 'top' ? document.body : document.getElementById(id)
        if (!el) return
        window.scrollTo({ top: id === 'top' ? 0 : el.getBoundingClientRect().top + window.scrollY - 72, behavior: 'smooth' })
        history.replaceState(null, '', id === 'top' ? location.pathname : `#${id}`)
      }
      if (id === 'top') return go()
      Promise.all(Object.values(loaders).map((l) => l())).then(() => {
        setForceBelow(true)
        requestAnimationFrame(() => requestAnimationFrame(go))
      })
    }
    document.addEventListener('click', onClick)
    return () => document.removeEventListener('click', onClick)
  }, [])

  return (
    <>
      <Cursor />
      {splash && <Splash onDone={done} />}
      <Header />
      <main>
        <Hero />
        {Object.keys(loaders).map((id) => (
          <LazySection key={id} id={id} force={forceBelow} />
        ))}
      </main>
      <Reveal>
        <footer className="border-t border-line py-6 text-sm text-muted">
          <div className={`${wrapWide} flex items-center justify-between gap-4`}>
            <span>© {new Date().getFullYear()} Lorenzo Accasto</span>
            <a href="#top" className="py-2 underline underline-offset-4 hover:text-fg">
              {t.ui.top} ↑
            </a>
          </div>
        </footer>
      </Reveal>
    </>
  )
}
