import { useState } from 'react'
import PageBanner from '../components/PageBanner'
import { LockKeyhole, Copy } from 'lucide-react'
import paymentQr from '../assets/gift-sbi-upi-qr.jpg'

export default function OnlineFeePayment() {
  const [copied, setCopied] = useState('')
  const [copyError, setCopyError] = useState('')
  const details = [
    ['Account Name','Gandhi Institute for Technology (GIFT)'],
    ['Account Number','32175072897'],
    ['IFSC Code','SBIN0007187'],
    ['Branch','CHANDAKA IIC'],
  ]
  const copy = async (value, label) => {
    try {
      await navigator.clipboard.writeText(value)
    } catch {
      const textArea = document.createElement('textarea')
      textArea.value = value
      textArea.setAttribute('readonly', '')
      textArea.style.position = 'fixed'
      textArea.style.opacity = '0'
      document.body.appendChild(textArea)
      textArea.select()
      const succeeded = document.execCommand('copy')
      document.body.removeChild(textArea)
      if (!succeeded) {
        setCopyError(`Could not copy ${label.toLowerCase()}. Select and copy the value instead.`)
        return
      }
    }
    setCopyError('')
    setCopied(label)
    setTimeout(() => setCopied(''), 1500)
  }
  return <>
    <PageBanner title="Online Fee Payment"/>
    <section className="py-16">
      <div className="max-w-[1200px] mx-auto px-4 max-w-3xl">
        <div className="border-t-4 border-academic-amber bg-academic-slate p-6 md:p-8">
          <div className="flex items-center gap-2 text-academic-navy font-bold mb-6"><LockKeyhole className="text-academic-amber"/> SBI Bank Transfer Details</div>
          {details.map(([label,value]) => (
            <div key={label} className="grid sm:grid-cols-[180px_1fr_auto] gap-3 items-center p-4 border-b border-slate-200">
              <b className="text-sm text-academic-navy">{label}</b>
              <code className="font-bold text-slate-700">{value}</code>
              <button onClick={() => copy(value,label)} className="px-4 py-2 bg-academic-navy text-white text-xs font-bold inline-flex items-center justify-center gap-1">
                <Copy size={13}/>{copied === label ? 'Copied!' : 'Copy'}
              </button>
            </div>
          ))}
          <p className="text-sm text-slate-600 mt-5">Use the verified beneficiary details when transferring fees and retain the transaction reference for the accounts office.</p>
          {copyError && <p role="status" className="mt-3 text-sm font-semibold text-red-700">{copyError}</p>}
        </div>
        <aside className="mt-6 flex flex-col items-center border border-slate-200 bg-white p-6 text-center">
          <h2 className="heading-serif text-xl font-bold text-academic-navy">Pay by UPI</h2>
          <p className="mt-2 text-sm text-slate-600">Scan the official GIFT SBI UPI QR code.</p>
          <img src={paymentQr} alt="GIFT SBI UPI payment QR code" className="mt-4 w-44 border border-slate-200" loading="lazy"/>
        </aside>
      </div>
    </section>
  </>
}
