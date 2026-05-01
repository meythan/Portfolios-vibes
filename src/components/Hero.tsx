interface HeroProps { language: 'en' | 'id' }

const Hero = ({ language }: HeroProps) => {
  const texts = {
    en: {
      greeting: "HELLO, I'M",
      name: "HEINKEL SATRIA",
      title: "Fresh Graduate • Computer & Network Engineering",
      subtitle: "INFP-T • Building the future one packet at a time",
      cta: "SEE MY PROJECTS"
    },
    id: {
      greeting: "HALO, SAYA",
      name: "HEINKEL SATRIA",
      title: "Lulusan Baru • Teknik Komputer dan Jaringan",
      subtitle: "INFP-T • Membangun masa depan satu paket demi satu paket",
      cta: "LIHAT PROYEK SAYA"
    }
  }

  const t = texts[language]

  return (
    <section className="min-h-screen flex items-center justify-center crt relative">
      <div className="text-center px-6 max-w-5xl">
        <p className="text-2xl tracking-[3px] mb-2">{t.greeting}</p>
        <h1 className="text-7xl md:text-8xl font-bold mb-6 glow tracking-widest leading-none">
          {t.name}
        </h1>
        <p className="text-3xl mb-8 text-[#00ff9f]/90">{t.title}</p>
        <p className="text-xl max-w-md mx-auto mb-12 opacity-75">{t.subtitle}</p>

        <a 
          href="#projects"
          className="inline-block px-14 py-6 border-2 border-[#00ff9f] text-2xl hover:bg-[#00ff9f] hover:text-black transition-all tracking-widest"
        >
          {t.cta} →
        </a>
      </div>
    </section>
  )
}

export default Hero