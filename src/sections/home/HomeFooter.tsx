import { ArrowUp } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { HomeContent } from '../../data/homeContent';

interface HomeFooterProps {
  content: HomeContent;
}

const focusRing =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B7E82E] focus-visible:ring-offset-4 focus-visible:ring-offset-[#171714]';

export const HomeFooter = ({ content }: HomeFooterProps) => (
  <footer className="bg-[#171714] text-[#F3EFE6]">
    <div className="mx-auto w-full max-w-[1560px] px-5 pb-8 pt-10 sm:px-8 lg:px-10">
      <div className="flex flex-col gap-8 border-b border-[#F3EFE6]/15 pb-8 sm:flex-row sm:items-end sm:justify-between">
        <Link
          to="/"
          className={`font-display text-[clamp(2.4rem,6vw,5rem)] font-medium leading-none tracking-[-0.055em] ${focusRing}`}
        >
          Maruk<span className="text-[#B7E82E]">.</span>
        </Link>
        <nav aria-label={content.nav.footerNav} className="flex flex-wrap gap-x-7 gap-y-3">
          <a
            href="#work"
            className={`group font-mono text-[0.58rem] uppercase tracking-[0.15em] text-[#F3EFE6]/68 transition-colors hover:text-[#F3EFE6] ${focusRing}`}
          >
            <span className="title-highlight">{content.nav.work}</span>
          </a>
          <a
            href="#about"
            className={`group font-mono text-[0.58rem] uppercase tracking-[0.15em] text-[#F3EFE6]/68 transition-colors hover:text-[#F3EFE6] ${focusRing}`}
          >
            <span className="title-highlight">{content.nav.about}</span>
          </a>
          <a
            href="#contact"
            className={`group font-mono text-[0.58rem] uppercase tracking-[0.15em] text-[#F3EFE6]/68 transition-colors hover:text-[#F3EFE6] ${focusRing}`}
          >
            <span className="title-highlight">{content.nav.contact}</span>
          </a>
          <Link
            to="/portfolio"
            className={`group font-mono text-[0.58rem] uppercase tracking-[0.15em] text-[#F3EFE6]/68 transition-colors hover:text-[#F3EFE6] ${focusRing}`}
          >
            <span className="title-highlight">{content.nav.portfolio}</span>
          </Link>
          <Link
            to="/playground"
            className={`group font-mono text-[0.58rem] uppercase tracking-[0.15em] text-[#F3EFE6]/68 transition-colors hover:text-[#F3EFE6] ${focusRing}`}
          >
            <span className="title-highlight">{content.nav.lab}</span>
          </Link>
        </nav>
      </div>

      <div className="flex flex-col gap-4 pt-6 sm:flex-row sm:items-center sm:justify-between">
        <p className="font-mono text-[0.52rem] uppercase tracking-[0.13em] text-[#F3EFE6]/60">
          {content.footer.rights}
        </p>
        <p className="font-mono text-[0.52rem] uppercase tracking-[0.13em] text-[#F3EFE6]/55">
          {content.footer.built}
        </p>
        <a
          href="#top"
          className={`group inline-flex items-center gap-2 font-mono text-[0.54rem] uppercase tracking-[0.14em] text-[#F3EFE6]/68 transition-colors hover:text-[#F3EFE6] ${focusRing}`}
        >
          <span className="title-highlight">{content.footer.backToTop}</span>
          <ArrowUp
            size={12}
            strokeWidth={1.8}
            className="transition-transform duration-300 group-hover:-translate-y-0.5"
          />
        </a>
      </div>
    </div>
  </footer>
);
