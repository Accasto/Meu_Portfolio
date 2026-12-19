import {
  SiReact,
  SiVite,
  SiTailwindcss,
  SiExpress,
  SiJsonwebtokens,
  SiJest,
  SiGithubactions,
  SiGithub,
  SiNodedotjs,
  SiPostgresql,
  SiOllama,
  SiDocker,
  SiJavascript,
} from '@icons-pack/react-simple-icons'
import { usePrefs } from '../prefs.jsx'
import { Reveal, Section } from './ui.jsx'
import { ArrowIcon } from './icons.jsx'
import nexpathImg from '../assets/nexpath.png'
import nexhealthImg from '../assets/nexhealth.png'

const stacks = {
  nexhealth: [
    ['React', SiReact, '#61DAFB'],
    ['Vite', SiVite, '#A87CFF'],
    ['Tailwind CSS', SiTailwindcss, '#38BDF8'],
    ['Express', SiExpress, null],
    ['JWT', SiJsonwebtokens, '#F43F7A'],
    ['Jest', SiJest, '#E0475A'],
    ['GitHub Actions', SiGithubactions, '#2088FF'],
    ['Ollama', SiOllama, '#E5E7EB'],
    ['PostgreSQL', SiPostgresql, '#4169E1'],
    ['Docker', SiDocker, '#2496ED'],
    ['JavaScript', SiJavascript, '#F7DF1E'],
  ],
  nexpath: [
    ['Node.js', SiNodedotjs, '#5FB04F'],
    ['Express', SiExpress, null],
    ['PostgreSQL', SiPostgresql, '#4F86C6'],
    ['JWT', SiJsonwebtokens, '#F43F7A'],
    ['React', SiReact, '#61DAFB'],
    ['Groq API', null, '#F55036'],
    ['Docker', SiDocker, '#2496ED'],
    ['JavaScript', SiJavascript, '#F7DF1E'],
  ],
}

const projects = [
  { id: 'nexhealth', title: 'NexHealth', image: nexhealthImg, bg: '#fefefe', link: 'https://github.com/Accasto/NexHealth' },
  { id: 'nexpath', title: 'NexPath', image: nexpathImg, bg: '#000', link: 'https://github.com/Accasto/NexPath' },
]

function Chip({ name, Icon, color }) {
  return (
    <li
      className="inline-flex items-center gap-1.5 rounded-full border border-line bg-elevated/60 px-2.5 py-1 text-xs font-medium"
      style={color ? { backgroundColor: `${color}18`, borderColor: `${color}55` } : undefined}
    >
      {Icon ? (
        <Icon size="1.1em" color={color ?? 'currentColor'} aria-hidden="true" />
      ) : (
        <span className="size-2 rounded-full" style={{ background: color }} aria-hidden="true" />
      )}
      {name}
    </li>
  )
}

export default function Projects() {
  const { t } = usePrefs()
  return (
    <Section id="projects" title={t.projects.title}>
      <div className="mx-auto grid max-w-4xl gap-5 lg:grid-cols-2">
        {projects.map((p, i) => {
          const txt = t.projects.items[p.id]
          return (
            <Reveal key={p.id} delay={i * 80} className="h-full">
              <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-surface transition-colors duration-300 hover:border-primary">
                <div className="aspect-16/8 overflow-hidden border-b border-line bg-elevated" style={p.bg ? { background: p.bg } : undefined}>
                  {p.image ? (
                    <img
                      src={p.image}
                      alt={p.title}
                      width="1672"
                      height="941"
                      loading="lazy"
                      decoding="async"
                      className="size-full object-contain"
                    />
                  ) : (
                    <div className="grid size-full place-items-center bg-[radial-gradient(circle_at_30%_20%,var(--elevated),var(--surface))]">
                      <div className="text-center">
                        <p className="text-2xl font-bold tracking-tight">{p.title}</p>
                        <p className="mt-1 text-xs text-muted">{t.projects.soon}</p>
                      </div>
                    </div>
                  )}
                </div>
                <div className="flex flex-1 flex-col gap-4 p-5 sm:p-6">
                  <div>
                    <p className="text-xs font-medium text-link">{txt.kind}</p>
                    <h3 className="mt-1 text-xl font-semibold tracking-tight">{p.title}</h3>
                  </div>
                  <p className="text-sm leading-relaxed text-muted">{txt.desc}</p>
                  <ul className="flex flex-wrap gap-2" aria-label="Stack">
                    {stacks[p.id].map(([name, Icon, color]) => (
                      <Chip key={name} name={name} Icon={Icon} color={color} />
                    ))}
                  </ul>
                  <a
                    href={p.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-auto inline-flex min-h-11 w-fit items-center gap-2 rounded-full border border-line px-4 text-sm font-medium transition-colors hover:border-primary hover:bg-elevated"
                  >
                    <SiGithub size="1.1em" /> {t.projects.code} <ArrowIcon />
                  </a>
                </div>
              </article>
            </Reveal>
          )
        })}
      </div>
    </Section>
  )
}
