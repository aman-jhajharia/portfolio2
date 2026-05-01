export default function Footer() {
  return (
    <footer className="w-full py-12 px-8 border-t border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-[#060312]">
      <div className="flex flex-col md:flex-row justify-between items-center gap-6 max-w-7xl mx-auto">
        <div className="text-lg font-bold text-primary dark:text-white">Aman Jhajharia</div>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          © 2026 Aman Jhajharia. Built for the high-stakes web.
        </p>
        <div className="flex gap-6">
          <a
            href="https://linkedin.com/in/aman-jhajharia"
            target="_blank"
            rel="noreferrer"
            className="text-slate-500 dark:text-slate-400 hover:text-secondary dark:hover:text-[#4edea3] transition-colors opacity-80 hover:opacity-100"
          >
            LinkedIn
          </a>
          <a
            href="https://github.com/aman-jhajharia"
            target="_blank"
            rel="noreferrer"
            className="text-slate-500 dark:text-slate-400 hover:text-secondary dark:hover:text-[#4edea3] transition-colors opacity-80 hover:opacity-100"
          >
            GitHub
          </a>
          <a
            href="mailto:jhajhariaaman18@gmail.com"
            className="text-slate-500 dark:text-slate-400 hover:text-secondary dark:hover:text-[#4edea3] transition-colors opacity-80 hover:opacity-100"
          >
            Email
          </a>
        </div>
      </div>
    </footer>
  )
}
