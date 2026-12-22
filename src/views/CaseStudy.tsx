import { lazy, Suspense, useState, type ReactNode } from 'react'
import { ArrowLeft, Check } from 'lucide-react'
import { architectures, projects, skills } from '../data'
import { Btn, Chip, FlowPreview, LinkButton, Panel, Reveal } from '../lib'

const ArchGraph = lazy(() => import('../ArchGraph'))

function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <Reveal>
      <section id={id} className="scroll-mt-24">
        <h2 className="mb-3 font-display text-xl font-semibold">{title}</h2>
        {children}
      </section>
    </Reveal>
  )
}

export default function CaseStudy({ id }: { id: string }) {
  const p = projects.find((x) => x.id === id)
  const [embed, setEmbed] = useState(false)

  if (!p) {
    return (
      <Panel className="p-8">
        <p className="mb-4 text-muted">That project doesn’t exist.</p>
        <Btn onClick={() => (window.location.hash = '/projects')}>Back to projects</Btn>
      </Panel>
    )
  }

  const arch = p.arch ? architectures[p.arch] : undefined
  const techs = p.tech.map((t) => skills.find((s) => s.id === t)).filter(Boolean)
  const nav = [
    ['overview', 'Overview'],
    p.problem && ['problem', 'Problem'],
    p.role && ['role', 'My role'],
    p.solution && ['solution', 'Solution'],
    p.features && ['features', 'Features'],
    techs.length > 0 && ['tech', 'Technologies'],
    arch && ['architecture', 'Architecture'],
    p.live && ['preview', 'Live preview'],
    p.future && ['future', 'Future'],
  ].filter(Boolean) as [string, string][]

  return (
    <div className="space-y-10">
      <a href="#/projects" className="inline-flex min-h-10 items-center gap-2 text-sm text-muted hover:text-soft">
        <ArrowLeft size={16} /> Project Command Center
      </a>

      <header>
        <div className="mb-3 flex flex-wrap gap-2">{p.categories.map((c) => <Chip key={c}>{c}</Chip>)}</div>
        <h1 className="font-display text-4xl font-bold tracking-tight sm:text-5xl">{p.name}</h1>
        <p className="mt-3 max-w-2xl text-lg text-muted">{p.tagline}</p>
        <div className="mt-6 flex flex-wrap gap-3">
          {p.live && <LinkButton href={p.live} variant="primary">Visit live project</LinkButton>}
          {p.repo && <LinkButton href={`https://github.com/${p.repo}`}>View source code</LinkButton>}
        </div>
      </header>

      <nav aria-label="Case study sections" className="sticky top-[65px] z-10 -mx-4 flex gap-2 overflow-x-auto border-y border-lav/10 bg-ink/80 px-4 py-2 backdrop-blur scroll-thin sm:mx-0 sm:rounded-xl sm:border">
        {nav.map(([k, label]) => (
          <button key={k} onClick={() => document.getElementById(k)?.scrollIntoView({ behavior: 'smooth' })} className="min-h-9 shrink-0 cursor-pointer rounded-lg px-3 text-sm text-muted hover:bg-white/5 hover:text-soft">
            {label}
          </button>
        ))}
      </nav>

      <Section id="overview" title="Project overview">
        <p className="max-w-3xl text-muted">{p.summary}</p>
        <Panel className="mt-4 p-5"><FlowPreview flow={p.flow} /></Panel>
      </Section>

      {p.problem && <Section id="problem" title="Problem statement"><p className="max-w-3xl text-muted">{p.problem}</p></Section>}
      {p.role && <Section id="role" title="My role"><p className="max-w-3xl text-muted">{p.role}</p></Section>}
      {p.solution && <Section id="solution" title="Solution"><p className="max-w-3xl text-muted">{p.solution}</p></Section>}

      {p.features && (
        <Section id="features" title="Key features">
          <ul className="grid gap-3 sm:grid-cols-2">
            {p.features.map((f) => (
              <li key={f} className="glass flex gap-3 p-4 text-sm"><Check size={16} className="mt-0.5 shrink-0 text-ok" />{f}</li>
            ))}
          </ul>
        </Section>
      )}

      {techs.length > 0 && (
        <Section id="tech" title="Technologies used">
          <div className="flex flex-wrap gap-2">
            {techs.map((t) => <a key={t!.id} href={`#/skills?skill=${t!.id}`}><Chip>{t!.name}</Chip></a>)}
          </div>
        </Section>
      )}

      {arch && (
        <Section id="architecture" title={p.arch === 'recallops' ? 'Workflow' : 'System architecture'}>
          <p className="mb-3 text-sm text-muted">{arch.note} Click a node to see what it does.</p>
          <Suspense fallback={<div className="h-72 animate-pulse rounded-xl bg-white/5" />}>
            <ArchGraph arch={arch} />
          </Suspense>
        </Section>
      )}

      {p.live && (
        <Section id="preview" title="Live preview">
          {embed ? (
            <iframe src={p.live} title={`${p.name} live preview`} loading="lazy" className="h-[560px] w-full rounded-xl border border-lav/15 bg-white" />
          ) : (
            <Panel className="flex flex-col items-start gap-3 p-6">
              <p className="text-sm text-muted">Load the running app here. If the host blocks embedding or is waking up, open it in a new tab instead.</p>
              <div className="flex flex-wrap gap-3">
                <Btn onClick={() => setEmbed(true)}>Load embedded preview</Btn>
                <LinkButton href={p.live}>Open project</LinkButton>
              </div>
            </Panel>
          )}
        </Section>
      )}

      {p.future && (
        <Section id="future" title="Future improvements">
          <ul className="list-disc space-y-1 pl-5 text-muted">{p.future.map((f) => <li key={f}>{f}</li>)}</ul>
        </Section>
      )}
    </div>
  )
}
