import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { X } from 'lucide-react'
import { profile, projects, skills, skillGroups } from './data'
import { go, stats } from './lib'

const prompt = 'shifa@portfolio:~$'

export default function Terminal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [lines, setLines] = useState<string[]>(['Type "help" to list commands.'])
  const [cmd, setCmd] = useState('')
  const [hist, setHist] = useState<string[]>([])
  const [hi, setHi] = useState(-1)
  const input = useRef<HTMLInputElement>(null)
  const end = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (open) setTimeout(() => input.current?.focus(), 50)
  }, [open])
  useEffect(() => end.current?.scrollIntoView({ block: 'end' }), [lines])

  const run = (raw: string) => {
    const [c, ...args] = raw.trim().split(/\s+/)
    const arg = args.join(' ').toLowerCase()
    const s = stats()
    const out: string[] = []
    switch (c.toLowerCase()) {
      case '':
        break
      case 'help':
        out.push('about      who I am', 'projects   list projects (projects <name> opens a case study)', 'skills     skills by group', 'github     open source summary', 'contact    how to reach me', 'clear      clear the screen', 'open <section>   overview, projects, playground, architecture, skills, github, about, contact')
        break
      case 'about':
        out.push(`${profile.name} · ${profile.roles.join(' / ')}`, `${profile.location}`, profile.intro)
        break
      case 'projects':
        if (arg) {
          const p = projects.find((x) => x.id.includes(arg) || x.name.toLowerCase().includes(arg))
          if (p) { out.push(`Opening ${p.name}…`); go(`projects/${p.id}`); onClose() } else out.push(`No project matches "${arg}".`)
        } else {
          out.push(`${s.projects} projects:`, ...projects.map((p) => `  ${p.id.padEnd(24)} ${p.tagline}`))
        }
        break
      case 'skills':
        skillGroups.forEach((g) => out.push(`${g}: ${skills.filter((k) => k.group === g).map((k) => k.name).join(', ')}`))
        break
      case 'github':
        out.push(profile.github, `${s.openSource} projects link to a public repository.`)
        break
      case 'contact':
        out.push(`email     ${profile.email}`, `github    ${profile.github}`, `linkedin  ${profile.linkedin}`)
        break
      case 'open': {
        const map = ['overview', 'projects', 'playground', 'architecture', 'skills', 'github', 'about', 'contact']
        const t = map.find((m) => m.startsWith(arg))
        if (t) { go(t === 'overview' ? '' : t); onClose() } else out.push('Unknown section.')
        break
      }
      case 'clear':
        setLines([])
        return
      case 'sudo':
        if (arg === 'hire shifa') {
          out.push('Permission granted. Opening the contact page…')
          setTimeout(() => { go('contact'); onClose() }, 700)
        } else out.push('Nice try.')
        break
      default:
        out.push(`command not found: ${c}. Try "help".`)
    }
    setLines((l) => [...l, `${prompt} ${raw}`, ...out])
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ y: 40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 40, opacity: 0 }}
          className="fixed inset-x-3 bottom-3 z-[55] mx-auto max-w-3xl overflow-hidden rounded-2xl border border-lav/20 bg-[#0b0718f2] shadow-2xl backdrop-blur"
          role="dialog"
          aria-label="Terminal"
        >
          <div className="flex items-center justify-between border-b border-lav/10 px-4 py-2">
            <span className="label">terminal</span>
            <button aria-label="Close terminal" onClick={onClose} className="flex h-8 w-8 cursor-pointer items-center justify-center text-muted hover:text-soft">
              <X size={16} />
            </button>
          </div>
          <div className="scroll-thin h-64 overflow-y-auto p-4 font-mono text-xs leading-relaxed" onClick={() => input.current?.focus()}>
            {lines.map((l, i) => (
              <div key={i} className={`whitespace-pre-wrap break-words ${l.startsWith(prompt) ? 'text-ok' : 'text-lav'}`}>{l}</div>
            ))}
            <form
              onSubmit={(e) => {
                e.preventDefault()
                if (cmd.trim()) setHist((h) => [cmd, ...h])
                setHi(-1)
                run(cmd)
                setCmd('')
              }}
              className="flex gap-2"
            >
              <span className="text-ok">{prompt}</span>
              <input
                ref={input}
                value={cmd}
                onChange={(e) => setCmd(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Escape') onClose()
                  if (e.key === 'ArrowUp') { e.preventDefault(); const n = Math.min(hi + 1, hist.length - 1); setHi(n); setCmd(hist[n] ?? '') }
                  if (e.key === 'ArrowDown') { e.preventDefault(); const n = Math.max(hi - 1, -1); setHi(n); setCmd(n === -1 ? '' : hist[n]) }
                }}
                aria-label="Terminal command"
                autoComplete="off"
                spellCheck={false}
                className="w-full bg-transparent text-soft outline-none"
              />
            </form>
            <div ref={end} />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
