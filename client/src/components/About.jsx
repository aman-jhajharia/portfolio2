import useScrollReveal from '../hooks/useScrollReveal'

export default function About() {
  const ref = useScrollReveal()

  return (
    <section id="about" className="py-16 px-8 bg-surface-container-low dark:bg-white/5" ref={ref}>
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
          <div className="md:col-span-4 reveal reveal-delay-1">
            <h2 className="text-4xl font-extrabold tracking-tight text-primary dark:text-white mb-6">
              About the <br />Perspective
            </h2>
            <div className="h-1 w-20 bg-secondary rounded-full mb-8"></div>
            {/* Profile photo */}
            <div className="glass p-3 rounded-3xl shadow-xl w-48 h-48 overflow-hidden">
              <img
                src="/aman-picture.JPG"
                alt="Aman Jhajharia"
                className="w-full h-full object-cover rounded-2xl"
              />
            </div>
          </div>
          <div className="md:col-span-8 space-y-6">
            <p className="text-xl text-on-surface-variant dark:text-slate-300 leading-relaxed reveal reveal-delay-2">
              I am a B.Tech Computer Science student at JK Lakshmipat University, where I merge
              technical rigor with entrepreneurial drive. As the co-founder of Dophera Softwares, a
              same-day delivery logistics startup, I've navigated the complexities of scaling
              real-world solutions while managing branding, design systems, and a team of 10+ interns.
            </p>
            <p className="text-xl text-on-surface-variant dark:text-slate-300 leading-relaxed reveal reveal-delay-3">
              My focus lies at the intersection of robust cybersecurity, intuitive design, and
              scalable architecture. I believe that digital products should not only work flawlessly
              but also provide a tactile, high-end experience for the user.
            </p>
            <div className="flex flex-wrap gap-4 pt-6 reveal reveal-delay-4">
              <div className="flex items-center gap-3 glass px-6 py-4 rounded-2xl shadow-sm border-l-4 border-l-secondary dark:border-l-[#4edea3]">
                <div className="bg-secondary/10 dark:bg-[#4edea3]/10 p-2 rounded-xl text-secondary dark:text-[#4edea3]">
                  <span className="material-symbols-outlined align-middle">school</span>
                </div>
                <div>
                  <div className="text-xs font-bold text-on-surface-variant/70 dark:text-slate-400 uppercase tracking-wider">Status</div>
                  <div className="font-extrabold text-primary dark:text-white">Student & Co-founder</div>
                </div>
              </div>

              <div className="flex items-center gap-3 glass px-6 py-4 rounded-2xl shadow-sm border-l-4 border-l-primary dark:border-l-blue-400">
                <div className="bg-primary/10 dark:bg-blue-400/10 p-2 rounded-xl text-primary dark:text-blue-400">
                  <span className="material-symbols-outlined align-middle">location_on</span>
                </div>
                <div>
                  <div className="text-xs font-bold text-on-surface-variant/70 dark:text-slate-400 uppercase tracking-wider">Location</div>
                  <div className="font-extrabold text-primary dark:text-white">Jaipur, India</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
