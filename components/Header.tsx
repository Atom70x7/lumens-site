'use client'
import { useState, useEffect } from 'react'
import Image from 'next/image'
import Link from 'next/link'

const solucoes = [
  { label: 'Materiais Elétricos', href: '/solucoes/materiais-eletricos' },
  { label: 'Iluminação Comercial', href: '/solucoes/iluminacao' },
  { label: 'Serviços Elétricos', href: '/solucoes/servicos-eletricos' },
  { label: 'Infraestrutura Elétrica', href: '/solucoes/infraestrutura' },
]

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [dropdownOpen, setDropdownOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 0)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`fixed top-[32px] left-0 right-0 z-40 transition-shadow duration-300 bg-white ${scrolled ? 'shadow-md' : 'shadow-sm'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-[72px]">
          {/* Logo */}
          <Link href="/" className="flex items-center">
            <Image
              src="/logo_LUMENS.png"
              alt="Elétrica Lumens e Serviços"
              width={160}
              height={48}
              className="object-contain h-12 w-auto"
              priority
            />
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-8">
            <Link href="/#sobre" className="text-dark-gray font-medium text-sm hover:text-primary transition-colors">
              Quem Somos
            </Link>

            {/* Dropdown */}
            <div className="relative" onMouseEnter={() => setDropdownOpen(true)} onMouseLeave={() => setDropdownOpen(false)}>
              <button className="flex items-center gap-1 text-dark-gray font-medium text-sm hover:text-primary transition-colors">
                Soluções
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className={`w-3.5 h-3.5 transition-transform ${dropdownOpen ? 'rotate-180' : ''}`}>
                  <polyline points="6 9 12 15 18 9"/>
                </svg>
              </button>
              {dropdownOpen && (
                <div className="absolute top-full left-1/2 -translate-x-1/2 mt-0 w-56 bg-white border border-gray-100 rounded-xl shadow-xl py-2 z-50">
                  {solucoes.map((s) => (
                    <Link
                      key={s.href}
                      href={s.href}
                      className="block px-4 py-2.5 text-sm text-dark-gray hover:bg-gray-light hover:text-primary transition-colors"
                    >
                      {s.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link href="/produtos" className="text-dark-gray font-medium text-sm hover:text-primary transition-colors">
              Produtos
            </Link>
            <Link href="/contato" className="text-dark-gray font-medium text-sm hover:text-primary transition-colors">
              Contato
            </Link>
          </nav>

          {/* CTA */}
          <div className="hidden lg:block">
            <a
              href="https://wa.me/551934951560"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-primary hover:bg-primary-dark text-white font-bold text-sm px-5 py-3 rounded-lg transition-colors duration-200"
            >
              Solicitar Orçamento
            </a>
          </div>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden p-2 text-dark"
            aria-label="Menu"
          >
            <div className="w-6 space-y-1.5">
              <span className={`block h-0.5 bg-current transition-all duration-300 ${mobileOpen ? 'rotate-45 translate-y-2' : ''}`}></span>
              <span className={`block h-0.5 bg-current transition-all duration-300 ${mobileOpen ? 'opacity-0' : ''}`}></span>
              <span className={`block h-0.5 bg-current transition-all duration-300 ${mobileOpen ? '-rotate-45 -translate-y-2' : ''}`}></span>
            </div>
          </button>
        </div>

        {/* Mobile menu */}
        {mobileOpen && (
          <div className="lg:hidden border-t border-gray-100 py-4 space-y-1">
            <Link href="/#sobre" onClick={() => setMobileOpen(false)} className="block py-2 text-sm font-medium text-dark-gray hover:text-primary">Quem Somos</Link>
            <div className="py-2">
              <span className="text-sm font-bold text-dark-gray">Soluções</span>
              <div className="mt-1 pl-4 space-y-1">
                {solucoes.map((s) => (
                  <Link key={s.href} href={s.href} onClick={() => setMobileOpen(false)} className="block py-1.5 text-sm text-dark-gray hover:text-primary">{s.label}</Link>
                ))}
              </div>
            </div>
            <Link href="/produtos" onClick={() => setMobileOpen(false)} className="block py-2 text-sm font-medium text-dark-gray hover:text-primary">Produtos</Link>
            <Link href="/contato" onClick={() => setMobileOpen(false)} className="block py-2 text-sm font-medium text-dark-gray hover:text-primary">Contato</Link>
            <a href="https://wa.me/551934951560" target="_blank" rel="noopener noreferrer" className="block mt-3 bg-primary text-white text-center font-bold text-sm py-3 rounded-lg">
              Solicitar Orçamento
            </a>
          </div>
        )}
      </div>
    </header>
  )
}
