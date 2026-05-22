import Link from 'next/link'

const diferenciais = [
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-8 h-8">
        <circle cx="12" cy="8" r="6"/>
        <path d="M15.477 12.89L17 22l-5-3-5 3 1.523-9.11"/>
      </svg>
    ),
    title: '5 Anos de Experiência',
    desc: 'Soluções elétricas com expertise consolidada no mercado de Limeira e região.',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-8 h-8">
        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/>
        <circle cx="12" cy="10" r="3"/>
      </svg>
    ),
    title: 'Loja Física em Limeira/SP',
    desc: 'Atendimento presencial na R. Luís Pântano, 710 — Limeira/SP, com estoque disponível.',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-8 h-8">
        <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/>
        <circle cx="9" cy="7" r="4"/>
        <path d="M23 21v-2a4 4 0 00-3-3.87"/>
        <path d="M16 3.13a4 4 0 010 7.75"/>
      </svg>
    ),
    title: 'Atendimento Técnico Especializado',
    desc: 'Nossa equipe orienta você na escolha correta dos materiais para cada projeto.',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-8 h-8">
        <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z"/>
      </svg>
    ),
    title: 'Orçamento Rápido pelo WhatsApp',
    desc: 'Envie sua lista de materiais e receba resposta ágil pelo WhatsApp.',
  },
]

export default function PorQueNosEscolher() {
  return (
    <section className="py-20 bg-gray-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-14">
          <h2 className="text-3xl md:text-4xl font-bold text-dark section-title-line">
            Por que nos escolher?
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {diferenciais.map((d, i) => (
            <div key={i} className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-md transition-shadow duration-300">
              <div className="text-primary mb-4">{d.icon}</div>
              <h3 className="text-primary font-bold text-lg mb-2">{d.title}</h3>
              <p className="text-dark-gray text-sm leading-relaxed">{d.desc}</p>
            </div>
          ))}

          {/* CTA card */}
          <div className="bg-primary rounded-xl p-6 flex flex-col justify-between">
            <div>
              <h3 className="text-white font-bold text-xl mb-3">Solicite um orçamento agora!</h3>
              <p className="text-white/80 text-sm leading-relaxed">
                Fale com nossa equipe pelo WhatsApp e receba uma resposta rápida e personalizada para sua demanda.
              </p>
            </div>
            <a
              href="https://wa.me/551934951560"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-block bg-white text-primary font-bold text-sm px-6 py-3 rounded-lg text-center hover:bg-gray-50 transition-colors"
            >
              Falar no WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
