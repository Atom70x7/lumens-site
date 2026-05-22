import Hero from '@/components/Hero'
import SecaoSolucoes from '@/components/SecaoSolucoes'
import PorQueNosEscolher from '@/components/PorQueNosEscolher'
import BannerCTA from '@/components/BannerCTA'
import SobreEmpresa from '@/components/SobreEmpresa'
import Fornecedores from '@/components/Fornecedores'
import EmpresasAtendidas from '@/components/EmpresasAtendidas'

export default function HomePage() {
  return (
    <>
      <Hero />
      <SecaoSolucoes />
      <PorQueNosEscolher />
      <BannerCTA />
      <SobreEmpresa />
      <Fornecedores />
      <EmpresasAtendidas />
    </>
  )
}
