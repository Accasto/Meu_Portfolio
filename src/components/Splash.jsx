import { useEffect } from 'react'
import { usePrefs } from '../prefs.jsx'

export default function Splash({ onDone }) {
  const { t } = usePrefs()

  useEffect(() => {
    document.documentElement.classList.add('splash-lock')
    return () => document.documentElement.classList.remove('splash-lock')
  }, [])

  return (
    <div
      className="splash fixed inset-0 z-[90] grid place-items-center bg-bg px-6 shadow-[0_20px_60px_-10px_rgba(0,0,0,0.45)]"
      onAnimationEnd={(e) => e.target === e.currentTarget && onDone()}
      role="status"
    >
      <div className="text-center">
        <p className="splash-text text-3xl font-light tracking-tight sm:text-5xl">{t.splash}</p>
        <div className="splash-line mx-auto mt-5 h-px w-24 bg-accent sm:w-40" aria-hidden="true" />
      </div>
    </div>
  )
}
