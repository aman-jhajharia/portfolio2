import useScrollReveal from '../hooks/useScrollReveal'

const timeline = [
  {
    icon: 'business_center',
    role: 'Co-founder & CEO',
    period: 'Apr 2025 – Present',
    org: 'Dophera Softwares LLP',
    detail:
      'Building a same-day delivery logistics startup. Managing branding, marketing, operations, HR & product development.',
  },
  {
    icon: 'diversity_3',
    role: 'Consultant',
    period: 'March 2024 – September 2024',
    org: 'The YP Foundation',
    detail:
      'Conducted workshops on gender, sexuality, and social justice for 100+ students across multiple sessions.',
  },
  {
    icon: 'school',
    role: 'B.Tech CSE',
    period: '2023 – Present',
    org: 'JK Lakshmipat University, Jaipur',
    detail: 'Focusing on Full Stack Development, Systems Security, and entrepreneurial application.',
  },
  {
    icon: 'school',
    role: 'Bachelor of Arts',
    period: '2021 – 2024',
    org: 'Pandit Deendayal Upadhyaya Shekhawati University, Sikar',
    detail: 'Major: Economics',
  },
]

export default function Journey() {
  const ref = useScrollReveal()

  return (
    <section className="py-16 px-8 bg-surface-container-low dark:bg-white/5" id="journey" ref={ref}>
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl font-extrabold tracking-tight text-primary dark:text-white mb-16 text-center reveal">
          Professional Journey
        </h2>

        <div className="space-y-12 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-outline-variant/50 dark:before:via-white/20 before:to-transparent">
          {timeline.map((item, idx) => (
            <div
              key={idx}
              className={`relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group reveal reveal-delay-${idx + 1}`}
            >
              <div className="flex items-center justify-center w-10 h-10 rounded-full border border-white/50 dark:border-white/20 bg-surface dark:bg-[#09051c] shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2">
                <span className="material-symbols-outlined text-secondary dark:text-[#4edea3] text-xl">
                  {item.icon}
                </span>
              </div>
              <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] glass p-6 rounded-2xl">
                <div className="flex items-center justify-between space-x-2 mb-1">
                  <div className="font-bold text-primary dark:text-white">{item.role}</div>
                  <time className="font-medium text-secondary dark:text-[#4edea3] text-sm">
                    {item.period}
                  </time>
                </div>
                <div className="text-on-surface-variant dark:text-slate-400 font-medium text-sm mb-2">
                  {item.org}
                </div>
                <div className="text-slate-500 dark:text-slate-400 text-sm">{item.detail}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
