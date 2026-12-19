import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { content } from './content.js'

const Ctx = createContext(null)

const save = (k, v) => {
  try {
    localStorage.setItem(k, v)
  } catch {
    /* sem armazenamento */
  }
}

export function PrefsProvider({ children }) {
  const [theme, setTheme] = useState(() => (document.documentElement.dataset.theme === 'light' ? 'light' : 'dark'))
  const [lang, setLang] = useState(() => (document.documentElement.lang.startsWith('en') ? 'en' : 'pt'))
  const t = content[lang]

  useEffect(() => {
    const root = document.documentElement
    root.dataset.theme = theme
    root.style.colorScheme = theme
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'light' ? '#F3F6F1' : '#0B1713')
    save('theme', theme)
  }, [theme])

  useEffect(() => {
    document.documentElement.lang = lang === 'en' ? 'en' : 'pt-BR'
    document.title = t.meta.title
    document.querySelector('meta[name="description"]')?.setAttribute('content', t.meta.description)
    save('lang', lang)
  }, [lang, t])

  const toggleTheme = useCallback(() => {
    setTheme((v) => (v === 'dark' ? 'light' : 'dark'))
  }, [])
  const toggleLang = useCallback(() => setLang((v) => (v === 'pt' ? 'en' : 'pt')), [])

  const value = useMemo(() => ({ theme, lang, t, toggleTheme, toggleLang }), [theme, lang, t, toggleTheme, toggleLang])
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

export const usePrefs = () => useContext(Ctx)
