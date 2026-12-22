import { useEffect, useState } from 'react'
import { AnimatePresence, motion, MotionConfig, useScroll, useSpring } from 'framer-motion'
import { Search, Terminal as TermIcon, Menu, X } from 'lucide-react'
import { nav } from './nav'
import { profile } from './data'
import { useRoute } from './lib'
import Overview from './views/Overview'
import Projects from './views/Projects'
import CaseStudy from './views/CaseStudy'
import Playground from './views/Playground'
import ArchLab from './views/ArchLab'
import Skills from './views/Skills'
import GitHub from './views/GitHub'
import About from './views/About'
import Contact from './views/Contact'
import Palette from './Palette'
import Terminal from './Terminal'
import Bloom from './Bloom'
import Funnel from './Funnel'


function Clock() {
  const [t, setT] = useState(() => new Date())
  useEffect(() => {
    const i = setInterval(() => setT(new Date()), 30000)
    return () => clearInterval(i)
  }, [])
  return (
    <span className="font-mono text-xs text-muted">
      {t.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', timeZone: profile.timezone })} IST
    </span>
  )
}

function Spotlight() {
  const [pos, setPos] = useState<{ x: number; y: number } | null>(null)
  useEffect(() => {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return
    const on = (e: MouseEvent) => setPos({ x: e.clientX, y: e.clientY })
    window.addEventListener('mousemove', on, { passive: true })
    return () => window.removeEventListener('mousemove', on)
  }, [])
  if (!pos) return null
  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-0"
      style={{ background: `radial-gradient(420px circle at ${pos.x}px ${pos.y}px, #792bff14, transparent 70%)` }}
    />
  )
}

export default function App() {
  const route = useRoute()
  const [palette, setPalette] = useState(false)
  const [term, setTerm] = useState(false)
  const [menu, setMenu] = useState(false)
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30 })

  useEffect(() => {
    const on = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setPalette((v) => !v)
      } else if (e.key === '`' && !(e.target instanceof HTMLInputElement) && !(e.target instanceof HTMLTextAreaElement)) {
        e.preventDefault()
        setTerm((v) => !v)
      }
    }
    window.addEventListener('keydown', on)
    return () => window.removeEventListener('keydown', on)
  }, [])

  useEffect(() => {
    window.scrollTo({ top: 0 })
    setMenu(false)
  }, [route.page, route.id])

  const active = route.page

  const view = (() => {
    switch (route.page) {
      case 'projects':
        return route.id ? <CaseStudy id={route.id} /> : <Projects />
      case 'playground': return <Playground />
      case 'architecture': return <ArchLab />
      case 'skills': return <Skills />
      case 'github': return <GitHub />
      case 'about': return <About />
      case 'contact': return <Contact />
      default: return <Overview />
    }
  })()

  const NavList = (
    <nav aria-label="Primary" className="flex flex-col gap-1">
      {nav.map(({ page, label, icon: Icon }) => (
        <a
          key={page}
          href={`#/${page === 'overview' ? '' : page}`}
          aria-current={active === page ? 'page' : undefined}
          className={`flex min-h-11 items-center gap-3 rounded-xl px-3 text-sm transition ${
            active === page ? 'bg-violet/25 text-soft edge-glow' : 'text-muted hover:bg-white/5 hover:text-soft'
          }`}
        >
          <Icon size={18} className={active === page ? 'text-lav' : ''} />
          {label}
        </a>
      ))}
    </nav>
  )

  return (
    <MotionConfig reducedMotion="user">
      <div className="bg-stage min-h-screen">
        {route.page === 'overview' ? <Funnel key="f" /> : <Bloom key="b" />}
        <Spotlight />
        {route.id && (
          <motion.div style={{ scaleX: progress }} className="fixed left-0 right-0 top-0 z-50 h-0.5 origin-left bg-gradient-to-r from-violet via-lav to-cyan" />
        )}

        {/* Desktop sidebar */}
        <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 flex-col border-r border-lav/10 bg-ink/70 p-4 backdrop-blur lg:flex">
          <a href="#/" className="mb-6 block px-2 pt-2">
            <div className="font-display text-3xl font-bold">ST<span className="text-violet">.</span></div>
            <div className="text-xs text-muted">{profile.title}</div>
          </a>
          {NavList}
          <div className="mt-auto space-y-3">
            <button onClick={() => setTerm(true)} className="flex min-h-10 w-full cursor-pointer items-center gap-2 rounded-xl border border-lav/15 px-3 text-sm text-muted hover:text-soft">
              <TermIcon size={16} /> Terminal <kbd className="ml-auto font-mono text-[10px]">`</kbd>
            </button>
            <div className="glass p-3 text-xs">
              <div className="flex items-center gap-2 text-soft">
                <span className="pulse-dot h-2 w-2 rounded-full bg-ok" />
                {profile.status}
              </div>
              <div className="mt-2 flex items-center justify-between text-muted">
                <span>{profile.location}</span>
                <Clock />
              </div>
            </div>
          </div>
        </aside>

        {/* Top bar */}
        <div className="sticky top-0 z-20 flex items-center gap-3 border-b border-lav/10 bg-ink/70 px-4 py-3 backdrop-blur lg:pl-[17rem]">
          <button aria-label="Open menu" onClick={() => setMenu(true)} className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-lav/15 lg:hidden">
            <Menu size={18} />
          </button>
          <a href="#/" className="font-display text-xl font-bold lg:hidden">ST<span className="text-violet">.</span></a>
          <button
            onClick={() => setPalette(true)}
            className="ml-auto flex min-h-10 min-w-0 flex-1 cursor-pointer items-center gap-2 rounded-xl border border-lav/15 bg-white/[0.03] px-3 text-left text-sm text-muted hover:border-lav/40 sm:max-w-xl lg:ml-0"
          >
            <Search size={16} />
            <span className="truncate">Search projects, skills, sections…</span>
            <kbd className="ml-auto hidden font-mono text-[10px] sm:block">Ctrl K</kbd>
          </button>
          <button aria-label="Open terminal" onClick={() => setTerm(true)} className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-lav/15 lg:hidden">
            <TermIcon size={17} />
          </button>
        </div>

        {/* Mobile drawer */}
        <AnimatePresence>
          {menu && (
            <motion.div className="fixed inset-0 z-40 lg:hidden" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <div className="absolute inset-0 bg-black/60" onClick={() => setMenu(false)} />
              <motion.div initial={{ x: -280 }} animate={{ x: 0 }} exit={{ x: -280 }} transition={{ type: 'tween', duration: 0.2 }} className="absolute inset-y-0 left-0 w-72 bg-deep p-4">
                <div className="mb-4 flex items-center justify-between">
                  <div className="font-display text-2xl font-bold">ST<span className="text-violet">.</span></div>
                  <button aria-label="Close menu" onClick={() => setMenu(false)} className="flex h-10 w-10 cursor-pointer items-center justify-center"><X size={18} /></button>
                </div>
                {NavList}
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        <main className="relative z-10 px-4 pb-24 pt-8 sm:px-8 lg:pl-[17rem] lg:pr-8">
          <div className="mx-auto max-w-6xl">
            <AnimatePresence mode="wait">
              <motion.div key={route.page + (route.id ?? '')} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.22 }}>
                {view}
              </motion.div>
            </AnimatePresence>
          </div>
        </main>

        <Palette open={palette} onClose={() => setPalette(false)} />
        <Terminal open={term} onClose={() => setTerm(false)} />
      </div>
    </MotionConfig>
  )
}

