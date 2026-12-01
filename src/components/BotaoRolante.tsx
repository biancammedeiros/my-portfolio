import { m, useReducedMotion } from 'motion/react'

/*
  Botão cujo rótulo rola para cima no hover enquanto uma cópia idêntica entra
  por baixo. São dois spans dentro de uma máscara: o de cima sai, o de baixo
  (que vive em `top: 100%`) ocupa o lugar exato dele. A cópia é escondida de
  leitores de tela - para quem usa leitor, o botão tem um rótulo só.
*/

const SUBIR = { parado: { y: '0%' }, sobre: { y: '-100%' } }

const TEMPO = { duration: 0.42, ease: [0.22, 1, 0.36, 1] as const }

interface BotaoRolanteProps {
  href: string
  /** Texto do botão. String mesmo: ele é duplicado para a rolagem. */
  children: string
  className?: string
  /** Abre em outra aba. */
  externo?: boolean
  /** Desenha a setinha ↗ depois do rótulo. */
  seta?: boolean
  classeSeta?: string
}

export function BotaoRolante({
  href,
  children,
  className = '',
  externo = false,
  seta = false,
  classeSeta = '',
}: BotaoRolanteProps) {
  const semMovimento = useReducedMotion()
  const aba = externo ? { target: '_blank', rel: 'noreferrer' } : {}

  const setinha = seta ? (
    <span className={classeSeta} aria-hidden>
      ↗
    </span>
  ) : null

  if (semMovimento) {
    return (
      <a href={href} {...aba} className={className}>
        {children}
        {setinha}
      </a>
    )
  }

  return (
    <m.a
      href={href}
      {...aba}
      className={className}
      initial="parado"
      whileHover="sobre"
      whileFocus="sobre"
    >
      <span className="rolante">
        <m.span className="rolante__i" variants={SUBIR} transition={TEMPO}>
          {children}
        </m.span>
        <m.span
          className="rolante__i rolante__copia"
          variants={SUBIR}
          transition={TEMPO}
          aria-hidden
        >
          {children}
        </m.span>
      </span>
      {setinha}
    </m.a>
  )
}
