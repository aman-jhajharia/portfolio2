import useScrollReveal from '../hooks/useScrollReveal'

const certifications = [
  {
    title: 'Programming for Everybody (Getting Started with Python)',
    issuer: 'Coursera',
    date: '2023',
    icon: 'code',
    color: 'from-secondary/10 to-transparent',
    link: 'https://coursera.org/share/ec080239c5beafef110317c4e65866ac',
  },
  {
    title: 'The Complete Full-Stack Web Development Bootcamp',
    issuer: 'Udemy',
    date: '2024',
    icon: 'code',
    color: 'from-blue-500/10 to-transparent',
    link: '#',
  },
  {
    title: 'Create Your UI/UX Portfolio with GitHub',
    issuer: 'Coursera',
    date: '2024',
    icon: 'design_services',
    color: 'from-purple-500/10 to-transparent',
    link: 'https://www.udemy.com/certificate/UC-6fdf224d-773a-430d-9b15-6df825fdc868/',
  },
]

const hackathons = [
  {
    title: 'HackJKLU 4.0',
    // desc: 'Mathematical Statistics — All India Rank',
    icon: 'workspace_premium',
  },
  {
    title: 'SIH 2025',
    // desc: 'Architecture & Design Aptitude (2023)',
    icon: 'workspace_premium',
  },
  {
    title: 'Yukti Innovation Challenge 2025',
    // desc: 'Community leadership & outreach programs',
    icon: 'workspace_premium',
  },
  {
    title: 'HackJKLU 5.0',
    // desc: 'Recognized for academic consistency',
    icon: 'workspace_premium',
  },
]

export default function Certifications() {
  const ref = useScrollReveal()

  return (
    <section id="certifications" className="py-16 px-8 bg-surface-container-low dark:bg-white/5" ref={ref}>
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl font-extrabold tracking-tight text-primary dark:text-white mb-4 text-center reveal">
          Certifications &amp; Achievements
        </h2>
        <p className="text-center text-on-surface-variant dark:text-slate-400 mb-16 reveal reveal-delay-1">
          Verified credentials and competitive benchmarks.
        </p>

        {/* Certificates */}
        <h3 className="text-xl font-bold text-primary dark:text-white mb-6 reveal reveal-delay-1">
          Certificates
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {certifications.map((cert, idx) => (
            <div
              key={cert.title}
              className={`glass p-8 rounded-[2rem] flex flex-col justify-between gap-6 reveal reveal-delay-${idx + 1}`}
            >
              <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${cert.color} flex items-center justify-center`}>
                <span className="material-symbols-outlined text-secondary dark:text-[#4edea3] text-3xl">
                  {cert.icon}
                </span>
              </div>
              <div>
                <div className="text-xs font-black uppercase tracking-widest text-secondary dark:text-[#4edea3] mb-2">
                  {cert.issuer} · {cert.date}
                </div>
                <h4 className="text-lg font-bold text-primary dark:text-white mb-4">
                  {cert.title}
                </h4>
                <a
                  href={cert.link}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-bold text-secondary dark:text-[#4edea3] hover:gap-3 transition-all"
                >
                  View Certificate
                  <span className="material-symbols-outlined text-[16px]">open_in_new</span>
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Hackathons & Awards */}
        <h3 className="text-xl font-bold text-primary dark:text-white mb-6 reveal reveal-delay-1">
          Hackathons &amp; Competitions
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {hackathons.map((item, idx) => (
            <div
              key={item.title}
              className={`glass p-6 rounded-2xl flex flex-col gap-4 reveal reveal-delay-${idx + 1}`}
            >
              <span className="material-symbols-outlined text-3xl text-secondary dark:text-[#4edea3]">
                {item.icon}
              </span>
              <div>
                <div className="font-bold text-primary dark:text-white text-sm mb-1">
                  {item.title}
                </div>
                <div className="text-xs text-on-surface-variant dark:text-slate-400">
                  {item.desc}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
