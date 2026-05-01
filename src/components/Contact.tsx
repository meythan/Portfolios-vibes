import { useState } from 'react'

interface ContactProps {
  language: 'en' | 'id'
}

const Contact = ({ language }: ContactProps) => {
  const texts = {
    en: {
      title: "GET IN TOUCH",
      subtitle: "I'm currently open for opportunities, internships, or just a friendly chat.",
      email: "Email",
      discord: "Discord",
      copy: "Copy",
      copied: "Copied!"
    },
    id: {
      title: "HUBUNGI SAYA",
      subtitle: "Saya sedang terbuka untuk kesempatan kerja, magang, atau sekadar mengobrol.",
      email: "Email",
      discord: "Discord",
      copy: "Salin",
      copied: "Tersalin!"
    }
  }

  const t = texts[language]
  const [copied, setCopied] = useState(false)

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <section id="contact" className="py-24 border-t border-[#00ff9f]/30 bg-black/70">
      <div className="max-w-3xl mx-auto px-6 text-center">
        <h2 className="text-5xl mb-6 glow">{t.title}</h2>
        <p className="text-xl mb-12 text-[#00ff9f]/80 max-w-lg mx-auto">
          {t.subtitle}
        </p>

        <div className="space-y-10">
          <div>
            <p className="uppercase tracking-widest text-sm mb-3 opacity-70">{t.email}</p>
            <div className="flex items-center justify-center gap-5 bg-black border border-[#00ff9f]/50 px-8 py-5 rounded">
              <span className="text-xl">heinkelpc@gmail.com</span>
              <button
                onClick={() => copyToClipboard('heinkelpc@gmail.com')}
                className="px-6 py-2 border border-[#00ff9f] hover:bg-[#00ff9f] hover:text-black text-sm transition-all"
              >
                {copied ? t.copied : t.copy}
              </button>
            </div>
          </div>

          <div>
            <p className="uppercase tracking-widest text-sm mb-3 opacity-70">{t.discord}</p>
            <div className="flex items-center justify-center gap-5 bg-black border border-[#00ff9f]/50 px-8 py-5 rounded">
              <span className="text-xl">ye8d</span>
              <button
                onClick={() => copyToClipboard('ye8d')}
                className="px-6 py-2 border border-[#00ff9f] hover:bg-[#00ff9f] hover:text-black text-sm transition-all"
              >
                {copied ? t.copied : t.copy}
              </button>
            </div>
          </div>
        </div>

        <p className="mt-16 text-sm opacity-60">
          Looking forward to connecting with you!
        </p>
      </div>
    </section>
  )
}

export default Contact