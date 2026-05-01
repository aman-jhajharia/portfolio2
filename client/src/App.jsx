import { useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Stack from './components/Stack'
import Projects from './components/Projects'
import Journey from './components/Journey'
import Benchmarks from './components/Benchmarks'
import Certifications from './components/Certifications'
import Contact from './components/Contact'
import Footer from './components/Footer'
import NotFound from './components/NotFound'

function Home() {
  return (
    <main>
      <Hero />
      <About />
      <Stack />
      <Projects />
      <Journey />
      <Benchmarks />
      <Certifications />
      <Contact />
    </main>
  )
}

export default function App() {
  const [dark, setDark] = useState(false)

  const toggleDark = () => {
    setDark((d) => !d)
    document.documentElement.classList.toggle('dark')
  }

  return (
    <div className="mesh-gradient min-h-screen text-on-surface dark:text-white selection:bg-secondary-container selection:text-on-secondary-container">
      <Navbar dark={dark} toggleDark={toggleDark} />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <Footer />
    </div>
  )
}
