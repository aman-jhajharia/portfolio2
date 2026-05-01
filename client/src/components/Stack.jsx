import { useState } from 'react'
import useScrollReveal from '../hooks/useScrollReveal'

const categories = [
  {
    icon: 'web',
    title: 'Frontend',
    skills: [
      { name: 'React.js',    level: 90 },
      { name: 'TailwindCSS', level: 92 },
      { name: 'HTML/CSS',    level: 85 },
      { name: 'Framer Motion',level: 70 },
    ],
  },
  {
    icon: 'database',
    title: 'Backend',
    skills: [
      { name: 'Node.js',    level: 85 },
      { name: 'Express.js', level: 83 },
      { name: 'MongoDB',    level: 80 },
      { name: 'REST APIs',  level: 88 },
    ],
  },
  {
    icon: 'terminal',
    title: 'Tools & Technologies',
    skills: [
      { name: 'Git & GitHub', level: 90 },
      { name: 'Figma',        level: 88 },
      { name: 'Docker',       level: 60 },
      { name: 'Postman',      level: 80 },
    ],
  },
]

function SkillBar({ name, level, visible }) {
  const [hovered, setHovered] = useState(false)

  return (
    <div
      className="relative group/skill"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className="flex justify-between items-center mb-1">
        <span className="text-sm font-semibold text-on-surface-variant dark:text-slate-300">
          {name}
        </span>
        <span
          className={`text-xs font-bold text-secondary dark:text-[#4edea3] transition-opacity duration-200 ${
            hovered ? 'opacity-100' : 'opacity-0'
          }`}
        >
          {level}%
        </span>
      </div>
      <div className="h-1.5 w-full bg-surface-container-high dark:bg-white/10 rounded-full overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-secondary to-secondary/60 dark:from-[#4edea3] dark:to-[#4edea3]/60 rounded-full skill-bar-fill"
          style={{
            '--bar-width': `${level}%`,
            animationPlayState: visible ? 'running' : 'paused',
            animationDelay: '0.3s',
          }}
        />
      </div>

      {/* Tooltip */}
      {hovered && (
        <div className="absolute -top-8 left-1/2 -translate-x-1/2 glass px-3 py-1 rounded-lg text-xs font-bold text-primary dark:text-white whitespace-nowrap z-10 pointer-events-none">
          {name} — {level}%
        </div>
      )}
    </div>
  )
}

export default function Stack() {
  const ref = useScrollReveal(0.1)

  return (
    <section className="py-16 px-8" id="stack" ref={ref}>
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl font-extrabold tracking-tight text-primary dark:text-white mb-16 text-center reveal">
          Architectural Stack
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {categories.map((cat, idx) => (
            <div
              key={cat.title}
              className={`glass p-8 rounded-3xl reveal reveal-delay-${idx + 1}`}
            >
              <span className="material-symbols-outlined text-secondary dark:text-[#4edea3] mb-4 text-4xl block">
                {cat.icon}
              </span>
              <h3 className="text-xl font-bold mb-6 text-primary dark:text-white">{cat.title}</h3>
              <div className="space-y-4">
                {cat.skills.map((skill) => (
                  <SkillBar key={skill.name} {...skill} visible={true} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
