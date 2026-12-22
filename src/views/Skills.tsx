import { useEffect, useMemo, useState } from 'react'
import { GitBranch } from 'lucide-react'
import { profile, projects, projectsUsing, skillGroups, skills } from '../data'
import { Chip, PageHead, Panel, go, parseRoute } from '../lib'

const W = 900
const H = 640
const cx = W / 2
const cy = H / 2

// Skill map: groups sit on a ring, their skills orbit each group.
const layout = (() => {
  const groups = skillGroups.map((g, i) => {
    const a = (i / skillGroups.length) * Math.PI * 2 - Math.PI / 2
    return { g, x: cx + Math.cos(a) * 270, y: cy + Math.sin(a) * 215, a }
  })
  const nodes = groups.flatMap(({ g, x, y, a }) => {
    const list = skills.filter((s) => s.group === g)
    return list.map((s, i) => {
      const spread = (i - (list.length - 1) / 2) * 0.5
      const r = 80
      return { s, x: x + Math.cos(a + spread) * r, y: y + Math.sin(a + spread) * r * 0.85, gx: x, gy: y }
    })
  })
  return { groups, nodes }
})()

export default function Skills() {
  const [sel, setSel] = useState<string>(() => parseRoute().query.get('skill') ?? 'langgraph')
  const [group, setGroup] = useState<string | null>(null)

  useEffect(() => {
    const on = () => { const q = parseRoute().query.get('skill'); if (q) setSel(q) }
    window.addEventListener('hashchange', on)
    return () => window.removeEventListener('hashchange', on)
  }, [])

  const skill = skills.find((s) => s.id === sel) ?? skills[0]
  const used = useMemo(() => projectsUsing(skill.id), [skill.id])
  const shown = group ? skills.filter((s) => s.group === group) : skills

  return (
    <div className="space-y-6">
      <PageHead eyebrow="Skills & Technologies" title="Technology Universe" sub="Select a technology to see what it is and where I have used it. Every link comes from a real project." />

      <div className="flex flex-wrap gap-2">
        <Chip active={!group} onClick={() => setGroup(null)}>All</Chip>
        {skillGroups.map((g) => <Chip key={g} active={group === g} onClick={() => setGroup(g)}>{g}</Chip>)}
      </div>

      <div className="grid gap-4 lg:grid-cols-[1.4fr_1fr]">
        <Panel className="hidden p-3 md:block">
          <svg viewBox={`0 0 ${W} ${H}`} className="h-auto w-full" role="group" aria-label="Interactive technology map">
            {layout.nodes.map(({ s, x, y, gx, gy }) => (
              <line key={s.id} x1={gx} y1={gy} x2={x} y2={y} stroke="#9d4edd" strokeOpacity={!group || group === s.group ? 0.35 : 0.06} />
            ))}
            {layout.groups.map(({ g, x, y, a }) => (
              <g key={g} opacity={!group || group === g ? 1 : 0.25}>
                <line x1={cx} y1={cy} x2={x} y2={y} stroke="#c4a5ff" strokeOpacity=".14" strokeDasharray="3 6" />
                <circle cx={x} cy={y} r="9" fill="#792bff" />
                <text x={x - Math.cos(a) * 36} y={y - Math.sin(a) * 30 + 4} textAnchor="middle" fontSize="12" fill="#c4a5ff" fontFamily="JetBrains Mono, monospace">{g}</text>
              </g>
            ))}
            <circle cx={cx} cy={cy} r="30" fill="#792bff" opacity=".85" />
            <text x={cx} y={cy + 6} textAnchor="middle" fontSize="17" fontWeight="700" fill="#fff" fontFamily="Space Grotesk, sans-serif">ST.</text>
            {layout.nodes.map(({ s, x, y }) => {
              const on = s.id === sel
              const dim = group && group !== s.group
              return (
                <g
                  key={s.id}
                  tabIndex={0}
                  role="button"
                  aria-label={s.name}
                  aria-pressed={on}
                  opacity={dim ? 0.2 : 1}
                  className="cursor-pointer"
                  onClick={() => setSel(s.id)}
                  onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') setSel(s.id) }}
                >
                  <circle cx={x} cy={y} r={on ? 9 : 6} fill={on ? '#43d9ff' : '#c4a5ff'} />
                  {on && <circle cx={x} cy={y} r="15" fill="none" stroke="#43d9ff" strokeOpacity=".5" />}
                  <text x={x} y={y + 19} textAnchor="middle" fontSize="11" fill="#f5f0ff" fontFamily="Inter, sans-serif">{s.name}</text>
                </g>
              )
            })}
          </svg>
        </Panel>

        <Panel className="p-5 md:col-start-2">
          <div className="label mb-1">{skill.group}</div>
          <h2 className="font-display text-2xl font-semibold">{skill.name}</h2>
          <p className="mt-2 text-sm text-muted">{skill.about}</p>
          <div className="label mb-2 mt-5">Where I’ve used it</div>
          {used.length === 0 ? (
            <p className="text-sm text-muted">No project on this site lists it yet.</p>
          ) : (
            <ul className="space-y-2">
              {used.map((p) => (
                <li key={p.id}>
                  <button onClick={() => go(`projects/${p.id}`)} className="flex min-h-11 w-full cursor-pointer items-center justify-between gap-3 rounded-xl border border-lav/10 px-3 text-left text-sm hover:border-lav/40">
                    <span>{p.name}</span>
                    {p.repo && <GitBranch size={14} className="text-muted" />}
                  </button>
                </li>
              ))}
            </ul>
          )}
          {used.some((p) => p.repo) && (
            <div className="mt-4 flex flex-wrap gap-2">
              {used.filter((p) => p.repo).map((p) => (
                <a key={p.id} href={`https://github.com/${p.repo}`} target="_blank" rel="noreferrer" className="text-xs text-lav hover:text-soft">{p.repo} ↗</a>
              ))}
            </div>
          )}
        </Panel>
      </div>

      <Panel className="p-5">
        <div className="label mb-3">{group ?? 'All technologies'} · {shown.length}</div>
        <div className="flex flex-wrap gap-2">
          {shown.map((s) => <Chip key={s.id} active={s.id === sel} onClick={() => setSel(s.id)}>{s.name}</Chip>)}
        </div>
        <p className="mt-4 text-xs text-muted">{projects.length} projects · {profile.name}</p>
      </Panel>
    </div>
  )
}
