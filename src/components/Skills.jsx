import { useEffect, useRef, useState } from 'react'
import { keyboards } from '../skills.js'
import { usePrefs } from '../prefs.jsx'
import { Reveal, Section } from './ui.jsx'

const fgFor = (hex) => {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
  return 0.2126 * r + 0.7152 * g + 0.0722 * b > 0.55 ? '#10170f' : '#ffffff'
}

function Key({ k, z, onActivate, pressed }) {
  const style = { '--c': k.c, '--fg': k.fg ?? fgFor(k.c), '--z': z }
  if (k.top) style['--top'] = k.top
  return (
    <div
      role="button"
      tabIndex={0}
      aria-label={k.name}
      data-pressed={pressed}
      className="key"
      style={style}
      onPointerEnter={() => onActivate(k, false)}
      onFocus={() => onActivate(k, false)}
      onClick={() => onActivate(k, true)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault()
          onActivate(k, true)
        }
      }}
    >
      <span className="key-top" aria-hidden="true">
        {k.Icon ? <k.Icon /> : <span>{k.label}</span>}
      </span>
    </div>
  )
}

function Keyboard({ board }) {
  const { t } = usePrefs()
  const [title, hint] = t.skills.boards[board.id]
  const [current, setCurrent] = useState(null)
  const [pressed, setPressed] = useState(null)
  const timer = useRef(0)
  const rows = Math.ceil(board.keys.length / board.cols)
  const order = board.keys
    .map((_, i) => [i, Math.floor(i / board.cols) * 0.848 - (i % board.cols) * 0.53])
    .sort((a, b) => a[1] - b[1])
    .reduce((acc, [i], rank) => ((acc[i] = rank + 1), acc), [])

  const activate = (k, press) => {
    setCurrent(k)
    if (press) {
      setPressed(k.name)
      clearTimeout(timer.current)
      timer.current = window.setTimeout(() => setPressed(null), 180)
    }
  }
  useEffect(() => () => clearTimeout(timer.current), [])

  return (
    <article className="flex h-full flex-col [content-visibility:auto] rounded-3xl border border-line bg-surface p-4 sm:p-5">
      <h3 className="text-xl font-semibold tracking-tight sm:text-2xl">{title}</h3>
      <p className="mt-1 text-muted">{hint}</p>
      <div className="kb-wrap my-auto pt-4">
        <div
          className="kb-scene"
          style={{ '--cols': board.cols, '--rows': rows }}
          onPointerLeave={() => setCurrent(null)}
        >
          <div className="kb">
            <div className="kb-plate" aria-hidden="true" />
            {board.keys.map((k, i) => (
              <Key key={k.name} k={k} z={order[i]} onActivate={activate} pressed={pressed === k.name} />
            ))}
          </div>
        </div>
      </div>
      <p className="min-h-6 text-center text-sm" aria-live="polite">
        {current && <strong className="font-semibold text-link">{current.name}</strong>}
      </p>
    </article>
  )
}

export default function Skills() {
  const { t } = usePrefs()
  return (
    <Section id="skills" title={t.skills.title}>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {keyboards.map((b) => (
          <Reveal key={b.id} className="h-full">
            <Keyboard board={b} />
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
