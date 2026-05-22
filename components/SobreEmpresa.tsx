export default function SobreEmpresa() {
  return (
    <section id="sobre" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Video placeholder */}
          <div className="rounded-xl overflow-hidden aspect-video bg-[#111111] flex flex-col items-center justify-center gap-4 text-white">
            {/* TODO: substituir placeholder pelo embed do YouTube quando disponível */}
            {/* Exemplo: <iframe src="https://www.youtube.com/embed/SEU_VIDEO_ID" allow="autoplay" allowFullScreen className="w-full h-full" /> */}
            <div className="w-16 h-16 rounded-full bg-white/10 border-2 border-white/30 flex items-center justify-center">
              <svg viewBox="0 0 24 24" fill="white" className="w-7 h-7 ml-1">
                <polygon points="5 3 19 12 5 21 5 3"/>
              </svg>
            </div>
            <span className="text-gray-400 text-sm">Vídeo em breve</span>
          </div>

          {/* Text */}
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-dark section-title-line mb-6">
              Sobre a Elétrica Lumens
            </h2>
            <p className="text-dark-gray leading-relaxed mb-4">
              A Elétrica Lumens e Serviços é uma empresa especializada em materiais elétricos e soluções técnicas para o mercado B2B e residencial, sediada em Limeira/SP.
            </p>
            <p className="text-dark-gray leading-relaxed mb-4">
              Com 5 anos de atuação, atendemos construtoras, condomínios, empresas industriais e comerciais fornecendo produtos de qualidade com orientação técnica especializada.
            </p>
            <p className="text-dark-gray leading-relaxed mb-8">
              Nossa loja física está localizada na R. Luís Pântano, 710 — Limeira/SP, com estoque variado e equipe pronta para atender sua demanda com agilidade.
            </p>

            <div className="flex flex-wrap gap-6 mb-8">
              {[
                { value: '5+', label: 'Anos de atuação' },
                { value: '500+', label: 'Projetos atendidos' },
                { value: 'Limeira', label: 'SP — loja física' },
              ].map((stat) => (
                <div key={stat.label}>
                  <div className="text-2xl font-bold text-primary">{stat.value}</div>
                  <div className="text-sm text-dark-gray">{stat.label}</div>
                </div>
              ))}
            </div>

            <a
              href="/contato"
              className="inline-block bg-primary hover:bg-primary-dark text-white font-bold px-8 py-3 rounded-lg transition-colors duration-200"
            >
              Saiba Mais
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
