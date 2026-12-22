import { useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Search, FolderKanban, Sparkles, Compass, Mail } from 'lucide-react'
import { profile, projects, skills } from './data'
import { go } from './lib'
import { nav } from './nav'

interface Item {
  label: string
  hint: string
  icon: typeof Search
  run: () => void
}

export default function Palette({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [q, setQ] = useState('')
  const [sel, setSel] = useState(0)
  const input = useRef<HTMLInputElement>(null)

  const items = useMemo<Item[]>(
    () => [
      ...nav.map((n) => ({ label: n.label, hint: 'Section', icon: Compass, run: () => go(n.page === 'overview' ? '' : n.page) })),
      ...projects.map((p) => ({ label: p.name, hint: 'Project', icon: FolderKanban, run: () => go(`projects/${p.id}`) })),
      ...skills.map((s) => ({ label: s.name, hint: s.group, icon: Sparkles, run: () => go(`skills?skill=${s.id}`) })),
      { label: `Email ${profile.email}`, hint: 'Contact', icon: Mail, run: () => { window.location.href = `mailto:${profile.email}` } },
      { label: 'GitHub profile', hint: 'Contact', icon: Mail, run: () => window.open(profile.github, '_blank', 'noreferrer') },
      { label: 'LinkedIn profile', hint: 'Contact', icon: Mail, run: () => window.open(profile.linkedin, '_blank', 'noreferrer') },
    ],
    [],
  )

  const shown = items.filter((i) => (i.label + ' ' + i.hint).toLowerCase().includes(q.toLowerCase())).slice(0, 9)

  useEffect(() => {
    if (open) {
      setQ('')
      setSel(0)
      setTimeout(() => input.current?.focus(), 30)
    }
  }, [open])

  const pick = (i: Item | undefined) => {
    if (!i) return
    onClose()
    i.run()
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div className="fixed inset-0 z-[60] flex items-start justify-center px-4 pt-[15vh]" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
          <div role="dialog" aria-label="Command palette" className="glass relative w-full max-w-xl overflow-hidden edge-glow">
            <div className="flex items-center gap-3 border-b border-lav/10 px-4">
              <Search size={16} className="text-muted" />
              <input
                ref={input}
                value={q}
                onChange={(e) => { setQ(e.target.value); setSel(0) }}
                onKeyDown={(e) => {
                  if (e.key === 'ArrowDown') { e.preventDefault(); setSel((s) => Math.min(s + 1, shown.length - 1)) }
                  if (e.key === 'ArrowUp') { e.preventDefault(); setSel((s) => Math.max(s - 1, 0)) }
                  if (e.key === 'Enter') pick(shown[sel])
                  if (e.key === 'Escape') onClose()
                }}
                placeholder="Search projects, skills, sections, contact…"
                className="h-14 w-full bg-transparent text-sm outline-none placeholder:text-muted"
              />
            </div>
            <ul className="max-h-80 overflow-y-auto p-2 scroll-thin">
              {shown.length === 0 && <li className="p-4 text-sm text-muted">No matches.</li>}
              {shown.map((i, n) => (
                <li key={i.label + i.hint}>
                  <button
                    onClick={() => pick(i)}
                    onMouseEnter={() => setSel(n)}
                    className={`flex min-h-11 w-full cursor-pointer items-center gap-3 rounded-lg px-3 text-left text-sm ${n === sel ? 'bg-violet/25' : ''}`}
                  >
                    <i.icon size={16} className="text-lav" />
                    <span className="truncate">{i.label}</span>
                    <span className="ml-auto text-xs text-muted">{i.hint}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
