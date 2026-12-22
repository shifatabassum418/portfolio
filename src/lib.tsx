import { useEffect, useState, type ReactNode, type MouseEvent } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { profile, projects } from './data'

// ---------- hash router (GitHub Pages safe: refresh never 404s) ----------

export const parseRoute = () => {
  const [path, qs = ''] = window.location.hash.replace(/^#\/?/, '').split('?')
  const [page = '', id] = path.split('/')
  return { page: page || 'overview', id, query: new URLSearchParams(qs) }
}

export const go = (path: string) => {
  window.location.hash = '/' + path.replace(/^\//, '')
}

export function useRoute() {
  const [route, setRoute] = useState(parseRoute)
  useEffect(() => {
    const on = () => setRoute(parseRoute())
    window.addEventListener('hashchange', on)
    return () => window.removeEventListener('hashchange', on)
  }, [])
  return route
}

// ---------- GitHub data ----------

export interface Repo {
  name: string
  full_name: string
  description: string | null
  html_url: string
  stargazers_count: number
  language: string | null
  pushed_at: string
  created_at: string
  size: number
  fork: boolean
}

type GhState = { status: 'loading' | 'ok' | 'error'; repos: Repo[] }
let ghCache: GhState | null = null

export function useGithub(): GhState {
  const [state, setState] = useState<GhState>(ghCache ?? { status: 'loading', repos: [] })
  useEffect(() => {
    if (ghCache) return
    const key = 'gh-repos-v2'
    try {
      const raw = sessionStorage.getItem(key)
      if (raw) {
        ghCache = { status: 'ok', repos: JSON.parse(raw) }
        setState(ghCache)
        return
      }
    } catch { /* storage unavailable */ }
    let live = true
    fetch(`https://api.github.com/users/${profile.githubUser}/repos?per_page=100&sort=pushed`)
      .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
      .then((repos: Repo[]) => {
        ghCache = { status: 'ok', repos }
        try { sessionStorage.setItem(key, JSON.stringify(repos)) } catch { /* ignore */ }
        if (live) setState(ghCache)
      })
      .catch(() => {
        if (live) setState({ status: 'error', repos: [] })
      })
    return () => { live = false }
  }, [])
  return state
}

export const repoPushed = (repos: Repo[], repo?: string) =>
  repo ? repos.find((r) => r.full_name.toLowerCase() === repo.toLowerCase())?.pushed_at : undefined

export const ago = (iso: string) => {
  const d = (Date.now() - new Date(iso).getTime()) / 86400000
  if (d < 1) return 'today'
  if (d < 30) return `${Math.floor(d)}d ago`
  if (d < 365) return `${Math.floor(d / 30)}mo ago`
  return `${Math.floor(d / 365)}y ago`
}

// ---------- shared UI ----------

export function Reveal({ children, delay = 0, className = '' }: { children: ReactNode; delay?: number; className?: string }) {
  const reduce = useReducedMotion()
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.45, delay, ease: 'easeOut' }}
    >
      {children}
    </motion.div>
  )
}

export const lightMove = (e: MouseEvent<HTMLElement>) => {
  const r = e.currentTarget.getBoundingClientRect()
  e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`)
  e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`)
}

export function Panel({ children, className = '', as: _as, ...rest }: { children: ReactNode; className?: string; as?: string } & React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div {...rest} onMouseMove={lightMove} className={`glass lit ${className}`}>
      {children}
    </div>
  )
}

export function Chip({ children, active, onClick, tone = 'violet' }: { children: ReactNode; active?: boolean; onClick?: () => void; tone?: 'violet' | 'cyan' | 'ok' }) {
  const on = active
    ? 'border-violet bg-violet/25 text-soft'
    : 'border-lav/15 bg-white/[0.03] text-muted hover:text-soft hover:border-lav/40'
  const tint = tone === 'cyan' ? 'text-cyan border-cyan/30 bg-cyan/10' : tone === 'ok' ? 'text-ok border-ok/30 bg-ok/10' : ''
  const cls = `inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs transition ${tint || on}`
  return onClick ? (
    <button type="button" onClick={onClick} aria-pressed={active} className={`${cls} min-h-8 cursor-pointer`}>
      {children}
    </button>
  ) : (
    <span className={cls}>{children}</span>
  )
}

export function LinkButton({ href, children, variant = 'ghost' }: { href: string; children: ReactNode; variant?: 'primary' | 'ghost' }) {
  const cls =
    variant === 'primary'
      ? 'bg-violet text-white hover:bg-electric shadow-[0_8px_24px_-8px_#792bff]'
      : 'border border-lav/25 text-soft hover:border-lav/60 hover:bg-white/5'
  return (
    <a href={href} target="_blank" rel="noreferrer" className={`inline-flex min-h-10 items-center gap-1.5 rounded-xl px-4 text-sm font-medium transition ${cls}`}>
      {children}
      <ArrowUpRight size={15} />
    </a>
  )
}

export function Btn({ children, onClick, variant = 'primary', disabled }: { children: ReactNode; onClick?: () => void; variant?: 'primary' | 'ghost'; disabled?: boolean }) {
  const cls =
    variant === 'primary'
      ? 'bg-violet text-white hover:bg-electric shadow-[0_8px_24px_-8px_#792bff]'
      : 'border border-lav/25 text-soft hover:border-lav/60 hover:bg-white/5'
  return (
    <button type="button" disabled={disabled} onClick={onClick} className={`inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-xl px-4 text-sm font-medium transition disabled:cursor-not-allowed disabled:opacity-50 ${cls}`}>
      {children}
    </button>
  )
}

export function PageHead({ eyebrow, title, sub }: { eyebrow: string; title: string; sub: string }) {
  return (
    <header className="mb-8">
      <div className="label mb-2">{eyebrow}</div>
      <h1 className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">{title}</h1>
      <p className="mt-2 max-w-2xl text-muted">{sub}</p>
    </header>
  )
}

export function StatTile({ value, label, icon }: { value: number | string; label: string; icon: ReactNode }) {
  return (
    <Panel className="p-4">
      <div className="mb-2 text-lav">{icon}</div>
      <div className="font-display text-3xl font-semibold">{value}</div>
      <div className="text-xs text-muted">{label}</div>
    </Panel>
  )
}

// Verified-only stats, always derived from data.
export const stats = () => ({
  projects: projects.length,
  agents: projects.filter((p) => p.categories.includes('AI Agents')).length,
  fullstack: projects.filter((p) => p.categories.includes('Full Stack')).length,
  featured: projects.filter((p) => p.featured).length,
  openSource: projects.filter((p) => p.repo).length,
  live: projects.filter((p) => p.live).length,
})

// Pipeline thumbnail: the real flow of each project, used instead of fake screenshots.
export function FlowPreview({ flow, compact }: { flow: string[]; compact?: boolean }) {
  return (
    <div className={`flex flex-wrap items-center gap-x-1.5 gap-y-2 ${compact ? '' : 'justify-center'}`}>
      {flow.map((s, i) => (
        <span key={s + i} className="flex items-center gap-1.5">
          <span className={`rounded-md border border-lav/20 bg-white/[0.04] px-2 py-1 font-mono ${compact ? 'text-[10px]' : 'text-[11px]'} text-lav`}>{s}</span>
          {i < flow.length - 1 && <span className="text-cyan/70">→</span>}
        </span>
      ))}
    </div>
  )
}

// ---------- GitHub public events (for the activity heatmap) ----------

export interface GhEvent { type: string; created_at: string }
let evCache: GhEvent[] | null = null

export function useGhEvents() {
  const [events, setEvents] = useState<GhEvent[] | null>(evCache)
  const [failed, setFailed] = useState(false)
  useEffect(() => {
    if (evCache) return
    let live = true
    Promise.all(
      [1, 2, 3].map((n) =>
        fetch(`https://api.github.com/users/${profile.githubUser}/events/public?per_page=100&page=${n}`).then((r) => (r.ok ? r.json() : Promise.reject(r.status))),
      ),
    )
      .then((pages: GhEvent[][]) => {
        evCache = pages.flat().map((e) => ({ type: e.type, created_at: e.created_at }))
        if (live) setEvents(evCache)
      })
      .catch(() => { if (live) setFailed(true) })
    return () => { live = false }
  }, [])
  return { events, failed }
}
