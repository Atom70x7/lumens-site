'use client'
import { useState } from 'react'

export default function ContatoPage() {
  const [form, setForm] = useState({
    nome: '', email: '', telefone: '', cnpj: '', empresa: '', mensagem: '',
  })
  const [enviado, setEnviado] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setEnviado(true)
    setTimeout(() => setEnviado(false), 5000)
    setForm({ nome: '', email: '', telefone: '', cnpj: '', empresa: '', mensagem: '' })
  }

  return (
    <div className="min-h-screen">
      <div className="grid lg:grid-cols-2 min-h-[calc(100vh-104px)]">
        {/* Left dark side */}
        <div
          className="relative flex items-center p-10 lg:p-16"
          style={{
            backgroundImage: `linear-gradient(rgba(10,10,10,0.90), rgba(10,10,10,0.90)), url('https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=1200&q=80')`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        >
          <div className="text-white max-w-md">
            <h1 className="text-3xl md:text-4xl font-bold leading-tight mb-6">
              Entre em contato para descobrir como podemos atender sua <span className="text-primary">demanda elétrica.</span>
            </h1>

            <div className="space-y-5 mt-10">
              {[
                { icon: '📞', label: '(19) 3495-1560' },
                { icon: '✉️', label: 'lumensme@gmail.com' },
                { icon: '📍', label: 'R. Luís Pântano, 710 — Limeira/SP' },
                { icon: '🕐', label: 'Seg–Sex 7h30–18h | Sáb 8h–14h' },
              ].map((item) => (
                <div key={item.label} className="flex items-center gap-3 text-gray-300 text-sm">
                  <span>{item.icon}</span>
                  <span>{item.label}</span>
                </div>
              ))}
            </div>

            <div className="mt-10 flex gap-3">
              <a
                href="https://wa.me/551934951560"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#25D366] hover:bg-[#20ba5a] text-white font-bold text-sm px-5 py-3 rounded-lg transition-colors"
              >
                WhatsApp
              </a>
              <a
                href="https://instagram.com/eletricalumens"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white/10 hover:bg-white/20 text-white font-bold text-sm px-5 py-3 rounded-lg transition-colors"
              >
                @eletricalumens
              </a>
              <a
                href="https://maps.google.com/?q=R.+Luís+Pântano,+710+Limeira+SP"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white/10 hover:bg-white/20 text-white font-bold text-sm px-5 py-3 rounded-lg transition-colors"
              >
                Ver no Maps
              </a>
            </div>
          </div>
        </div>

        {/* Right form */}
        <div className="bg-white flex items-center p-8 lg:p-14">
          <div className="w-full max-w-md mx-auto">
            <h2 className="text-2xl font-bold text-dark mb-2">Solicitar Orçamento</h2>
            <p className="text-dark-gray text-sm mb-8">Preencha o formulário e entraremos em contato em breve.</p>

            {enviado && (
              <div className="mb-6 bg-green-50 border border-green-200 text-green-700 rounded-lg px-4 py-3 text-sm font-semibold">
                ✅ Mensagem enviada! Retornaremos em breve.
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-dark uppercase tracking-wide mb-1.5">Nome *</label>
                  <input type="text" required value={form.nome} onChange={e => setForm({...form, nome: e.target.value})}
                    placeholder="Seu nome" className="w-full border border-gray-300 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary"/>
                </div>
                <div>
                  <label className="block text-xs font-bold text-dark uppercase tracking-wide mb-1.5">Telefone *</label>
                  <input type="tel" required value={form.telefone} onChange={e => setForm({...form, telefone: e.target.value})}
                    placeholder="(00) 0 0000-0000" className="w-full border border-gray-300 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary"/>
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold text-dark uppercase tracking-wide mb-1.5">E-mail *</label>
                <input type="email" required value={form.email} onChange={e => setForm({...form, email: e.target.value})}
                  placeholder="seu@email.com" className="w-full border border-gray-300 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary"/>
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-dark uppercase tracking-wide mb-1.5">CNPJ/CPF <span className="font-normal normal-case text-gray-400">(opcional)</span></label>
                  <input type="text" value={form.cnpj} onChange={e => setForm({...form, cnpj: e.target.value})}
                    placeholder="00.000.000/0001-00" className="w-full border border-gray-300 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary"/>
                </div>
                <div>
                  <label className="block text-xs font-bold text-dark uppercase tracking-wide mb-1.5">Empresa <span className="font-normal normal-case text-gray-400">(opcional)</span></label>
                  <input type="text" value={form.empresa} onChange={e => setForm({...form, empresa: e.target.value})}
                    placeholder="Nome da empresa" className="w-full border border-gray-300 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary"/>
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold text-dark uppercase tracking-wide mb-1.5">Mensagem</label>
                <textarea rows={4} value={form.mensagem} onChange={e => setForm({...form, mensagem: e.target.value})}
                  placeholder="Descreva sua necessidade..." className="w-full border border-gray-300 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary resize-none"/>
              </div>
              <button type="submit"
                className="w-full bg-primary hover:bg-primary-dark text-white font-bold py-4 rounded-lg transition-colors text-base">
                Enviar mensagem
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}
