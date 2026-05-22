import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Produtos | Elétrica Lumens e Serviços',
  description: 'Catálogo de materiais elétricos por categoria. Solicite orçamento pelo WhatsApp.',
}

const categorias = [
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-10 h-10">
        <path d="M18 8h1a4 4 0 010 8h-1"/>
        <path d="M2 8h16v9a4 4 0 01-4 4H6a4 4 0 01-4-4V8z"/>
        <line x1="6" y1="1" x2="6" y2="4"/>
        <line x1="10" y1="1" x2="10" y2="4"/>
        <line x1="14" y1="1" x2="14" y2="4"/>
      </svg>
    ),
    nome: 'Fios e Cabos',
    desc: 'Cabos flexíveis, rígidos, PPFR, PP, entre outros.',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-10 h-10">
        <rect x="2" y="2" width="20" height="20" rx="2"/>
        <line x1="12" y1="8" x2="12" y2="16"/>
        <line x1="8" y1="12" x2="16" y2="12"/>
      </svg>
    ),
    nome: 'Disjuntores',
    desc: 'Mono, bipolar, trifásico — diversas amperagens.',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-10 h-10">
        <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
        <path d="M7 11V7a5 5 0 0110 0v4"/>
        <circle cx="12" cy="16" r="1" fill="currentColor"/>
      </svg>
    ),
    nome: 'Tomadas e Interruptores',
    desc: 'Linha completa padrão NBR e design moderno.',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-10 h-10">
        <circle cx="12" cy="12" r="5"/>
        <line x1="12" y1="1" x2="12" y2="3"/>
        <line x1="12" y1="21" x2="12" y2="23"/>
        <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/>
        <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/>
        <line x1="1" y1="12" x2="3" y2="12"/>
        <line x1="21" y1="12" x2="23" y2="12"/>
      </svg>
    ),
    nome: 'Iluminação',
    desc: 'Lâmpadas LED, luminárias, painéis e refletores.',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-10 h-10">
        <rect x="2" y="4" width="20" height="16" rx="2"/>
        <line x1="8" y1="4" x2="8" y2="20"/>
        <line x1="16" y1="4" x2="16" y2="20"/>
        <line x1="2" y1="12" x2="22" y2="12"/>
      </svg>
    ),
    nome: 'Quadros de Distribuição',
    desc: 'Quadros DIN, de embutir e de sobrepor.',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-10 h-10">
        <path d="M12 2L2 7l10 5 10-5-10-5z"/>
        <path d="M2 17l10 5 10-5"/>
        <path d="M2 12l10 5 10-5"/>
      </svg>
    ),
    nome: 'Eletrodutos e Conduítes',
    desc: 'Eletrodutos flexíveis, rígidos, canaletas e acessórios.',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-10 h-10">
        <path d="M14.7 6.3a1 1 0 000 1.4l1.6 1.6a1 1 0 001.4 0l3.77-3.77a6 6 0 01-7.94 7.94l-6.91 6.91a2.12 2.12 0 01-3-3l6.91-6.91a6 6 0 017.94-7.94l-3.76 3.76z"/>
      </svg>
    ),
    nome: 'Ferramentas Elétricas',
    desc: 'Multímetros, alicates, chaves, testadores.',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-10 h-10">
        <polyline points="16 18 22 12 16 6"/>
        <polyline points="8 6 2 12 8 18"/>
      </svg>
    ),
    nome: 'Materiais para Instalação',
    desc: 'Buchas, abraçadeiras, fita isolante, terminais.',
  },
]

export default function ProdutosPage() {
  return (
    <>
      {/* Hero */}
      <div
        className="relative py-20 text-white"
        style={{
          backgroundImage: `linear-gradient(rgba(0,0,0,0.75), rgba(0,0,0,0.75)), url('https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1920&q=80')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl md:text-4xl font-bold mb-4">Produtos por Categoria</h1>
          <p className="text-gray-300 text-lg">Materiais elétricos de qualidade para todos os tipos de projetos.</p>
        </div>
      </div>

      {/* Categories */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {categorias.map((cat, i) => (
              <div key={i} className="bg-gray-light rounded-xl p-6 flex flex-col hover:shadow-md transition-shadow">
                <div className="text-primary mb-4">{cat.icon}</div>
                <h3 className="font-bold text-dark text-lg mb-2">{cat.nome}</h3>
                <p className="text-dark-gray text-sm mb-5 flex-1">{cat.desc}</p>
                <a
                  href="https://wa.me/551934951560"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-primary hover:bg-primary-dark text-white font-bold text-sm px-4 py-2.5 rounded-lg text-center transition-colors"
                >
                  Solicitar Orçamento pelo WhatsApp
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
