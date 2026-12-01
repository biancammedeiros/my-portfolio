import { cloneElement, isValidElement, type ReactNode } from 'react'
import { m, useReducedMotion } from 'motion/react'

/*
  Revelação por máscara, palavra a palavra.

  Cada palavra vira um retângulo com `overflow: hidden` e, dentro dele, um
  span que começa abaixo da borda e sobe. O recorte é feito pela palavra, não
  pela linha, porque a quebra de linha depende da largura da tela: dividir por
  linha exigiria medir o texto já renderizado e refazer a conta a cada resize.
  Visualmente o resultado é o mesmo, já que as palavras de uma linha sobem em
  sequência.

  A recursão preserva a marcação original - o `<em>` itálico dos títulos
  continua envolvendo as palavras dele, só que agora cada uma mascarada.
*/

const DO_TITULO = {
  visivel: { transition: { staggerChildren: 0.035 } },
}

const DA_PALAVRA = {
  oculto: { y: '115%' },
  visivel: {
    y: '0%',
    transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] as const },
  },
}

function Palavra({ children }: { children: ReactNode }) {
  return (
    <span className="palavra">
      <m.span className="palavra__i" variants={DA_PALAVRA}>
        {children}
      </m.span>
    </span>
  )
}

/** Percorre a árvore trocando cada palavra por uma palavra mascarada. */
function mascarar(no: ReactNode, chave: string): ReactNode {
  if (typeof no === 'string') {
    // O grupo de captura mantém os espaços na saída do split.
    return no.split(/(\s+)/).map((parte, i) =>
      parte === '' || /^\s+$/.test(parte) ? (
        parte
      ) : (
        <Palavra key={`${chave}-${i}`}>{parte}</Palavra>
      ),
    )
  }

  if (Array.isArray(no)) {
    return no.map((filho, i) => mascarar(filho, `${chave}-${i}`))
  }

  if (isValidElement(no)) {
    const { children } = no.props as { children?: ReactNode }
    return cloneElement(no, { key: chave } as never, mascarar(children, `${chave}f`))
  }

  return no
}

interface TextoReveladoProps {
  children: ReactNode
  className?: string
}

export function TextoRevelado({ children, className = '' }: TextoReveladoProps) {
  const semMovimento = useReducedMotion()

  // Quem pediu menos movimento recebe o título parado, sem máscara nenhuma.
  if (semMovimento) return <h2 className={className}>{children}</h2>

  return (
    <m.h2
      className={className}
      variants={DO_TITULO}
      initial="oculto"
      whileInView="visivel"
      viewport={{ once: true, amount: 0.4 }}
    >
      {mascarar(children, 't')}
    </m.h2>
  )
}
