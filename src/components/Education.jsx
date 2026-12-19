import { usePrefs } from '../prefs.jsx'
import { Reveal, Section } from './ui.jsx'

const raw = import.meta.glob('../assets/logos/*.svg', { eager: true, import: 'default', query: '?raw' })
const logos = Object.fromEntries(Object.entries(raw).map(([p, v]) => [p.split('/').pop().replace('.svg', ''), v]))

const logoOf = { FIAP: ['fiap', 'h-7'], DIO: ['dio', 'h-9'], 'Microsoft Learn': ['mslearn', 'h-8'], SuperGeeks: ['supergeeks', 'h-10'], Harvard: ['harvard', 'h-16'], 'São Judas': ['saojudas', 'h-12'] }

const glows = {
  FIAP: ['#ff2d3d'],
  DIO: ['#2f6bff', '#00a3ff'],
  'São Judas': ['#2f7bff'],
  'Microsoft Learn': ['#3ddc5a'],
  Harvard: ['#ff1020'],
  SuperGeeks: ['#ff1a1a', '#ffffff'],
  'E.E PEI MMDC': ['#36765a'],
}

function Glow({ colors }) {
  const bg = colors.length > 1 ? `linear-gradient(90deg, ${colors.join(', ')})` : colors[0]
  return (
    <>
      <span aria-hidden="true" className="pointer-events-none absolute inset-x-6 top-0 h-px" style={{ background: bg }} />
      <span aria-hidden="true" className="pointer-events-none absolute inset-x-10 -top-4 h-8 opacity-60 blur-xl" style={{ background: bg }} />
    </>
  )
}

const card = 'relative overflow-hidden rounded-3xl border border-line bg-surface p-6 sm:p-7'

function Block({ b }) {
  const logo = logoOf[b.name]
  return (
    <section className={card}>
      <Glow colors={glows[b.name] ?? ['#36765a']} />
      <div className="flex min-h-10 items-center">
        {logo ? (
          <>
            <h3 className="sr-only">{b.name}</h3>
            <span
              aria-hidden="true"
              className={`block ${logo[1]} [&_svg]:h-full [&_svg]:w-auto`}
              dangerouslySetInnerHTML={{ __html: logos[logo[0]] }}
            />
          </>
        ) : (
          <h3 className="text-xl font-semibold tracking-tight">{b.name}</h3>
        )}
      </div>
      <p className="mt-3 text-xs font-medium text-link">{b.label}</p>
      <ul className={`mt-3 gap-x-8 gap-y-2 text-muted ${b.items.length > 4 ? '' : ''}`}>
        {b.items.map((item) => (
          <li key={item} className="flex gap-3 break-inside-avoid py-1">
            <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-primary" aria-hidden="true" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </section>
  )
}

export default function Education() {
  const { t } = usePrefs()
  const e = t.education
  const by = Object.fromEntries(e.blocks.map((b) => [b.name, b]))
  const order = ['FIAP', 'E.E PEI MMDC', 'DIO', 'São Judas', 'Microsoft Learn', 'Harvard', 'SuperGeeks']

  return (
    <Section id="education" title={e.title}>
      <div className="columns-1 gap-6 md:columns-2 xl:columns-3">
        {order.map((name) => (
          <Reveal key={name} className="mb-6 break-inside-avoid">
            <Block b={by[name]} />
          </Reveal>
        ))}

        <Reveal className="mb-6 break-inside-avoid">
          <section className={card}>
            <Glow colors={['#36765a']} />
            <div className="flex min-h-10 items-center">
              <h3 className="text-xl font-semibold tracking-tight">{e.languages}</h3>
            </div>
            <ul className="mt-4 space-y-3">
              {e.langs.map(([name, level]) => (
                <li key={name} className="flex items-center justify-between gap-3">
                  <span className="text-muted">{name}</span>
                  <span className="rounded-full bg-primary px-3 py-0.5 text-sm font-semibold text-on-primary">{level}</span>
                </li>
              ))}
            </ul>
          </section>
        </Reveal>

        <Reveal className="mb-6 break-inside-avoid">
          <section className={`${card} border-primary bg-elevated/60`}>
            <Glow colors={['#36765a']} />
            <div className="flex min-h-10 items-center gap-3">
              <span
                aria-hidden="true"
                className="grid size-10 shrink-0 place-items-center rounded-full bg-primary font-bold text-on-primary"
              >
                2º
              </span>
              <h3 className="text-xl font-semibold tracking-tight">{e.achievement}</h3>
            </div>
            <p className="mt-4 font-semibold">{e.achievementTitle}</p>
            <p className="mt-1 text-muted">{e.achievementText}</p>
          </section>
        </Reveal>
      </div>
    </Section>
  )
}
