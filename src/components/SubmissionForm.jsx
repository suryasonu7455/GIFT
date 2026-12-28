import { useState } from 'react'
import { CheckCircle2, LoaderCircle } from 'lucide-react'

export default function SubmissionForm({ title, description, anonymousOption = false }) {
  const [anonymous, setAnonymous] = useState(false)
  const [status, setStatus] = useState('idle')

  const submit = event => {
    event.preventDefault()
    const form = event.currentTarget
    setStatus('loading')
    window.setTimeout(() => {
      form.reset()
      setAnonymous(false)
      setStatus('success')
    }, 650)
  }

  return <section className="mt-10 border border-slate-200 bg-white p-6 md:p-8">
    <h2 className="heading-serif text-2xl font-bold text-academic-navy">{title}</h2>
    <p className="mt-2 text-sm leading-6 text-slate-600">{description}</p>
    {status === 'success' ? <div role="status" className="mt-6 flex items-start gap-3 border border-green-200 bg-green-50 p-5 text-green-800"><CheckCircle2 className="mt-0.5 shrink-0" size={22}/><p className="text-sm leading-6">Your information was accepted by this demo form. No report was sent to or stored on a server.</p></div> : <form onSubmit={submit} className="mt-6 grid gap-4 md:grid-cols-2">
      {anonymousOption && <label className="flex items-center gap-3 text-sm font-semibold text-slate-700 md:col-span-2"><input type="checkbox" checked={anonymous} onChange={event => setAnonymous(event.target.checked)}/>Submit anonymously</label>}
      {!anonymous && <label className="text-sm font-semibold text-slate-700">Name<input required={!anonymous} name="name" autoComplete="name" className="mt-2 h-11 w-full border border-slate-300 px-3 outline-none focus:border-academic-amber"/></label>}
      {!anonymous && <label className="text-sm font-semibold text-slate-700">Email<input required={!anonymous} name="email" type="email" autoComplete="email" className="mt-2 h-11 w-full border border-slate-300 px-3 outline-none focus:border-academic-amber"/></label>}
      <label className="text-sm font-semibold text-slate-700 md:col-span-2">Category<select required name="category" defaultValue="" className="mt-2 h-11 w-full border border-slate-300 bg-white px-3"><option value="" disabled>Select a category</option><option>Academic</option><option>Administration</option><option>Campus services</option><option>Ragging / safety</option><option>Other</option></select></label>
      <label className="text-sm font-semibold text-slate-700 md:col-span-2">Details<textarea required name="details" minLength="10" rows="5" className="mt-2 w-full border border-slate-300 p-3 outline-none focus:border-academic-amber" placeholder="Describe the issue (at least 10 characters)"/></label>
      <button disabled={status === 'loading'} className="inline-flex min-h-11 items-center justify-center gap-2 bg-academic-navy px-5 font-bold text-white disabled:opacity-70 md:col-span-2 md:justify-self-start">{status === 'loading' ? <><LoaderCircle size={17} className="animate-spin"/>Submitting...</> : 'Submit report'}</button>
    </form>}
  </section>
}
