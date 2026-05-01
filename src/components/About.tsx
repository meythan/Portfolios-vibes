interface AboutProps { language: 'en' | 'id' }

const About = ({ language }: AboutProps) => {
  const texts = {
    en: {
      title: "ABOUT ME",
      p1: "Fresh high school graduate majoring in Computer and Network Engineering.",
      p2: "As an INFP-T, I love combining creativity with technology to create meaningful digital experiences.",
      p3: "I'm passionate about networking, web development, and learning how systems work under the hood."
    },
    id: {
      title: "TENTANG SAYA",
      p1: "Lulusan SMA jurusan Teknik Komputer dan Jaringan.",
      p2: "Sebagai INFP-T, saya suka menggabungkan kreativitas dengan teknologi untuk menciptakan pengalaman digital yang bermakna.",
      p3: "Saya sangat tertarik dengan jaringan komputer, pengembangan web, dan memahami cara sistem bekerja."
    }
  }

  const t = texts[language]

  return (
    <section id="about" className="py-24 border-t border-[#00ff9f]/30">
      <div className="max-w-4xl mx-auto px-6">
        <h2 className="text-5xl text-center mb-12 glow">{t.title}</h2>
        <div className="space-y-8 text-xl max-w-3xl mx-auto leading-relaxed">
          <p>{t.p1}</p>
          <p>{t.p2}</p>
          <p>{t.p3}</p>
        </div>
      </div>
    </section>
  )
}

export default About