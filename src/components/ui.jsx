import { useEffect, useRef, useState } from 'react'
import { usePrefs } from '../prefs.jsx'

export const wrap = 'mx-auto w-full max-w-[1500px] px-5 sm:px-8 lg:px-12'
export const wrapWide = 'mx-auto w-full max-w-[1700px] px-5 sm:px-8 lg:px-14'

let observer
const callbacks = new WeakMap()

function watch(el, cb) {
  if (typeof window.IntersectionObserver !== 'function') {
    cb()
    return () => {}
  }

  observer ??= new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue
        const callback = callbacks.get(entry.target)
        callbacks.delete(entry.target)
        observer.unobserve(entry.target)
        callback?.()
      }
    },
    { threshold: 0.1, rootMargin: '0px 0px -8% 0px' }
  )
  callbacks.set(el, cb)
  observer.observe(el)

  return () => {
    callbacks.delete(el)
    observer?.unobserve(el)
  }
}

export function Reveal({ children, className = '', delay = 0 }) {
  const ref = useRef(null)
  const [shown, setShown] = useState(false)
  useEffect(() => {
    const el = ref.current
    return watch(el, () => setShown(true))
  }, [])
  return (
    <div
      ref={ref}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
      className={`transition duration-700 ease-out motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none ${
        shown ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
      } ${className}`}
    >
      {children}
    </div>
  )
}

export function Section({ id, title, children }) {
  return (
    <section id={id} className="scroll-mt-16 py-14 md:py-20">
      <div className={wrap}>
        <Reveal>
          <header className="mb-10 text-center md:mb-14">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">{title}</h2>
            <span className="mx-auto mt-4 block h-1 w-14 rounded-full bg-primary" aria-hidden="true" />
          </header>
        </Reveal>
        {children}
      </div>
    </section>
  )
}

const photos = import.meta.glob('../assets/foto.{jpg,jpeg,png,webp}', {
  eager: true,
  import: 'default',
  query: '?url',
})
const photo = Object.values(photos)[0]

export function Avatar({ className = '', priority = false }) {
  const { t } = usePrefs()
  if (!photo) {
    return (
      <span
        role="img"
        aria-label={t.ui.photo}
        className={`${className} grid shrink-0 place-items-center bg-elevated text-5xl font-semibold text-accent`}
      >
        LA
      </span>
    )
  }
  return (
    <img
      src={photo}
      alt={t.ui.photo}
      width="600"
      height="600"
      decoding="async"
      fetchPriority={priority ? 'high' : 'auto'}
      className={`${className} shrink-0 object-cover`}
    />
  )
}
