import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { ArrowRight, Boxes, FolderKanban, GitBranch, Mail, Star, Wrench } from 'lucide-react'
import { profile, projects, skills } from '../data'
import Avatar from '../Avatar'
import { Btn, Chip, FlowPreview, LinkButton, Panel, Reveal, StatTile, go, stats } from '../lib'

const orbit = [
  { label: 'Agents', r: 135, a: 0 },
  { label: 'RAG', r: 135, a: 120 },
  { label: 'MCP', r: 135, a: 240 },
  { label: 'FastAPI', r: 190, a: 60 },
  { label: 'React', r: 190, a: 180 },
  { label: 'LangGraph', r: 190, a: 300 },
]

function Orbital() {
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const sx = useSpring(mx, { stiffness: 60, damping: 18 })
  const sy = useSpring(my, { stiffness: 60, damping: 18 })
  const rx = useTransform(sy, [-1, 1], [10, -10])
  const ry = useTransform(sx, [-1, 1], [-12, 12])

  return (
    <div
      className="relative mx-auto aspect-square w-full max-w-[420px] [perspective:900px]"
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect()
        mx.set(((e.clientX - r.left) / r.width) * 2 - 1)
        my.set(((e.clientY - r.top) / r.height) * 2 - 1)
      }}
      onMouseLeave={() => { mx.set(0); my.set(0) }}
    >
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <Avatar className="w-[42%]" />
      </div>
      <motion.svg viewBox="-210 -210 420 420" style={{ rotateX: rx, rotateY: ry }} className="h-full w-full" role="img" aria-label="Orbit of the core technologies I work with">
        {[135, 190].map((r) => (
          <circle key={r} r={r} fill="none" stroke="#c4a5ff" strokeOpacity=".18" strokeDasharray="3 7" />
        ))}
        {[0, 1].map((ring) => (
          <g key={ring} style={{ transformOrigin: '0 0', animation: `spin-slow ${ring ? 70 : 46}s linear infinite ${ring ? 'reverse' : ''}` }}>
            {orbit.filter((o) => (ring ? o.r === 190 : o.r === 135)).map((o) => {
              const x = o.r * Math.cos((o.a * Math.PI) / 180)
              const y = o.r * Math.sin((o.a * Math.PI) / 180)
              return (
                <g key={o.label}>
                  <line x1="0" y1="0" x2={x} y2={y} stroke="#9d4edd" strokeOpacity=".3" />
                  <circle cx={x} cy={y} r="5" fill={ring ? '#43d9ff' : '#c4a5ff'} />
                  <text x={x} y={y - 12} textAnchor="middle" fontSize="12" fill="#f5f0ff" fontFamily="JetBrains Mono, monospace">{o.label}</text>
                </g>
              )
            })}
          </g>
        ))}
      </motion.svg>
    </div>
  )
}

export default function Overview() {
  const s = stats()
  const spot = projects.find((p) => p.featured)!

  return (
    <div className="space-y-6">
      <section className="grid items-center gap-6 lg:grid-cols-[1.25fr_1fr]">
        <div>
          <Chip tone="ok"><span className="pulse-dot h-1.5 w-1.5 rounded-full bg-ok" /> {profile.status}</Chip>
          <h1 className="mt-5 font-display text-4xl font-bold leading-[1.05] tracking-tight sm:text-6xl">
            Building <span className="text-grad">intelligent</span> digital experiences
          </h1>
          <p className="mt-5 max-w-xl text-lg text-muted">
            Hi, I’m {profile.name}. {profile.intro}
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            {profile.roles.map((r) => <Chip key={r}>{r}</Chip>)}
          </div>
          <div className="mt-7 flex flex-wrap gap-3">
            <Btn onClick={() => go('projects')}>Explore my work <ArrowRight size={16} /></Btn>
            <Btn variant="ghost" onClick={() => go('contact')}><Mail size={16} /> Contact me</Btn>
            <LinkButton href={profile.github}>GitHub</LinkButton>
            <LinkButton href={profile.linkedin}>LinkedIn</LinkButton>
          </div>
        </div>
        <Orbital />
      </section>

      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Reveal><StatTile value={s.projects} label="Projects" icon={<FolderKanban size={20} />} /></Reveal>
        <Reveal delay={0.05}><StatTile value={skills.length} label="Technologies" icon={<Wrench size={20} />} /></Reveal>
        <Reveal delay={0.1}><StatTile value={s.featured} label="Featured work" icon={<Star size={20} />} /></Reveal>
        <Reveal delay={0.15}><StatTile value={s.openSource} label="Projects with a public repo" icon={<GitBranch size={20} />} /></Reveal>
      </section>

      <Reveal>
        <Panel className="grid gap-6 p-6 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <div className="label mb-2">Featured project</div>
            <h2 className="font-display text-2xl font-semibold">{spot.name}</h2>
            <p className="mt-2 text-muted">{spot.summary}</p>
            <div className="mt-5 flex flex-wrap gap-3">
              <Btn onClick={() => go(`projects/${spot.id}`)}>Explore case study <ArrowRight size={16} /></Btn>
              {spot.live && <LinkButton href={spot.live} variant="ghost">Live project</LinkButton>}
            </div>
          </div>
          <div className="rounded-xl border border-lav/10 bg-ink/50 p-5">
            <div className="label mb-3">Workflow</div>
            <FlowPreview flow={spot.flow} compact />
          </div>
        </Panel>
      </Reveal>

      <Reveal>
        <div className="grid gap-4 md:grid-cols-3">
          {[
            { t: 'AI Playground', d: 'Watch an agent workflow run. Clearly labelled as a simulation.', to: 'playground', icon: <Boxes size={18} /> },
            { t: 'Architecture Lab', d: 'Click through how my projects are put together.', to: 'architecture', icon: <GitBranch size={18} /> },
            { t: 'Terminal', d: 'Press ` anywhere, or Ctrl K to search everything.', to: '', icon: <Wrench size={18} /> },
          ].map((c) => (
            <Panel key={c.t} className="p-5">
              <button onClick={() => (c.to ? go(c.to) : window.dispatchEvent(new KeyboardEvent('keydown', { key: '`' })))} className="w-full cursor-pointer text-left">
                <div className="mb-3 text-lav">{c.icon}</div>
                <div className="font-display text-lg font-semibold">{c.t}</div>
                <p className="mt-1 text-sm text-muted">{c.d}</p>
              </button>
            </Panel>
          ))}
        </div>
      </Reveal>
    </div>
  )
}
