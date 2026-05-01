import useScrollReveal from '../hooks/useScrollReveal'

export default function Benchmarks() {
  const ref = useScrollReveal()

  return (
    <section id="benchmarks" className="py-16 px-8" ref={ref}>
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl font-extrabold tracking-tight text-primary dark:text-white mb-16 text-center reveal">
          Benchmarks of Excellence
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* AIR 591 — wide card */}
          <div className="md:col-span-2 glass p-10 rounded-[2.5rem] flex flex-col justify-between h-80 reveal reveal-delay-1">
            <div className="flex justify-between items-start">
              <span className="material-symbols-outlined text-5xl text-secondary dark:text-[#4edea3]">
                stars
              </span>
              <div className="px-4 py-1 bg-primary dark:bg-[#4edea3] text-on-primary dark:text-[#09051c] text-xs font-black tracking-widest rounded-full uppercase">
                National Level
              </div>
            </div>
            <div>
              <h3 className="text-3xl font-extrabold text-primary dark:text-white mb-2">
                AIR 591 — IIT JAM 2024
              </h3>
              <p className="text-on-surface-variant dark:text-slate-300 max-w-md">
                Mathematical Statistics. Demonstrated exceptional proficiency in mathematical and
                logical reasoning at a pan-India competitive level.
              </p>
            </div>
          </div>

          {/* AIR 2028 */}
          <div className="glass p-10 rounded-[2.5rem] flex flex-col justify-between h-80 bg-gradient-to-br from-secondary/5 to-transparent reveal reveal-delay-2">
            <span className="material-symbols-outlined text-5xl text-secondary dark:text-[#4edea3]">
              workspace_premium
            </span>
            <div>
              <h3 className="text-4xl font-black text-primary dark:text-white mb-2">AIR 2028</h3>
              <p className="text-on-surface-variant dark:text-slate-300 font-bold">JEE Mains Paper 2</p>
              <p className="text-sm text-on-surface-variant/80 dark:text-slate-400 mt-2">
                Architecture &amp; Design Aptitude Benchmark. (2023)
              </p>
            </div>
          </div>



        </div>
      </div>
    </section>
  )
}
