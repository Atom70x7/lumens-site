import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Iluminação Comercial | Elétrica Lumens e Serviços',
}

const blocos = [
  {
    img: 'https://images.unsplash.com/photo-1565814329452-e1efa11c5b89?auto=format&fit=crop&w=800&q=80',
    titulo: 'Iluminação Comercial e Predial',
    texto: 'Soluções de iluminação LED para ambientes comerciais, prediais e industriais. Trabalhamos com painéis de embutir, luminárias de sobrepor, trilhos e fitas LED para projetos que unem eficiência energética e qualidade de luz.',
    imgLeft: true,
  },
  {
    img: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80',
    titulo: 'Eficiência Energética com LED',
    texto: 'A tecnologia LED proporciona economia de até 70% no consumo de energia em relação às lâmpadas tradicionais. Orientamos nossos clientes na escolha dos produtos ideais para cada ambiente, garantindo conforto visual e redução de custos operacionais.',
    imgLeft: false,
  },
]

export default function IluminacaoPage() {
  return (
    <>
      <div className="relative py-24 text-white"
        style={{
          backgroundImage: `linear-gradient(rgba(0,0,0,0.75), rgba(0,0,0,0.75)), url('https://images.unsplash.com/photo-1565814329452-e1efa11c5b89?auto=format&fit=crop&w=1920&q=80')`,
          backgroundSize: 'cover', backgroundPosition: 'center',
        }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Iluminação Comercial</h1>
          <p className="text-gray-300 text-xl max-w-2xl">Soluções LED para ambientes comerciais, prediais e industriais com foco em eficiência energética.</p>
        </div>
      </div>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          {blocos.map((b, i) => (
            <div key={i} className="grid lg:grid-cols-2 gap-12 items-center">
              <div className={i % 2 !== 0 ? 'lg:order-2' : ''}>
                <img src={b.img} alt={b.titulo} className="rounded-xl w-full h-64 md:h-80 object-cover shadow-lg"/>
              </div>
              <div className={i % 2 !== 0 ? 'lg:order-1' : ''}>
                <h2 className="text-2xl md:text-3xl font-bold text-dark section-title-line mb-6">{b.titulo}</h2>
                <p className="text-dark-gray leading-relaxed mb-8">{b.texto}</p>
                <a href="https://wa.me/551934951560" target="_blank" rel="noopener noreferrer"
                  className="inline-block bg-primary hover:bg-primary-dark text-white font-bold px-8 py-3 rounded-lg transition-colors">
                  Fale com um especialista
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  )
}
