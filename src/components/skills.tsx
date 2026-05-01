interface SkillsProps {
  language: 'en' | 'id'
}

const Skills = ({ language }: SkillsProps) => {
  const texts = {
    en: {
      title: "SKILLS",
      networking: "Networking",
      programming: "Programming",
      tools: "Tools & OS",
      soft: "Soft Skills"
    },
    id: {
      title: "KETERAMPILAN",
      networking: "Jaringan",
      programming: "Pemrograman",
      tools: "Tools & Sistem Operasi",
      soft: "Keterampilan Lunak"
    }
  }

  const t = texts[language]

  const skillList = {
    networking: ["Cisco Packet Tracer", "TCP/IP", "Subnetting", "WiFi Configuration", "Network Troubleshooting", "Basic Routing & Switching"],
    programming: ["TypeScript", "JavaScript", "Python", "HTML/CSS", "React Basics", "SQL"],
    tools: ["Windows Server", "Linux (Ubuntu)", "VS Code", "Git", "Wireshark", "MikroTik"],
    soft: ["Problem Solving", "Teamwork", "Fast Learning", "English (Intermediate)", "Creativity (INFP-T)"]
  }

  return (
    <section id="skills" className="py-24 bg-black/50 border-t border-[#00ff9f]/30">
      <div className="max-w-5xl mx-auto px-6">
        <h2 className="text-5xl mb-16 text-center glow">{t.title}</h2>

        <div className="grid md:grid-cols-2 gap-10">
          {Object.entries(skillList).map(([key, skills], index) => (
            <div key={index} className="border border-[#00ff9f]/40 p-8 hover:border-[#00ff9f] transition-colors group">
              <h3 className="text-3xl mb-8 text-[#00ff9f] tracking-widest group-hover:text-white">
                {t[key as keyof typeof t]}
              </h3>
              <ul className="space-y-4 text-lg">
                {skills.map((skill, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span className="text-[#00ff9f] mt-1">▹</span>
                    <span>{skill}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Skills