import { Suspense, lazy, useState } from 'react'
import { architectures, projects } from '../data'
import { Chip, PageHead, Panel, go } from '../lib'

const ArchGraph = lazy(() => import('../ArchGraph'))

export default function ArchLab() {
  const keys = Object.keys(architectures)
  const [key, setKey] = useState(keys[1] ?? keys[0])
  const arch = architectures[key]
  const project = projects.find((p) => p.arch === key)

  return (
    <div className="space-y-6">
      <PageHead eyebrow="Architecture Lab" title="System Architecture Lab" sub="Click any node to see its responsibility. Drag nodes to rearrange, and select one to light up its connections." />
      <div className="flex flex-wrap gap-2">
        {keys.map((k) => <Chip key={k} active={k === key} onClick={() => setKey(k)}>{architectures[k].title}</Chip>)}
      </div>
      <Panel className="p-5">
        <p className="mb-4 text-sm text-muted">{arch.note}</p>
        <Suspense fallback={<div className="h-96 animate-pulse rounded-xl bg-white/5" />}>
          <ArchGraph arch={arch} height={420} />
        </Suspense>
        {project && (
          <button onClick={() => go(`projects/${project.id}`)} className="mt-4 min-h-10 cursor-pointer text-sm text-lav hover:text-soft">
            Open the {project.name} case study →
          </button>
        )}
      </Panel>
    </div>
  )
}
