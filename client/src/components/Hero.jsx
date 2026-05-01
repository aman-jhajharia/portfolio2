import { useState, useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import API_BASE from '../api'

const WORDS = [
  'Co-founder',
  'Product-Minded Developer',
  'Cybersecurity Enthusiast',
  'Design Enthusiast',
  'Startup Builder',
]

function useTypewriter(words, speed = 45, deleteSpeed = 25, pauseMs = 1800, startDelay = 900) {
  const [displayed, setDisplayed] = useState('')
  const [wordIndex, setWordIndex] = useState(0)

  useEffect(() => {
    const word = words[wordIndex]
    let index = 0
    let deleting = false
    let timeout = null

    const tick = () => {
      if (!deleting) {
        index += 1
        setDisplayed(word.slice(0, index))
        if (index >= word.length) {
          timeout = setTimeout(() => {
            deleting = true
            timeout = setTimeout(tick, deleteSpeed)
          }, pauseMs)
          return
        }
      } else {
        index -= 1
        setDisplayed(word.slice(0, index))
        if (index <= 0) {
          setWordIndex((i) => (i + 1) % words.length)
          return
        }
      }
      timeout = setTimeout(tick, deleting ? deleteSpeed : speed)
    }

    timeout = setTimeout(tick, startDelay)
    return () => clearTimeout(timeout)
  }, [wordIndex]) // re-runs each time wordIndex advances

  return { displayed }
}

export default function Hero() {
  const amanPic = '/aman-picture.JPG'
  const { displayed } = useTypewriter(WORDS)
  const [cvOpen, setCvOpen] = useState(false)
  const cvRef = useRef(null)

  // Close dropdown when clicking outside
  useEffect(() => {
    const handler = (e) => {
      if (cvRef.current && !cvRef.current.contains(e.target)) setCvOpen(false)
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-start justify-center px-8 pt-24 pb-20 overflow-hidden"
    >
      {/* Floating ambient orbs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 -right-20 w-96 h-96 bg-secondary/10 rounded-full blur-[120px] animate-orb"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-20 -left-20 w-96 h-96 bg-primary/5 dark:bg-[#4edea3]/5 rounded-full blur-[120px] animate-orb-reverse"
      />

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">

        {/* Left column */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="space-y-8"
        >

          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-2 glass rounded-full text-secondary dark:text-[#4edea3] text-sm font-semibold tracking-wide"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-secondary opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-secondary" />
            </span>
            Available for Strategic Partnerships
          </motion.div>

          {/* Name */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.5 }}
            className="text-6xl md:text-8xl font-extrabold tracking-tight text-primary dark:text-white leading-[1.1]"
          >
            Aman <br />
            <span className="text-secondary dark:text-[#4edea3]">Jhajharia</span>
          </motion.h1>

          {/* Typewriter tagline */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.5 }}
            className="text-xl md:text-2xl text-on-surface-variant dark:text-slate-300 font-medium leading-relaxed max-w-xl min-h-[2em]"
          >
            {displayed}
            <span aria-hidden="true" className="animate-cursor" />
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.5 }}
            className="flex flex-wrap gap-4 pt-4"
          >
            <a
              href="#projects"
              className="px-8 py-4 bg-primary dark:bg-[#4edea3] dark:text-[#09051c] text-on-primary rounded-xl font-bold shadow-xl active:scale-95 transition-all"
            >
              View Projects
            </a>
            <a
              href="#contact"
              className="px-8 py-4 glass text-primary dark:text-white rounded-xl font-bold active:scale-95 transition-all [border-color:#09051c] dark:[border-color:#09051c]"
            >
              Contact
            </a>
            {/* Download CV dropdown */}
            <div ref={cvRef} className="relative">
              <button
                onClick={() => setCvOpen((o) => !o)}
                className="px-8 py-4 flex items-center gap-2 text-on-surface-variant dark:text-slate-400 hover:text-primary dark:hover:text-white transition-colors font-semibold"
              >
                <span className="material-symbols-outlined text-[20px]">download</span>
                Download CV
                <span className="material-symbols-outlined text-[16px]">
                  {cvOpen ? 'expand_less' : 'expand_more'}
                </span>
              </button>

              {cvOpen && (
                <div className="absolute top-full left-0 mt-2 glass rounded-xl overflow-hidden shadow-xl z-50 min-w-[160px]">
                  <a
                    href={`${API_BASE}/api/download/pdf`}
                    onClick={() => setCvOpen(false)}
                    className="flex items-center gap-3 px-5 py-3 text-sm font-semibold text-primary dark:text-white hover:bg-secondary/10 dark:hover:bg-white/10 transition-colors"
                  >
                    <span className="material-symbols-outlined text-[18px] text-secondary dark:text-[#4edea3]">picture_as_pdf</span>
                    PDF
                  </a>
                  <a
                    href={`${API_BASE}/api/download/docx`}
                    onClick={() => setCvOpen(false)}
                    className="flex items-center gap-3 px-5 py-3 text-sm font-semibold text-primary dark:text-white hover:bg-secondary/10 dark:hover:bg-white/10 transition-colors"
                  >
                    <span className="material-symbols-outlined text-[18px] text-secondary dark:text-[#4edea3]">description</span>
                    Word (.docx)
                  </a>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>

        {/* Right column — profile image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut', delay: 0.3 }}
          className="hidden lg:block relative"
        >
          <div className="glass p-4 rounded-[2.5rem] shadow-2xl relative overflow-hidden aspect-square flex items-center justify-center">
            <img
              src={amanPic}
              alt="Aman Jhajharia"
              className="w-full h-full object-cover rounded-[2rem]"
            />
          </div>
        </motion.div>

      </div>
    </section>
  )
}
