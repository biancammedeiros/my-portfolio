import { LazyMotion, domAnimation } from 'motion/react'

import { Competencias } from './components/Competencias'
import { Contato } from './components/Contato'
import { Experiencia } from './components/Experiencia'
import { FaixaLogos } from './components/FaixaLogos'
import { Hero } from './components/Hero'
import { Nav } from './components/Nav'
import { Processo } from './components/Processo'
import { Projetos } from './components/Projetos'
import { Rodape } from './components/Rodape'
import { Sobre } from './components/Sobre'

export default function App() {
  /*
    LazyMotion + os componentes `m` carregam só o conjunto de recursos que a
    página usa (animação, variantes e os gestos de hover/foco/entrada na
    tela). Importar `motion` direto traria também drag e layout animations,
    que aqui ninguém usa - e dobrariam o peso do bundle.
  */
  return (
    <LazyMotion features={domAnimation} strict>
      <Nav />
      {/*
        `relative z-10` é o que faz o rodapé aparecer por baixo: ele fica
        grudado no fim da janela durante toda a rolagem (ver Rodape.tsx) e o
        conteúdo passa por cima, até sair e descobri-lo no final.
      */}
      <main className="relative z-10">
        <Hero />
        <FaixaLogos />
        <Sobre />
        <Processo />
        <Projetos />
        <Experiencia />
        <Competencias />
        <Contato />
      </main>
      <Rodape />
    </LazyMotion>
  )
}
