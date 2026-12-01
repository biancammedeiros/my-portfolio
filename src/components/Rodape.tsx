/*
  O rodapé não rola junto: `sticky bottom-0` prende ele no fim da janela
  durante a página inteira. Como o <main> tem z-10 e fundo opaco, o rodapé
  fica escondido atrás até a última seção terminar de subir - aí ele aparece
  inteiro, sem precisar de JavaScript nem de medir altura.
*/
export function Rodape() {
  return (
    <footer className="sticky bottom-0 z-0 bg-breu py-8">
      <div className="mx-auto flex w-full max-w-[1180px] flex-wrap items-center justify-between gap-x-10 gap-y-3 px-6 lg:px-7">
        <p className="font-display text-[13.1px] text-linho/60">© 2026 Bianca Maciel Medeiros</p>
        <p className="font-display text-[13.1px] text-linho/60">
          Product Designer · UI/UX + Front-end
        </p>
        <a
          href="#inicio"
          className="font-display text-[13.1px] text-linho/60 transition-colors hover:text-linho"
        >
          Voltar ao topo ↑
        </a>
      </div>
    </footer>
  )
}
