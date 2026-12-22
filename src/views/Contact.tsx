import { useState, type FormEvent } from 'react'
import { Code2, Copy, Link2, Mail, Send } from 'lucide-react'
import { profile } from '../data'
import { Btn, PageHead, Panel } from '../lib'

const field = 'min-h-11 w-full rounded-xl border border-lav/15 bg-ink/60 px-4 text-sm outline-none focus:border-violet'

export default function Contact() {
  const [copied, setCopied] = useState(false)

  // No backend: the form composes an email in the visitor's own mail app.
  // Nothing claims to have been "sent" — the mail app does the sending.
  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const f = new FormData(e.currentTarget)
    const body = `${f.get('message')}\n\n— ${f.get('name')} (${f.get('email')})`
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(String(f.get('subject')))}&body=${encodeURIComponent(body)}`
  }

  return (
    <div className="space-y-6">
      <PageHead eyebrow="Contact" title="Let’s connect" sub="Message me about roles, projects or collaboration." />

      <div className="grid gap-4 lg:grid-cols-[1fr_1.2fr]">
        <div className="space-y-4">
          <Panel className="p-5">
            <div className="label mb-2">Email</div>
            <div className="flex flex-wrap items-center gap-3">
              <a href={`mailto:${profile.email}`} className="break-all text-lav hover:text-soft">{profile.email}</a>
              <button
                onClick={() => { navigator.clipboard?.writeText(profile.email).then(() => { setCopied(true); setTimeout(() => setCopied(false), 1500) }).catch(() => {}) }}
                className="flex min-h-9 cursor-pointer items-center gap-1.5 rounded-lg border border-lav/20 px-3 text-xs hover:border-lav/50"
              >
                <Copy size={13} /> {copied ? 'Copied' : 'Copy'}
              </button>
            </div>
          </Panel>
          <Panel className="p-5">
            <div className="label mb-3">Elsewhere</div>
            <div className="flex flex-col gap-2">
              <a href={profile.github} target="_blank" rel="noreferrer" className="flex min-h-11 items-center gap-3 rounded-xl border border-lav/10 px-3 text-sm hover:border-lav/40"><Code2 size={17} /> GitHub</a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer" className="flex min-h-11 items-center gap-3 rounded-xl border border-lav/10 px-3 text-sm hover:border-lav/40"><Link2 size={17} /> LinkedIn</a>
            </div>
          </Panel>
          <div aria-hidden className="flex justify-center py-4">
            <div className="relative flex h-28 w-28 items-center justify-center rounded-3xl border border-lav/20 bg-violet/10">
              <Mail size={42} className="text-lav" />
              <span className="pulse-dot absolute -right-1 -top-1 h-3 w-3 rounded-full bg-ok" />
            </div>
          </div>
        </div>

        <Panel className="p-6">
          <form onSubmit={submit} className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block text-sm">Name<input name="name" required autoComplete="name" className={`${field} mt-1`} /></label>
              <label className="block text-sm">Email<input name="email" type="email" required autoComplete="email" className={`${field} mt-1`} /></label>
            </div>
            <label className="block text-sm">Subject<input name="subject" required className={`${field} mt-1`} /></label>
            <label className="block text-sm">Message<textarea name="message" required rows={6} className={`${field} mt-1 py-3`} /></label>
            <Btn><Send size={15} /> Send message</Btn>
            <p className="text-xs text-muted">This opens your email app with the message ready to send to {profile.email}.</p>
          </form>
        </Panel>
      </div>
    </div>
  )
}
