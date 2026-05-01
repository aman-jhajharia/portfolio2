import { useState } from 'react'
import useScrollReveal from '../hooks/useScrollReveal'
import API_BASE from '../api'

export default function Contact() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    inquiryType: 'Product Development',
    message: '',
  })
  const [status, setStatus] = useState(null)
  const [errorMsg, setErrorMsg] = useState('')

  const handleChange = (e) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus('loading')
    try {
      const res = await fetch(`${API_BASE}/api/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      if (res.ok) {
        setStatus('success')
        setForm({ name: '', email: '', inquiryType: 'Product Development', message: '' })
      } else {
        const data = await res.json().catch(() => ({}))
        const msg = data.errors?.[0]?.msg || data.error || `Server error ${res.status}`
        setErrorMsg(msg)
        setStatus('error')
      }
    } catch (err) {
      setErrorMsg('Cannot reach server — is it running on port 5000?')
      setStatus('error')
    }
  }

  const sectionRef = useScrollReveal()
  const inputClass =
    'w-full px-6 py-4 glass rounded-2xl focus:ring-2 focus:ring-secondary/20 dark:focus:ring-[#4edea3]/20 focus:border-secondary dark:focus:border-[#4edea3] outline-none transition-all placeholder:text-slate-400 dark:placeholder:text-slate-600 bg-transparent text-on-surface dark:text-white'

  return (
    <section className="py-16 px-8 relative overflow-hidden" id="contact" ref={sectionRef}>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full mesh-gradient -z-10 opacity-40"></div>

      <div className="max-w-5xl mx-auto glass p-12 md:p-20 rounded-[3rem] shadow-2xl relative overflow-hidden reveal">
        <div className="absolute -top-10 -right-10 w-40 h-40 bg-secondary/10 dark:bg-[#4edea3]/10 rounded-full blur-3xl"></div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 relative z-10">
          <div>
            <h2 className="text-5xl font-extrabold text-primary dark:text-white mb-6 leading-tight">
              Let's craft the <br />future.
            </h2>
            <p className="text-on-surface-variant dark:text-slate-300 mb-12 text-lg">
              Open for technical consultancy, startup ventures, and design-led development projects.
            </p>
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 glass rounded-2xl flex items-center justify-center text-secondary dark:text-[#4edea3]">
                  <span className="material-symbols-outlined">mail</span>
                </div>
                <span className="font-bold text-primary dark:text-white">jhajhariaaman18@gmail.com</span>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 glass rounded-2xl flex items-center justify-center text-secondary dark:text-[#4edea3]">
                  <span className="material-symbols-outlined">location_on</span>
                </div>
                <span className="font-bold text-primary dark:text-white">Jaipur, India</span>
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <label className="text-xs font-black uppercase tracking-widest text-on-surface-variant/70 dark:text-slate-400 ml-2">
                Full Name
              </label>
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                required
                placeholder="Your Name"
                className={inputClass}
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-black uppercase tracking-widest text-on-surface-variant/70 dark:text-slate-400 ml-2">
                Work Email
              </label>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                required
                placeholder=" Your Email"
                className={inputClass}
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-black uppercase tracking-widest text-on-surface-variant/70 dark:text-slate-400 ml-2">
                Inquiry Type
              </label>
              <select
                name="inquiryType"
                value={form.inquiryType}
                onChange={handleChange}
                className={inputClass}
              >
                <option className="bg-[#09051c] text-white">Product Development</option>
                <option className="bg-[#09051c] text-white">Cybersecurity Audit</option>
                <option className="bg-[#09051c] text-white">Startup Collaboration</option>
                <option className="bg-[#09051c] text-white">General Inquiry</option>
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-xs font-black uppercase tracking-widest text-on-surface-variant/70 dark:text-slate-400 ml-2">
                Message
              </label>
              <textarea
                name="message"
                value={form.message}
                onChange={handleChange}
                required
                rows={4}
                placeholder="Tell me about your project..."
                className={inputClass + ' resize-none'}
              />
            </div>

            {status === 'success' && (
              <p className="text-secondary dark:text-[#4edea3] font-semibold text-sm">
                Message sent! I'll be in touch soon.
              </p>
            )}
            {status === 'error' && (
              <p className="text-error font-semibold text-sm">
                {errorMsg || 'Something went wrong. Please try again.'}
              </p>
            )}

            <button
              type="submit"
              disabled={status === 'loading'}
              className="w-full py-5 bg-primary dark:bg-[#4edea3] text-on-primary dark:text-[#09051c] rounded-2xl font-bold shadow-lg hover:shadow-2xl transition-all active:scale-95 flex items-center justify-center gap-2 disabled:opacity-60"
            >
              {status === 'loading' ? 'Sending…' : 'Initialize Connection'}
              <span className="material-symbols-outlined">send</span>
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}
