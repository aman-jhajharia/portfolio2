import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center text-center p-8 bg-[#09051c] text-white">
      <h1 className="text-9xl font-extrabold text-[#4edea3] mb-4">404</h1>
      <h2 className="text-3xl font-bold mb-6">Page Not Found</h2>
      <p className="text-slate-400 mb-8 max-w-md">
        The page you are looking for doesn't exist or has been moved.
      </p>
      <Link
        to="/"
        className="px-8 py-4 bg-[#4edea3] text-[#09051c] rounded-xl font-bold shadow-xl active:scale-95 transition-all"
      >
        Return Home
      </Link>
    </div>
  )
}
