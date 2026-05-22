export default function Hero() {
  return (
    <section
      className="relative min-h-[90vh] flex items-center justify-center text-white"
      style={{
        backgroundImage: `linear-gradient(rgba(0,0,0,0.72), rgba(0,0,0,0.72)), url('https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=1920&q=80')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      <div className="max-w-4xl mx-auto px-4 text-center">
        <p className="text-primary font-semibold text-sm uppercase tracking-widest mb-4">Elétrica Lumens — Limeira/SP</p>
        <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
          Materiais elétricos e soluções técnicas para <span className="text-primary">empresas, obras e condomínios.</span>
        </h1>
        <p className="text-gray-300 text-lg md:text-xl max-w-2xl mx-auto mb-10">
          Produtos de qualidade, atendimento especializado e suporte elétrico para instalações, manutenções e demandas corporativas.
        </p>
        <a
          href="https://wa.me/551934951560"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block bg-primary hover:bg-primary-dark text-white font-bold text-lg px-10 py-4 rounded-lg transition-all duration-200 hover:shadow-lg hover:shadow-primary/40 hover:-translate-y-0.5"
        >
          Solicitar Orçamento
        </a>
      </div>
    </section>
  )
}
