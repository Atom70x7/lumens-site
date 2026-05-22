import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Materiais Elétricos | Elétrica Lumens e Serviços',
}

const blocos = [
  {
    img: 'https://images.unsplash.com/photo-1567427017947-545c5f8d16ad?auto=format&fit=crop&w=800&q=80',
    titulo: 'Fios, Cabos e Disjuntores',
    texto: 'Trabalhamos com fios e cabos das melhores marcas, em diversas bitolas e categorias: cabos flexíveis, rígidos, PP, PPFR e cabos para instalações especiais. Nossa linha de disjuntores inclui modelos mono, bipolar e trifásico em diferentes amperagens, garantindo proteção adequada para cada instalação.',
    imgLeft: true,
  },
  {
    img: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80',
    titulo: 'Quadros de Distribuição e Tomadas',
    texto: 'Distribuímos quadros de distribuição DIN para embutir e sobrepor, adequados para instalações residenciais e comerciais. Contamos também com linha completa de tomadas e interruptores no padrão NBR, com soluções modernas para projetos que exigem design e funcionalidade.',
    imgLeft: false,
  },
]

export default function MateriaisEletricosPage() {
  return (
    <>
      <div className="relative py-24 text-white"
        style={{
          backgroundImage: `linear-gradient(rgba(0,0,0,0.75), rgba(0,0,0,0.75)), url('https://images.unsplash.com/photo-1567427017947-545c5f8d16ad?auto=format&fit=crop&w=1920&q=80')`,
          backgroundSize: 'cover', backgroundPosition: 'center',
        }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Materiais Elétricos</h1>
          <p className="text-gray-300 text-xl max-w-2xl">Fios, cabos, disjuntores, quadros, tomadas e muito mais para sua instalação.</p>
        </div>
      </div>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          {blocos.map((b, i) => (
            <div key={i} className={`grid lg:grid-cols-2 gap-12 items-center ${!b.imgLeft ? 'lg:direction-rtl' : ''}`}>
              <div className={!b.imgLeft ? 'lg:order-2' : ''}>
                <img src={b.img} alt={b.titulo} className="rounded-xl w-full h-64 md:h-80 object-cover shadow-lg"/>
              </div>
              <div className={!b.imgLeft ? 'lg:order-1' : ''}>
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
