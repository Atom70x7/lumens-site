// TODO: substituir pelos logos e nomes reais das empresas atendidas
const empresas = Array.from({ length: 8 }, (_, i) => ({ id: i + 1 }))

export default function EmpresasAtendidas() {
  return (
    <section className="py-20 bg-[#111111] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-14 text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-white section-title-line-center">
            Empresas que já Atendemos
          </h2>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {empresas.map((e) => (
            <div key={e.id} className="bg-white/5 border border-white/10 rounded-xl h-28 flex flex-col items-center justify-center gap-2 hover:border-primary/40 transition-colors">
              {/* TODO: substituir pelos logos e nomes reais das empresas atendidas */}
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-8 h-8 text-gray-500">
                <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/>
                <polyline points="9 22 9 12 15 12 15 22"/>
              </svg>
              <span className="text-gray-500 text-xs text-center px-2">Empresa Parceira</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
