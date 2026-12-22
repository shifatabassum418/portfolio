import { useMemo, useState, type MouseEvent } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Bot, Eye, FolderKanban, GitCompare, Layers, Search, Star, X } from 'lucide-react'
import { allCategories, projects, skills, type Category, type Project } from '../data'
import { Btn, Chip, FlowPreview, LinkButton, PageHead, Panel, StatTile, ago, go, lightMove, repoPushed, stats, useGithub } from '../lib'

type Sort = 'featured' | 'updated' | 'name'

const techName = (id: string) => skills.find((s) => s.id === id)?.name ?? id

function Links({ p, size = 'sm' }: { p: Project; size?: 'sm' | 'lg' }) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      {p.live && <LinkButton href={p.live} variant={size === 'lg' ? 'primary' : 'ghost'}>Live project</LinkButton>}
      {p.repo && <LinkButton href={`https://github.com/${p.repo}`}>GitHub</LinkButton>}
    </div>
  )
}

function Card({ p, picked, onPick, onQuick, updated }: { p: Project; picked: boolean; onPick: () => void; onQuick: () => void; updated?: string }) {
  const reduce = useReducedMotion()
  const [tilt, setTilt] = useState({ x: 0, y: 0 })
  const move = (e: MouseEvent<HTMLElement>) => {
    lightMove(e)
    if (reduce || !window.matchMedia('(hover: hover)').matches) return
    const r = e.currentTarget.getBoundingClientRect()
    setTilt({ x: ((e.clientX - r.left) / r.width - 0.5) * 6, y: ((e.clientY - r.top) / r.height - 0.5) * -6 })
  }
  return (
    <motion.article
      layout
      initial={{ opacity: 0, scale: 0.97 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.97 }}
      onMouseMove={move}
      onMouseLeave={() => setTilt({ x: 0, y: 0 })}
      style={{ transform: `perspective(900px) rotateY(${tilt.x}deg) rotateX(${tilt.y}deg)`, transition: 'transform .15s ease-out' }}
      className={`glass lit flex flex-col p-5 ${picked ? 'edge-glow' : ''}`}
    >
      <div className="mb-4 rounded-xl border border-lav/10 bg-gradient-to-br from-violet/15 to-transparent p-4">
        <FlowPreview flow={p.flow} compact />
      </div>
      <div className="flex items-start justify-between gap-2">
        <h3 className="font-display text-lg font-semibold leading-snug">{p.name}</h3>
        {p.featured && <Star size={15} className="mt-1 shrink-0 text-lav" aria-label="Featured" />}
      </div>
      <p className="mt-1 text-sm text-muted">{p.tagline}</p>
      <div className="mt-3 flex flex-wrap gap-1.5">
        {p.categories.slice(0, 2).map((c) => <Chip key={c}>{c}</Chip>)}
      </div>
      {p.tech.length > 0 && (
        <div className="mt-3 flex flex-wrap gap-1.5 font-mono text-[11px] text-muted">
          {p.tech.slice(0, 5).map((t) => <span key={t} className="rounded bg-white/5 px-1.5 py-0.5">{techName(t)}</span>)}
          {p.tech.length > 5 && <span className="px-1 py-0.5">+{p.tech.length - 5}</span>}
        </div>
      )}
      {updated && <div className="mt-3 text-xs text-muted">Last pushed {updated}</div>}
      <div className="mt-auto flex flex-wrap items-center gap-2 pt-5">
        <Btn onClick={() => go(`projects/${p.id}`)}>Case study</Btn>
        <button onClick={onQuick} aria-label={`Quick view ${p.name}`} className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-lav/25 text-soft hover:border-lav/60"><Eye size={16} /></button>
        <button onClick={onPick} aria-pressed={picked} aria-label={`Compare ${p.name}`} className={`flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border ${picked ? 'border-cyan bg-cyan/15 text-cyan' : 'border-lav/25 text-soft hover:border-lav/60'}`}><GitCompare size={16} /></button>
      </div>
      <div className="mt-3"><Links p={p} /></div>
    </motion.article>
  )
}

function Spotlight({ p }: { p: Project }) {
  return (
    <Panel className="edge-glow p-6 sm:p-8">
      <div className="grid gap-6 lg:grid-cols-[1.1fr_1fr]">
        <div>
          <div className="mb-3 flex flex-wrap items-center gap-2">
            <Chip tone="cyan"><Star size={12} /> Featured</Chip>
            {p.categories.map((c) => <Chip key={c}>{c}</Chip>)}
          </div>
          <h2 className="font-display text-3xl font-semibold tracking-tight">{p.name}</h2>
          <p className="mt-3 text-muted">{p.summary}</p>
          {p.tech.length > 0 && (
            <div className="mt-4 flex flex-wrap gap-1.5">{p.tech.map((t) => <Chip key={t}>{techName(t)}</Chip>)}</div>
          )}
          <div className="mt-6 flex flex-wrap items-center gap-3">
            {p.live && <LinkButton href={p.live} variant="primary">Live project</LinkButton>}
            {p.repo && <LinkButton href={`https://github.com/${p.repo}`}>GitHub</LinkButton>}
            <Btn variant="ghost" onClick={() => go(`projects/${p.id}`)}>Explore case study</Btn>
          </div>
        </div>
        <div className="space-y-4">
          <div className="rounded-xl border border-lav/10 bg-ink/50 p-5">
            <div className="label mb-3">Workflow</div>
            <FlowPreview flow={p.flow} />
          </div>
          {p.features && (
            <ul className="space-y-2 text-sm">
              {p.features.map((f) => (
                <li key={f} className="flex gap-2"><span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-ok" />{f}</li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </Panel>
  )
}

function QuickView({ p, onClose }: { p: Project; onClose: () => void }) {
  return (
    <motion.div className="fixed inset-0 z-[58] flex items-end justify-center p-3 sm:items-center" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
      <motion.div initial={{ y: 30 }} animate={{ y: 0 }} role="dialog" aria-label={`${p.name} quick view`} className="glass edge-glow relative max-h-[85vh] w-full max-w-xl overflow-y-auto p-6 scroll-thin">
        <button aria-label="Close" onClick={onClose} className="absolute right-3 top-3 flex h-10 w-10 cursor-pointer items-center justify-center text-muted hover:text-soft"><X size={18} /></button>
        <div className="label mb-1">Quick view</div>
        <h3 className="font-display text-2xl font-semibold">{p.name}</h3>
        <p className="mt-2 text-muted">{p.summary}</p>
        <div className="mt-4"><FlowPreview flow={p.flow} compact /></div>
        {p.features && <ul className="mt-4 list-disc space-y-1 pl-5 text-sm text-muted">{p.features.map((f) => <li key={f}>{f}</li>)}</ul>}
        <div className="mt-5 flex flex-wrap items-center gap-3">
          <Btn onClick={() => { onClose(); go(`projects/${p.id}`) }}>Open case study</Btn>
          <Links p={p} />
        </div>
      </motion.div>
    </motion.div>
  )
}

function Compare({ list, onClose }: { list: Project[]; onClose: () => void }) {
  const rows: [string, (p: Project) => string][] = [
    ['Category', (p) => p.categories.join(', ')],
    ['Technologies', (p) => p.tech.map(techName).join(', ') || 'Not listed yet'],
    ['Main features', (p) => p.features?.join('; ') ?? p.summary],
    ['Application type', (p) => p.tagline],
    ['Links', (p) => [p.live && 'Live project', p.repo && 'GitHub'].filter(Boolean).join(' · ') || 'None yet'],
  ]
  return (
    <Panel className="p-5">
      <div className="mb-4 flex items-center justify-between">
        <div className="font-display text-lg font-semibold">Compare projects</div>
        <button aria-label="Close comparison" onClick={onClose} className="flex h-10 w-10 cursor-pointer items-center justify-center text-muted hover:text-soft"><X size={18} /></button>
      </div>
      <div className="scroll-thin overflow-x-auto">
        <table className="w-full min-w-[560px] border-separate border-spacing-0 text-left text-sm">
          <thead>
            <tr>
              <th className="w-32 p-2" />
              {list.map((p) => <th key={p.id} className="p-2 font-display text-base">{p.name}</th>)}
            </tr>
          </thead>
          <tbody>
            {rows.map(([label, fn]) => (
              <tr key={label} className="align-top">
                <th className="label border-t border-lav/10 p-2 font-normal">{label}</th>
                {list.map((p) => <td key={p.id} className="border-t border-lav/10 p-2 text-muted">{fn(p)}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Panel>
  )
}

export default function Projects() {
  const [cat, setCat] = useState<Category | 'All'>('All')
  const [q, setQ] = useState('')
  const [sort, setSort] = useState<Sort>('featured')
  const [quick, setQuick] = useState<Project | null>(null)
  const [picked, setPicked] = useState<string[]>([])
  const [showCompare, setShowCompare] = useState(false)
  const gh = useGithub()
  const s = stats()

  const cats = allCategories.filter((c) => projects.some((p) => p.categories.includes(c)))

  const list = useMemo(() => {
    const needle = q.trim().toLowerCase()
    const hit = projects.filter(
      (p) =>
        (cat === 'All' || p.categories.includes(cat)) &&
        (!needle || [p.name, p.tagline, p.summary, ...p.categories, ...p.tech.map(techName)].join(' ').toLowerCase().includes(needle)),
    )
    const t = (p: Project) => new Date(repoPushed(gh.repos, p.repo) ?? 0).getTime()
    return [...hit].sort((a, b) =>
      sort === 'name' ? a.name.localeCompare(b.name) : sort === 'updated' ? t(b) - t(a) : Number(!!b.featured) - Number(!!a.featured),
    )
  }, [cat, q, sort, gh.repos])

  const lead = sort === 'featured' && list[0]?.featured ? list[0] : null
  const rest = lead ? list.slice(1) : list
  const toggle = (id: string) => setPicked((p) => (p.includes(id) ? p.filter((x) => x !== id) : p.length < 3 ? [...p, id] : p))

  return (
    <div className="space-y-6">
      <PageHead eyebrow="Projects" title="PROJECT COMMAND CENTER" sub="Explore my work, discover how I build intelligent systems, and experience my projects." />

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatTile value={s.projects} label="Total projects" icon={<FolderKanban size={20} />} />
        <StatTile value={s.agents} label="AI and agent projects" icon={<Bot size={20} />} />
        <StatTile value={s.fullstack} label="Full-stack projects" icon={<Layers size={20} />} />
        <StatTile value={s.featured} label="Featured projects" icon={<Star size={20} />} />
      </div>

      <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
        <div className="flex flex-wrap gap-2">
          <Chip active={cat === 'All'} onClick={() => setCat('All')}>All Projects</Chip>
          {cats.map((c) => <Chip key={c} active={cat === c} onClick={() => setCat(c)}>{c}</Chip>)}
        </div>
        <div className="flex flex-1 gap-2 lg:justify-end">
          <label className="flex min-h-10 flex-1 items-center gap-2 rounded-xl border border-lav/15 bg-white/[0.03] px-3 lg:max-w-xs">
            <Search size={15} className="text-muted" />
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search name or technology" aria-label="Search projects" className="w-full bg-transparent text-sm outline-none placeholder:text-muted" />
          </label>
          <select value={sort} onChange={(e) => setSort(e.target.value as Sort)} aria-label="Sort projects" className="min-h-10 cursor-pointer rounded-xl border border-lav/15 bg-deep px-3 text-sm">
            <option value="featured">Featured</option>
            <option value="updated">Recently updated</option>
            <option value="name">Project name</option>
          </select>
        </div>
      </div>
      {sort === 'updated' && gh.status === 'error' && (
        <p className="text-xs text-muted">GitHub dates are unavailable right now, so projects keep their default order.</p>
      )}

      {lead && <Spotlight p={lead} />}

      {list.length === 0 ? (
        <Panel className="p-8 text-center text-muted">No projects match “{q}”.</Panel>
      ) : (
        <motion.div layout className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {rest.map((p) => (
              <Card key={p.id} p={p} picked={picked.includes(p.id)} onPick={() => toggle(p.id)} onQuick={() => setQuick(p)} updated={(() => { const d = repoPushed(gh.repos, p.repo); return d ? ago(d) : undefined })()} />
            ))}
          </AnimatePresence>
        </motion.div>
      )}

      {showCompare && picked.length > 1 && <Compare list={projects.filter((p) => picked.includes(p.id))} onClose={() => setShowCompare(false)} />}

      <AnimatePresence>
        {picked.length > 0 && (
          <motion.div initial={{ y: 40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 40, opacity: 0 }} className="glass edge-glow fixed bottom-4 left-1/2 z-40 flex -translate-x-1/2 items-center gap-3 px-4 py-2 text-sm lg:ml-32">
            <GitCompare size={16} className="text-cyan" />
            <span>{picked.length} selected</span>
            <Btn disabled={picked.length < 2} onClick={() => setShowCompare(true)}>Compare</Btn>
            <button onClick={() => { setPicked([]); setShowCompare(false) }} className="cursor-pointer text-muted hover:text-soft">Clear</button>
          </motion.div>
        )}
        {quick && <QuickView p={quick} onClose={() => setQuick(null)} />}
      </AnimatePresence>
    </div>
  )
}
