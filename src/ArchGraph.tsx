import { useMemo, useState } from 'react'
import { Background, Controls, MarkerType, ReactFlow, type Edge, type Node } from '@xyflow/react'
import { type Architecture, type ArchNode } from './data'

const tone: Record<ArchNode['kind'], { c: string; name: string }> = {
  ui: { c: '#c4a5ff', name: 'Interface' },
  api: { c: '#43d9ff', name: 'API / service' },
  agent: { c: '#9d4edd', name: 'Agent' },
  model: { c: '#35e6a1', name: 'Model / provider' },
  data: { c: '#f5c46b', name: 'Data' },
  io: { c: '#aaa0be', name: 'Input / output' },
}

export default function ArchGraph({ arch, height = 380 }: { arch: Architecture; height?: number }) {
  const [sel, setSel] = useState<string>(arch.nodes[0].id)

  const nodes = useMemo<Node[]>(
    () =>
      arch.nodes.map((n) => ({
        id: n.id,
        position: { x: n.x * 0.72, y: n.y * 0.9 },
        data: { label: n.label },
        draggable: true,
        style: {
          background: sel === n.id ? '#2a1458' : '#181030',
          color: '#f5f0ff',
          border: `1px solid ${tone[n.kind].c}${sel === n.id ? '' : '66'}`,
          boxShadow: sel === n.id ? `0 0 24px -4px ${tone[n.kind].c}` : 'none',
          borderRadius: 12,
          padding: '10px 14px',
          fontSize: 13,
          width: 150,
          fontFamily: 'Inter, sans-serif',
          transition: 'box-shadow .2s, background .2s',
        },
      })),
    [arch, sel],
  )

  const edges = useMemo<Edge[]>(
    () =>
      arch.edges.map(([s, t]) => ({
        id: `${s}-${t}`,
        source: s,
        target: t,
        animated: s === sel || t === sel,
        markerEnd: { type: MarkerType.ArrowClosed, color: '#9d4edd' },
      })),
    [arch, sel],
  )

  const node = arch.nodes.find((n) => n.id === sel) ?? arch.nodes[0]

  return (
    <div className="grid gap-4 lg:grid-cols-[1fr_300px]">
      <div style={{ height }} className="overflow-hidden rounded-xl border border-lav/10 bg-ink/60">
        <ReactFlow
          key={arch.title}
          nodes={nodes}
          edges={edges}
          onNodeClick={(_, n) => setSel(n.id)}
          fitView
          fitViewOptions={{ padding: 0.15 }}
          nodesConnectable={false}
          zoomOnScroll={false}
          preventScrolling={false}
          minZoom={0.3}
          proOptions={{ hideAttribution: true }}
        >
          <Background color="#c4a5ff" gap={28} size={1} style={{ opacity: 0.18 }} />
          <Controls showInteractive={false} />
        </ReactFlow>
      </div>
      <aside className="rounded-xl border border-lav/10 bg-white/[0.03] p-4" aria-live="polite">
        <div className="label mb-1" style={{ color: tone[node.kind].c }}>{tone[node.kind].name}</div>
        <div className="font-display text-lg font-semibold">{node.label}</div>
        <p className="mt-2 text-sm text-muted">{node.detail}</p>
        <div className="mt-4 flex flex-wrap gap-1.5">
          {arch.nodes.map((n) => (
            <button
              key={n.id}
              onClick={() => setSel(n.id)}
              aria-pressed={n.id === sel}
              className={`min-h-8 cursor-pointer rounded-full border px-2.5 text-[11px] ${n.id === sel ? 'border-violet bg-violet/25' : 'border-lav/15 text-muted hover:text-soft'}`}
            >
              {n.label}
            </button>
          ))}
        </div>
      </aside>
    </div>
  )
}
