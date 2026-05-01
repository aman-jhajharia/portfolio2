import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import useScrollReveal from '../hooks/useScrollReveal'

const projects = [
  {
    id: 1,
    title: 'ConcertChain',
    description:
      'A blockchain-powered concert ticketing system that eliminates fraud using NFT-based ownership and cryptographic QR verification. Each ticket is minted as an NFT and accessed through a browser-based encrypted wallet, with dynamic QR codes refreshing every 20 seconds. The gate scanner verifies ownership via on-chain validation and ECDSA signatures, preventing duplication, scalping, and resale manipulation.',
    tags: ['Blockchain', 'Solidity', 'Next.js', 'Security', 'Web3'],
    icon: 'lock',
    bg: 'from-secondary/5 to-transparent',
    github: 'https://github.com/aman-jhajharia/ConcertChain',
    live: '#!',
  },
  {
    id: 2,
    title: 'CogniTrack',
    description:
      'A full-stack cognitive computing platform that integrates productivity tracking, financial monitoring, and behavioral analytics into a single system. Built with a structured data pipeline that processes manual inputs and CSV data into real-time insights, along with an AI chatbot that delivers personalized recommendations based on user behavior patterns.',
    tags: ['React', 'Node.js', 'Firebase', 'AI', 'Analytics'],
    icon: 'psychology',
    bg: 'from-blue-500/5 to-transparent',
    github: 'https://github.com/aman-jhajharia/CogniTrackWeb',
    live: '#!',
  },
  {
    id: 3,
    title: 'BaatCheet',
    description:
      'A privacy-first messaging platform with absolute end-to-end encryption using AES-GCM, anonymous login, and a distraction-free interface. Deployed on the Play Store.',
    tags: ['Android', 'React-Native', 'Security', 'Privacy', 'Encryption'],
    icon: 'android',
    bg: 'from-primary/5 to-transparent',
    github: 'https://github.com/aman-jhajharia/BaatCheet',
    live: 'https://play.google.com/store/apps/details?id=roy.ij.baatcheet&pcampaignid=web_share',
  },
]

const technologies = ['All', 'Blockchain', 'AI', 'Security', 'React-Native']

export default function Projects() {
  const ref = useScrollReveal()
  const [activeTech, setActiveTech] = useState('All')

  const filteredProjects = projects.filter((project) =>
    activeTech === 'All' ? true : project.tags.includes(activeTech)
  )

  return (
    <section className="py-16 px-8" id="projects" ref={ref}>
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 reveal">
          <div>
            <h2 className="text-4xl font-extrabold tracking-tight text-primary dark:text-white">
              Selected Works
            </h2>
            <p className="text-on-surface-variant dark:text-slate-400 mt-2">
              Dossier of high-stakes digital environments.
            </p>
          </div>

          {/* Filters */}
          <div className="flex flex-wrap gap-2 mt-6 md:mt-0">
            {technologies.map((tech) => (
              <button
                key={tech}
                onClick={() => setActiveTech(tech)}
                className={`px-5 py-2 rounded-full text-sm font-bold transition-all ${activeTech === tech
                  ? 'bg-secondary dark:bg-[#4edea3] text-on-secondary dark:text-[#09051c] shadow-lg shadow-secondary/20'
                  : 'glass text-on-surface-variant dark:text-slate-300 hover:text-primary dark:hover:text-white'
                  }`}
              >
                {tech}
              </button>
            ))}
          </div>
        </div>

        <motion.div layout className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <AnimatePresence>
            {filteredProjects.map((project) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                key={project.id}
                className="group glass rounded-[2rem] overflow-hidden transition-all hover:-translate-y-2 hover:shadow-2xl"
              >
                <div
                  className={`h-64 bg-gradient-to-br ${project.bg} flex items-center justify-center relative overflow-hidden`}
                >
                  <span className="material-symbols-outlined text-8xl text-on-surface-variant/20 dark:text-white/10">
                    {project.icon}
                  </span>
                  <div className="absolute inset-0 bg-primary/20 dark:bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4">
                    <span className="material-symbols-outlined text-white text-3xl">{project.icon}</span>
                  </div>
                </div>
                <div className="p-8 flex flex-col h-[calc(100%-16rem)]">
                  <h3 className="text-2xl font-bold mb-3 text-primary dark:text-white">{project.title}</h3>
                  <p className="text-on-surface-variant dark:text-slate-300 mb-6 flex-grow">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2 mb-8">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 bg-surface-container-high dark:bg-white/10 rounded-full text-[10px] font-bold tracking-widest uppercase text-primary dark:text-[#4edea3]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <div className="flex items-center gap-4 mt-auto">
                    <a
                      href={project.github}
                      target={project.github === '#!' ? '_self' : '_blank'}
                      rel="noreferrer"
                      className="flex items-center gap-2 text-secondary dark:text-[#4edea3] font-bold hover:text-primary transition-all text-sm bg-secondary/10 px-4 py-2 rounded-xl"
                    >
                      <span className="material-symbols-outlined text-[18px]">code</span>
                      Code
                    </a>
                    <a
                      href={project.live}
                      target={project.live === '#!' ? '_self' : '_blank'}
                      rel="noreferrer"
                      className="flex items-center gap-2 text-primary dark:text-white hover:text-secondary dark:hover:text-[#4edea3] transition-colors font-bold text-sm bg-primary/5 px-4 py-2 rounded-xl"
                    >
                      <span className="material-symbols-outlined text-[18px]">open_in_new</span>
                      Live Demo
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  )
}

