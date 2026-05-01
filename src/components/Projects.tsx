interface ProjectsProps {
  language: 'en' | 'id'
}

const Projects = ({ language }: ProjectsProps) => {
  const texts = {
    en: {
      title: "PROJECTS",
      live: "Live Demo",
      code: "Source Code"
    },
    id: {
      title: "PROYEK",
      live: "Demo Langsung",
      code: "Kode Sumber"
    }
  }

  const t = texts[language]

  const projects = [
    {
      title: "Home Network Monitoring Dashboard",
      desc_en: "Real-time monitoring system for home network traffic and connected devices.",
      desc_id: "Sistem monitoring jaringan rumah secara real-time untuk traffic dan perangkat yang terhubung.",
      tech: "Python • Flask • JavaScript • Chart.js"
    },
    {
      title: "Local File Sharing Web App",
      desc_en: "Simple web-based file sharing tool for local network without internet.",
      desc_id: "Aplikasi berbagi file berbasis web untuk jaringan lokal tanpa internet.",
      tech: "HTML • CSS • Node.js • Express"
    },
    {
      title: "School WiFi Analyzer Tool",
      desc_en: "Tool to analyze WiFi signal strength and channel interference.",
      desc_id: "Alat analisis kekuatan sinyal WiFi dan interferensi channel.",
      tech: "Python • Scapy"
    },
    {
      title: "This Retro Portfolio",
      desc_en: "Retro-styled personal portfolio website with bilingual support.",
      desc_id: "Website portfolio bergaya retro dengan dukungan dua bahasa.",
      tech: "React • TypeScript • Tailwind"
    }
  ]

  return (
    <section id="projects" className="py-24 border-t border-[#00ff9f]/30">
      <div className="max-w-5xl mx-auto px-6">
        <h2 className="text-5xl mb-16 text-center glow">{t.title}</h2>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <div key={index} className="border border-[#00ff9f]/50 p-8 hover:border-[#00ff9f] group transition-all bg-black/30">
              <div className="h-52 bg-[#00ff9f]/5 mb-8 flex items-center justify-center border border-dashed border-[#00ff9f]/30">
                <span className="text-7xl opacity-30">🖥️</span>
              </div>
              
              <h3 className="text-2xl mb-5 group-hover:text-white">{project.title}</h3>
              
              <p className="mb-6 text-[#00ff9f]/80 leading-relaxed">
                {language === 'en' ? project.desc_en : project.desc_id}
              </p>
              
              <p className="text-sm text-[#00ff9f]/60 mb-8">
                {project.tech}
              </p>

              <div className="flex gap-4">
                <button className="px-6 py-3 border border-[#00ff9f]/70 hover:bg-[#00ff9f] hover:text-black transition-all text-sm">
                  {t.code}
                </button>
                <button className="px-6 py-3 bg-[#00ff9f] text-black hover:bg-white transition-all text-sm">
                  {t.live}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects