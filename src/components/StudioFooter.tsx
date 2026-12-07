import { Link } from 'react-router-dom';

const focusRing =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B7E82E] focus-visible:ring-offset-4 focus-visible:ring-offset-[#171714]';

const contactHref = 'mailto:maruk.xyz@gmail.com?subject=Oportunidade%20profissional';

export const StudioFooter = () => (
  <footer className="bg-[#171714] text-[#F3EFE6]">
    <div className="mx-auto flex w-full max-w-[1560px] flex-col gap-8 px-5 pb-8 pt-10 sm:px-8 lg:px-10">
      <div className="flex flex-col gap-8 border-b border-[#F3EFE6]/15 pb-8 sm:flex-row sm:items-end sm:justify-between">
        <Link
          to="/"
          className={`font-display text-[clamp(2.4rem,6vw,5rem)] font-medium leading-none tracking-[-0.055em] ${focusRing}`}
        >
          Maruk<span className="text-[#B7E82E]">.</span>
        </Link>
        <nav aria-label="Navegação do rodapé" className="flex flex-wrap gap-x-7 gap-y-3">
          <Link
            to="/#work"
            className={`group font-mono text-[0.58rem] uppercase tracking-[0.15em] text-[#F3EFE6]/68 transition-colors hover:text-[#F3EFE6] ${focusRing}`}
          >
            <span className="title-highlight">Trabalho</span>
          </Link>
          <Link
            to="/portfolio"
            className={`group font-mono text-[0.58rem] uppercase tracking-[0.15em] text-[#F3EFE6]/68 transition-colors hover:text-[#F3EFE6] ${focusRing}`}
          >
            <span className="title-highlight">Portfólio</span>
          </Link>
          <Link
            to="/playground"
            className={`group font-mono text-[0.58rem] uppercase tracking-[0.15em] text-[#F3EFE6]/68 transition-colors hover:text-[#F3EFE6] ${focusRing}`}
          >
            <span className="title-highlight">Lab 3D</span>
          </Link>
          <a
            href={contactHref}
            className={`group font-mono text-[0.58rem] uppercase tracking-[0.15em] text-[#F3EFE6]/68 transition-colors hover:text-[#F3EFE6] ${focusRing}`}
          >
            <span className="title-highlight">Contato</span>
          </a>
        </nav>
      </div>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="font-mono text-[0.52rem] uppercase tracking-[0.13em] text-[#F3EFE6]/55">
          © 2026 Maruk Studio. Todos os direitos reservados.
        </p>
        <p className="font-mono text-[0.52rem] uppercase tracking-[0.13em] text-[#F3EFE6]/45">
          Design e desenvolvimento · Florianópolis, SC
        </p>
      </div>
    </div>
  </footer>
);
