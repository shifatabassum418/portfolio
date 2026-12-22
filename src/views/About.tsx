import Avatar from '../Avatar'
import { courses, education, experience, profile, type Entry } from '../data'
import { PageHead, Panel, Reveal } from '../lib'
import infotact from '../assets/logo_infotact.png'
import fsa from '../assets/logo_fsa.png'
import istudio from '../assets/logo_istudio.png'
import osmania from '../assets/logo_osmania.png'

const logos = { infotact, fsa, istudio, osmania }

function Group({ title, items }: { title: string; items: Entry[] }) {
  return (
    <section>
      <div className="label mb-3">{title}</div>
      <div className="space-y-3">
        {items.map((e, i) => (
          <Reveal key={e.org + e.role} delay={i * 0.05}>
            <Panel className="flex gap-4 p-4">
              <img src={logos[e.logo]} alt={`${e.org} logo`} width={56} height={56} className="h-14 w-14 shrink-0 rounded-lg object-cover" />
              <div className="min-w-0">
                <h3 className="font-display text-lg font-semibold leading-tight">{e.role}</h3>
                <div className="text-sm text-soft/90">{e.org}</div>
                <div className="mt-0.5 text-xs text-muted">{e.when}</div>
                {e.meta && <div className="text-xs text-muted">{e.meta}</div>}
                {e.text && <p className="mt-2 text-sm text-muted">{e.text}</p>}
              </div>
            </Panel>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

export default function About() {
  return (
    <div className="space-y-8">
      <PageHead eyebrow="About Me" title={profile.name} sub={profile.title} />

      <Panel className="grid items-center gap-6 p-6 md:grid-cols-[1.4fr_1fr]">
        <p className="text-lg leading-relaxed text-soft/90 sm:text-xl">{profile.intro}</p>
        <Avatar className="mx-auto w-full max-w-[260px]" />
      </Panel>

      <div className="grid gap-8 lg:grid-cols-2">
        <Group title="Experience" items={experience} />
        <div className="space-y-8">
          <Group title="Course" items={courses} />
          <Group title="Education" items={education} />
        </div>
      </div>
    </div>
  )
}
