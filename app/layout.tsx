import type { Metadata } from 'next'
import './globals.css'
import Topbar from '@/components/Topbar'
import Header from '@/components/Header'
import Footer from '@/components/Footer'

export const metadata: Metadata = {
  title: 'Elétrica Lumens e Serviços | Materiais Elétricos em Limeira/SP',
  description: 'Materiais elétricos e soluções técnicas para empresas, obras e condomínios em Limeira/SP. Atendimento especializado e orçamento rápido.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>
        <Topbar />
        <Header />
        <main className="pt-[104px]">{children}</main>
        <Footer />
      </body>
    </html>
  )
}
