import { useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/skills'
import Projects from './components/Projects'
import Contact from './components/Contact'

function App() {
  const [language, setLanguage] = useState<'en' | 'id'>('en')

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-[#00ff9f] retro-crt">
      <Navbar language={language} setLanguage={setLanguage} />
      
      <main className="max-w-5xl mx-auto px-6">
        <Hero language={language} />
        <About language={language} />
        <Skills language={language} />
        <Projects language={language} />
        <Contact language={language} />
      </main>
      
      <footer className="py-12 text-center text-sm border-t border-[#00ff9f]/30 mt-20">
        © 2026 Heinkel Satria • Built with retro passion
      </footer>
    </div>
  )
}

export default App