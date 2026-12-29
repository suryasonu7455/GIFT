import { useState } from 'react'
import PageBanner from '../components/PageBanner'
import { ArrowRight, CheckCircle2, LoaderCircle } from 'lucide-react'

export default function AdmissionInquiry() {
  const [status, setStatus] = useState('idle')
  const [course, setCourse] = useState('')
  const [toast, setToast] = useState('')
  const [security, setSecurity] = useState({ a: 7, b: 4 })
  const specializations = {
    'Diploma': ['Civil Engineering','Mechanical Engineering','Electrical Engineering'],
    'B.Tech': ['CSE','ECE','EEE','Mechanical','Civil','AI/ML'],
    'BCA': ['Computer Applications'],
    'BBA': ['Management'],
    'MBA': ['IT & Systems Management','Digital Marketing','Agri-Business Management'],
    'MCA': ['Computer Applications'],
    'M.Tech': ['Construction Technology','ESE & Turbo Machinery','Thermal Engineering'],
    'Ph.D': ['Engineering','Management'],
  }

  const submit = event => {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    if (Number(data.get('security')) !== security.a + security.b) {
      setToast('Incorrect security answer. Please try again.')
      return
    }
    setStatus('loading')
    setToast('')
    setTimeout(() => {
      localStorage.setItem('gift-admission-inquiry', JSON.stringify(Object.fromEntries(data)))
      setStatus('success')
      setToast('Your admission inquiry has been submitted.')
      event.currentTarget.reset()
      setCourse('')
      setSecurity({ a: Math.floor(Math.random() * 8) + 2, b: Math.floor(Math.random() * 8) + 2 })
    }, 900)
  }

  return <>
    <PageBanner title="Admission Inquiry" />
    <section className="py-16">
      <div className="max-w-[1200px] mx-auto px-4 max-w-4xl">
        <div className="text-center mb-8">
          <h2 className="section-title text-3xl md:text-4xl">Send Your Inquiry</h2>
          <p className="text-slate-500 mt-5">Our admission counselor will contact you shortly.</p>
        </div>
        {toast && <div className={`mb-5 p-4 rounded text-sm font-bold ${status === 'success' ? 'bg-green-50 text-green-800' : 'bg-red-50 text-red-700'}`}>{toast}</div>}
        {status === 'success' ? (
          <div className="bg-green-50 border border-green-200 p-10 text-center rounded">
            <CheckCircle2 className="mx-auto text-green-600" size={48}/>
            <h3 className="text-2xl font-bold text-green-800 mt-3">Inquiry Submitted Successfully</h3>
            <p className="text-green-700 mt-2">Thank you. GIFT admissions will get in touch with you.</p>
            <button onClick={() => { setStatus('idle'); setToast('') }} className="mt-6 px-5 py-2 bg-academic-navy text-white">Submit another inquiry</button>
          </div>
        ) : (
          <form onSubmit={submit} className="grid md:grid-cols-2 gap-5 bg-academic-slate p-6 md:p-8">
            <label className="text-sm font-bold text-academic-navy">Name<input required name="name" className="mt-2 w-full h-12 px-4 border border-slate-300 bg-white outline-none focus:border-academic-amber"/></label>
            <label className="text-sm font-bold text-academic-navy">Email<input required name="email" type="email" autoComplete="email" className="mt-2 w-full h-12 px-4 border border-slate-300 bg-white outline-none focus:border-academic-amber"/></label>
            <label className="text-sm font-bold text-academic-navy">Phone<input required name="phone" type="tel" inputMode="tel" pattern="[0-9+ -]{10,15}" title="Enter a valid phone number with 10 to 15 characters" autoComplete="tel" className="mt-2 w-full h-12 px-4 border border-slate-300 bg-white outline-none focus:border-academic-amber"/></label>
            <label className="text-sm font-bold text-academic-navy">Course<select required name="course" value={course} onChange={event => setCourse(event.target.value)} className="mt-2 w-full h-12 px-4 border border-slate-300 bg-white"><option value="">Select course</option>{Object.keys(specializations).map(option => <option key={option}>{option}</option>)}</select></label>
            <label className="md:col-span-2 text-sm font-bold text-academic-navy">Specialization<select required name="specialization" disabled={!course} className="mt-2 w-full h-12 px-4 border border-slate-300 bg-white"><option value="">Select specialization</option>{(specializations[course] || []).map(option => <option key={option}>{option}</option>)}</select></label>
            <label className="text-sm font-bold text-academic-navy">Security Check: {security.a} + {security.b} =
              <input required name="security" type="number" className="ml-3 w-24 h-12 px-3 border border-slate-300 bg-white"/>
            </label>
            <label className="text-sm text-slate-700 flex items-start gap-3"><input required name="consent" type="checkbox" className="mt-1"/> I consent to GIFT contacting me about admissions.</label>
            <button type="submit" disabled={status === 'loading'} className="group inline-flex min-h-14 w-full items-center justify-center gap-2 rounded-md bg-gradient-to-r from-[#ffc928] via-[#f5b800] to-[#f59e0b] px-6 font-extrabold tracking-wide text-[#0b2545] shadow-[0_8px_18px_rgba(245,184,0,0.3)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_24px_rgba(245,184,0,0.4)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0b2545] disabled:cursor-not-allowed disabled:opacity-70 md:col-span-2 md:w-auto md:min-w-64 md:justify-self-start">
              {status === 'loading' ? <><LoaderCircle className="animate-spin" size={18}/>Submitting...</> : <>Submit Inquiry <ArrowRight size={18} className="transition-transform group-hover:translate-x-1"/></>}
            </button>
          </form>
        )}
      </div>
    </section>
  </>
}
