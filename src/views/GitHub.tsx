import { useMemo } from 'react'
import { ExternalLink, GitFork, Star } from 'lucide-react'
import { profile, projects } from '../data'
import { LinkButton, PageHead, Panel, StatTile, ago, useGhEvents, useGithub, type GhEvent, type Repo } from '../lib'

const COLORS = ['#792bff', '#c4a5ff', '#43d9ff', '#35e6a1', '#f5c46b', '#aaa0be']
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
const mk = (d: Date) => d.getFullYear() * 12 + d.getMonth()
const mLabel = (k: number) => `${MONTHS[k % 12]} ${String(Math.floor(k / 12)).slice(2)}`

function Donut({ data }: { data: [string, number][] }) {
  const total = data.reduce((n, d) => n + d[1], 0)
  const R = 54
  const C = 2 * Math.PI * R
  let acc = 0
  return (
    <div className="flex flex-wrap items-center gap-6">
      <svg viewBox="0 0 140 140" className="h-40 w-40 -rotate-90" role="img" aria-label="Repositories by language">
        {data.map(([l, n], i) => {
          const len = (n / total) * C
          const el = <circle key={l} cx="70" cy="70" r={R} fill="none" stroke={COLORS[i % COLORS.length]} strokeWidth="18" strokeDasharray={`${len - 1.5} ${C - len + 1.5}`} strokeDashoffset={-acc} />
          acc += len
          return el
        })}
      </svg>
      <ul className="space-y-1.5 text-sm">
        {data.map(([l, n], i) => (
          <li key={l} className="flex items-center gap-2"><span className="h-2.5 w-2.5 rounded-sm" style={{ background: COLORS[i % COLORS.length] }} />{l}<span className="text-muted">{n}</span></li>
        ))}
      </ul>
    </div>
  )
}

function Bars({ data, label }: { data: [string, number][]; label: string }) {
  const max = Math.max(1, ...data.map((d) => d[1]))
  return (
    <svg viewBox={`0 0 ${data.length * 36} 150`} className="h-44 w-full" role="img" aria-label={label}>
      {data.map(([l, n], i) => {
        const h = (n / max) * 100
        return (
          <g key={l + i}>
            <rect x={i * 36 + 6} y={120 - h} width="24" height={Math.max(h, n ? 3 : 1)} rx="4" fill={n ? '#9d4edd' : '#c4a5ff22'}>
              <title>{`${l}: ${n}`}</title>
            </rect>
            {n > 0 && <text x={i * 36 + 18} y={114 - h} textAnchor="middle" fontSize="10" fill="#f5f0ff">{n}</text>}
            <text x={i * 36 + 18} y="140" textAnchor="middle" fontSize="8.5" fill="#aaa0be">{l}</text>
          </g>
        )
      })}
    </svg>
  )
}

function Growth({ data }: { data: [string, number][] }) {
  const W = 600, H = 150
  const max = Math.max(1, ...data.map((d) => d[1]))
  const pts = data.map(([, n], i) => [(i / Math.max(1, data.length - 1)) * (W - 60) + 30, 120 - (n / max) * 100] as const)
  const line = pts.map(([x, y], i) => `${i ? 'L' : 'M'}${x},${y}`).join(' ')
  const step = Math.ceil(data.length / 6)
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="h-44 w-full" role="img" aria-label="Cumulative repositories over time">
      <defs><linearGradient id="gArea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#792bff" stopOpacity=".5" /><stop offset="1" stopColor="#792bff" stopOpacity="0" /></linearGradient></defs>
      <path d={`${line} L${pts[pts.length - 1][0]},120 L${pts[0][0]},120 Z`} fill="url(#gArea)" />
      <path d={line} fill="none" stroke="#c4a5ff" strokeWidth="2" />
      {pts.map(([x, y], i) => <circle key={i} cx={x} cy={y} r="3" fill="#43d9ff"><title>{`${data[i][0]}: ${data[i][1]} repos`}</title></circle>)}
      {data.map(([l], i) => (i % step === 0 ? <text key={l} x={pts[i][0]} y="142" textAnchor="middle" fontSize="10" fill="#aaa0be">{l}</text> : null))}
      <text x="30" y="14" fontSize="10" fill="#aaa0be">{max} repos</text>
    </svg>
  )
}

function Heatmap({ events }: { events: GhEvent[] }) {
  const { cells, total } = useMemo(() => {
    const counts = new Map<string, number>()
    events.forEach((e) => { const k = e.created_at.slice(0, 10); counts.set(k, (counts.get(k) ?? 0) + 1) })
    const today = new Date()
    today.setHours(0, 0, 0, 0)
    const start = new Date(today)
    start.setDate(start.getDate() - ((today.getDay() + 6) % 7) - 12 * 7)
    const out: { d: Date; n: number }[] = []
    for (let i = 0; i < 13 * 7; i++) {
      const d = new Date(start); d.setDate(start.getDate() + i)
      out.push({ d, n: d > today ? -1 : counts.get(d.toISOString().slice(0, 10)) ?? 0 })
    }
    return { cells: out, total: events.length }
  }, [events])
  const max = Math.max(1, ...cells.map((c) => c.n))
  const shade = (n: number) => (n < 0 ? 'transparent' : n === 0 ? '#c4a5ff14' : `rgba(157,78,221,${0.3 + (n / max) * 0.7})`)
  return (
    <div>
      <svg viewBox="0 0 247 112" className="w-full max-w-xl" role="img" aria-label="Public GitHub activity by day">
        {cells.map((c, i) => (
          <rect key={i} x={Math.floor(i / 7) * 19} y={(i % 7) * 16} width="15" height="12" rx="3" fill={shade(c.n)}>
            <title>{`${c.d.toDateString()}: ${Math.max(c.n, 0)} events`}</title>
          </rect>
        ))}
      </svg>
      <p className="mt-2 text-xs text-muted">{total} public events in GitHub’s recent-activity feed (up to 90 days).</p>
    </div>
  )
}

function Card({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <Panel className="p-5">
      <div className="label mb-3">{title}</div>
      {children}
    </Panel>
  )
}

const stats = (own: Repo[]) => {
  const now = new Date()
  const nowK = mk(now)
  const pushed = new Map<number, number>()
  own.forEach((r) => { const k = mk(new Date(r.pushed_at)); pushed.set(k, (pushed.get(k) ?? 0) + 1) })
  const pushedData: [string, number][] = Array.from({ length: 12 }, (_, i) => nowK - 11 + i).map((k) => [mLabel(k), pushed.get(k) ?? 0])

  const created = own.map((r) => mk(new Date(r.created_at))).sort((a, b) => a - b)
  const growth: [string, number][] = []
  if (created.length) {
    for (let k = created[0]; k <= nowK; k++) growth.push([mLabel(k), created.filter((c) => c <= k).length])
  }

  const m = new Map<string, number>()
  own.forEach((r) => r.language && m.set(r.language, (m.get(r.language) ?? 0) + 1))
  const langs = [...m.entries()].sort((a, b) => b[1] - a[1])
  const donut: [string, number][] = langs.length > 6 ? [...langs.slice(0, 5), ['Other', langs.slice(5).reduce((n, l) => n + l[1], 0)]] : langs
  return { pushedData, growth, donut, langs }
}

export default function GitHub() {
  const gh = useGithub()
  const ev = useGhEvents()
  const own = useMemo(() => gh.repos.filter((r) => !r.fork), [gh.repos])
  const st = useMemo(() => stats(own), [own])
  const stars = own.reduce((n, r) => n + r.stargazers_count, 0)
  const verified = projects.filter((p) => p.repo)

  return (
    <div className="space-y-6">
      <PageHead eyebrow="GitHub / Open Source" title="Open Source Dashboard" sub="Live data from my public GitHub profile, fetched in your browser." />
      <LinkButton href={profile.github} variant="primary">View GitHub profile</LinkButton>

      {gh.status === 'loading' && <div className="h-40 animate-pulse rounded-2xl bg-white/5" />}

      {gh.status === 'ok' && (
        <>
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            <StatTile value={own.length} label="Public repositories" icon={<GitFork size={20} />} />
            <StatTile value={stars} label="Total stars" icon={<Star size={20} />} />
            <StatTile value={st.langs.length} label="Languages" icon={<ExternalLink size={20} />} />
            <StatTile value={ev.events ? ev.events.length : '–'} label="Recent public events" icon={<GitFork size={20} />} />
          </div>

          <div className="grid gap-4 lg:grid-cols-2">
            <Card title="Activity · last 13 weeks">
              {ev.events ? <Heatmap events={ev.events} /> : ev.failed ? <p className="text-sm text-muted">Activity feed unavailable right now.</p> : <div className="h-28 animate-pulse rounded-xl bg-white/5" />}
            </Card>
            <Card title="Languages by repository">
              {st.donut.length ? <Donut data={st.donut} /> : <p className="text-sm text-muted">No language data.</p>}
            </Card>
            <Card title="Repositories last pushed · by month">
              <Bars data={st.pushedData} label="Repositories last pushed per month" />
            </Card>
            <Card title="Repositories over time">
              {st.growth.length ? <Growth data={st.growth} /> : null}
            </Card>
          </div>

          <div>
            <div className="label mb-3">Repositories · recently pushed first</div>
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {own.map((r) => (
                <a key={r.full_name} href={r.html_url} target="_blank" rel="noreferrer" className="glass lit block p-5 transition hover:border-lav/40">
                  <div className="flex items-start justify-between gap-2">
                    <div className="font-display text-base font-semibold">{r.name}</div>
                    <ExternalLink size={14} className="mt-1 shrink-0 text-muted" />
                  </div>
                  <p className="mt-2 line-clamp-3 text-sm text-muted">{r.description ?? 'No description.'}</p>
                  <div className="mt-4 flex items-center gap-4 text-xs text-muted">
                    {r.language && <span className="text-lav">{r.language}</span>}
                    <span className="flex items-center gap-1"><Star size={12} />{r.stargazers_count}</span>
                    <span className="ml-auto">pushed {ago(r.pushed_at)}</span>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </>
      )}

      {gh.status === 'error' && (
        <Panel className="p-5">
          <p className="mb-4 text-sm text-muted">GitHub’s API couldn’t be reached (it may be rate-limited), so graphs are unavailable. Here are the repositories linked from my projects instead.</p>
          <ul className="grid gap-3 sm:grid-cols-2">
            {verified.map((p) => (
              <li key={p.id}>
                <a href={`https://github.com/${p.repo}`} target="_blank" rel="noreferrer" className="flex min-h-12 items-center justify-between rounded-xl border border-lav/10 px-4 text-sm hover:border-lav/40">
                  <span>{p.repo}</span><ExternalLink size={14} className="text-muted" />
                </a>
              </li>
            ))}
          </ul>
        </Panel>
      )}
    </div>
  )
}
