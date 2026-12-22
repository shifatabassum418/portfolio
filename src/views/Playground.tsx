import { useEffect, useRef, useState } from 'react'
import { Brain, CheckCircle2, ClipboardList, FileText, Play, RotateCcw, Shuffle, User, Wrench, Cog } from 'lucide-react'
import { sampleTasks } from '../data'
import { Btn, Chip, PageHead, Panel } from '../lib'

const steps = [
  { name: 'User Request', icon: User },
  { name: 'Task Understanding', icon: Brain },
  { name: 'AI Planning', icon: ClipboardList },
  { name: 'Tool Selection', icon: Wrench },
  { name: 'Processing', icon: Cog },
  { name: 'Result Generation', icon: FileText },
]

const topic = (t: string) => t.replace(/^(research|compare|book|find|summari[sz]e|write)\s+/i, '').replace(/[.?!]+$/, '') || t

const logFor = (i: number, task: string) =>
  [
    `Received request: “${task}”`,
    `Identified the goal and what a good answer needs for “${topic(task)}”`,
    'Split the goal into ordered sub-tasks',
    'Chose which kinds of tools the plan would need (search, reader, checker, writer)',
    'Would run the sub-tasks in order and collect results',
    'Assembled the structured result shown on the right',
  ][i]

export default function Playground() {
  const [task, setTask] = useState(sampleTasks[0])
  const [at, setAt] = useState(-1) // index of the active step, steps.length = finished
  const [running, setRunning] = useState(false)
  const [log, setLog] = useState<{ t: number; text: string }[]>([])
  const start = useRef(0)
  const idx = useRef(0)

  useEffect(() => {
    if (!running) return
    const tick = setInterval(() => {
      const i = idx.current
      if (i >= steps.length) {
        setRunning(false)
        setAt(steps.length)
        clearInterval(tick)
        return
      }
      setAt(i)
      setLog((l) => [...l, { t: (Date.now() - start.current) / 1000, text: logFor(i, task) }])
      idx.current = i + 1
    }, 900)
    return () => clearInterval(tick)
  }, [running, task])

  const run = () => {
    idx.current = 0
    start.current = Date.now()
    setLog([])
    setAt(-1)
    setRunning(true)
  }
  const reset = () => {
    setRunning(false)
    setAt(-1)
    setLog([])
    idx.current = 0
  }
  const another = () => {
    const next = sampleTasks[(sampleTasks.indexOf(task) + 1) % sampleTasks.length]
    reset()
    setTask(next)
  }

  const done = at >= steps.length
  const pct = Math.round((Math.min(at + 1, steps.length) / steps.length) * 100)
  const status = running ? 'Working' : done ? 'Finished' : 'Idle'

  return (
    <div className="space-y-6">
      <PageHead eyebrow="AI Playground" title="AI Agent Playground" sub="See how a multi-step agent workflow moves from request to result." />

      <Panel className="border-cyan/30 p-4 text-sm">
        <span className="font-mono text-cyan">DEMO · SIMULATION</span>
        <span className="ml-3 text-muted">This is a scripted front-end animation. No model or external tool is called, and the output is a template, not research.</span>
      </Panel>

      <Panel className="p-5">
        <label htmlFor="task" className="label mb-2 block">Task</label>
        <div className="flex flex-col gap-3 sm:flex-row">
          <input id="task" value={task} onChange={(e) => { setTask(e.target.value); reset() }} className="min-h-11 flex-1 rounded-xl border border-lav/15 bg-ink/60 px-4 text-sm outline-none focus:border-violet" />
          <div className="flex flex-wrap gap-2">
            <Btn onClick={run} disabled={running || !task.trim()}><Play size={15} /> Run demo</Btn>
            <Btn variant="ghost" onClick={reset}><RotateCcw size={15} /> Reset</Btn>
            <Btn variant="ghost" onClick={another}><Shuffle size={15} /> Try another task</Btn>
          </div>
        </div>
        <div className="mt-3 flex flex-wrap gap-2">
          {sampleTasks.map((s) => <Chip key={s} active={s === task} onClick={() => { reset(); setTask(s) }}>{s}</Chip>)}
        </div>
      </Panel>

      <div className="grid gap-4 lg:grid-cols-[1.4fr_1fr]">
        <Panel className="p-5">
          <div className="mb-4 flex items-center justify-between">
            <div className="label">Workflow</div>
            <Chip tone={running ? 'cyan' : done ? 'ok' : 'violet'}>
              <span className={`h-1.5 w-1.5 rounded-full ${running ? 'bg-cyan' : done ? 'bg-ok' : 'bg-muted'}`} /> Agent: {status}
            </Chip>
          </div>
          <ol className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
            {steps.map((s, i) => {
              const state = i < at || done ? 'done' : i === at ? 'active' : 'idle'
              return (
                <li key={s.name} className={`relative rounded-xl border p-4 transition ${state === 'active' ? 'border-cyan bg-cyan/10 shadow-[0_0_28px_-6px_#43d9ff]' : state === 'done' ? 'border-ok/40 bg-ok/5' : 'border-lav/10 bg-white/[0.02]'}`}>
                  <div className="flex items-center justify-between">
                    <s.icon size={18} className={state === 'active' ? 'text-cyan' : state === 'done' ? 'text-ok' : 'text-muted'} />
                    {state === 'done' && <CheckCircle2 size={16} className="text-ok" />}
                  </div>
                  <div className="mt-3 font-mono text-[11px] text-muted">STEP {i + 1}</div>
                  <div className="text-sm font-medium">{s.name}</div>
                </li>
              )
            })}
          </ol>
          <div className="mt-5">
            <div className="mb-1 flex justify-between text-xs text-muted"><span>Progress</span><span>{at < 0 ? 0 : pct}%</span></div>
            <div className="h-2 overflow-hidden rounded-full bg-white/5" role="progressbar" aria-valuenow={at < 0 ? 0 : pct} aria-valuemin={0} aria-valuemax={100}>
              <div className="h-full rounded-full bg-gradient-to-r from-violet to-cyan transition-all duration-700" style={{ width: `${at < 0 ? 0 : pct}%` }} />
            </div>
          </div>
        </Panel>

        <Panel className="p-5">
          <div className="label mb-3">Activity log</div>
          <ul aria-live="polite" className="scroll-thin h-64 space-y-2 overflow-y-auto font-mono text-xs">
            {log.length === 0 && <li className="text-muted">Press “Run demo” to start.</li>}
            {log.map((l, i) => (
              <li key={i} className="flex gap-3"><span className="shrink-0 text-ok">{l.t.toFixed(1)}s</span><span className="text-lav">{l.text}</span></li>
            ))}
          </ul>
        </Panel>
      </div>

      <Panel className="p-5">
        <div className="mb-3 flex items-center justify-between">
          <div className="label">Output</div>
          <Chip tone="cyan">Simulated</Chip>
        </div>
        {done ? (
          <div className="space-y-3 text-sm">
            <p><span className="text-lav">Task:</span> {task}</p>
            <div>
              <div className="mb-1 text-lav">Plan an agent could follow</div>
              <ol className="list-decimal space-y-1 pl-5 text-muted">
                <li>Define the scope and key terms for “{topic(task)}”.</li>
                <li>Gather candidate sources or options.</li>
                <li>Read them and extract the relevant evidence.</li>
                <li>Check claims against each other and flag conflicts.</li>
                <li>Write the answer with citations.</li>
              </ol>
            </div>
            <p className="text-xs text-muted">For a real multi-agent version of this idea, open the Deep Research Agent project.</p>
          </div>
        ) : (
          <p className="text-sm text-muted">The output appears here when the run finishes.</p>
        )}
      </Panel>
    </div>
  )
}
