'use client'
import { useState } from 'react'

// TODO: substituir pelos logos reais dos fornecedores parceiros
// Formato esperado: { name: string, logo: string (src da imagem) }
const parceiros = Array.from({ length: 8 }, (_, i) => ({ id: i + 1, name: `Logo Parceiro ${i + 1}` }))

export default function Fornecedores() {
  const [page, setPage] = useState(0)
  const perPage = 5
  const maxPage = Math.ceil(parceiros.length / perPage) - 1

  const visible = parceiros.slice(page * perPage, page * perPage + perPage)

  return (
    <section className="py-16 bg-gray-light border-y border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10">
          <h2 className="text-2xl md:text-3xl font-bold text-dark section-title-line">
            Fornecedores Parceiros
          </h2>
        </div>

        <div className="flex items-center gap-4">
          <button
            onClick={() => setPage((p) => Math.max(0, p - 1))}
            disabled={page === 0}
            className="flex-shrink-0 w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center hover:bg-white disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-4 h-4">
              <polyline points="15 18 9 12 15 6"/>
            </svg>
          </button>

          <div className="flex-1 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {visible.map((p) => (
              <div key={p.id} className="bg-white rounded-lg border border-gray-200 h-20 flex items-center justify-center">
                {/* TODO: substituir pelos logos reais dos fornecedores parceiros */}
                <span className="text-gray-400 text-xs font-medium text-center px-2">{p.name}</span>
              </div>
            ))}
          </div>

          <button
            onClick={() => setPage((p) => Math.min(maxPage, p + 1))}
            disabled={page === maxPage}
            className="flex-shrink-0 w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center hover:bg-white disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-4 h-4">
              <polyline points="9 18 15 12 9 6"/>
            </svg>
          </button>
        </div>
      </div>
    </section>
  )
}
