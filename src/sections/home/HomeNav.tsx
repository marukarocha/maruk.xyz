import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { HomeContent } from '../../data/homeContent';
import { useLanguage } from '../../i18n/useLanguage';

interface HomeNavProps {
  content: HomeContent;
}

const focusRing =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B7E82E] focus-visible:ring-offset-4 focus-visible:ring-offset-[#F3EFE6]';

export const HomeNav = ({ content }: HomeNavProps) => {
  const [open, setOpen] = useState(false);
  const reduceMotion = useReducedMotion();
  const { language, toggleLanguage } = useLanguage();

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  const links = [
    { label: content.nav.work, href: '#work' },
    { label: content.nav.about, href: '#about' },
    { label: content.nav.contact, href: '#contact' },
  ];

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-[80] border-b border-[#171714]/10 bg-[#F3EFE6]/92 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-[1560px] items-center justify-between px-5 sm:px-8 lg:h-[74px] lg:px-10">
          <Link
            to="/"
            className={`group flex items-baseline gap-2 text-[#171714] ${focusRing}`}
            aria-label={content.nav.home}
          >
            <span className="font-display text-[0.95rem] font-semibold uppercase tracking-[0.24em]">
              Maruk
            </span>
            <span className="inline font-mono text-[0.5rem] uppercase tracking-[0.2em] text-[#171714]/62 sm:text-[0.52rem]">
              studio
            </span>
          </Link>

          <nav aria-label={content.nav.mainNav} className="hidden items-center gap-8 lg:flex">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`group relative py-2 font-mono text-[0.64rem] uppercase tracking-[0.16em] text-[#171714]/74 transition-colors hover:text-[#171714] ${focusRing}`}
              >
                <span className="title-highlight">{link.label}</span>
                <span className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-[#171714] transition-transform duration-300 group-hover:scale-x-100" />
              </a>
            ))}
            <span className="h-4 w-px bg-[#171714]/15" aria-hidden="true" />
            <Link
              to="/portfolio"
              className={`group inline-flex items-center gap-1.5 font-mono text-[0.64rem] uppercase tracking-[0.16em] text-[#171714]/74 transition-colors hover:text-[#171714] ${focusRing}`}
            >
              <span className="title-highlight">{content.nav.portfolio}</span>
              <ArrowUpRight size={12} strokeWidth={1.7} />
            </Link>
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={toggleLanguage}
              aria-label={content.nav.language}
              className={`inline-flex items-center gap-1 rounded-full border border-[#171714]/15 px-2.5 py-1.5 font-mono text-[0.58rem] uppercase tracking-[0.12em] transition-colors hover:border-[#171714]/40 ${focusRing}`}
            >
              <span className={language === 'pt' ? 'text-[#171714]' : 'text-[#171714]/60'}>PT</span>
              <span className="text-[#171714]/20" aria-hidden="true">/</span>
              <span className={language === 'en' ? 'text-[#171714]' : 'text-[#171714]/60'}>EN</span>
            </button>

            <button
              type="button"
              onClick={() => setOpen((value) => !value)}
              aria-label={open ? content.nav.close : content.nav.open}
              aria-expanded={open}
              aria-controls="home-mobile-menu"
              className={`inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#171714]/15 text-[#171714] transition-colors hover:border-[#171714]/40 lg:hidden ${focusRing}`}
            >
              {open ? <X size={18} strokeWidth={1.7} /> : <Menu size={19} strokeWidth={1.7} />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="home-mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label={content.nav.menu}
            initial={reduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.25, ease: 'easeOut' }}
            className="fixed inset-0 z-[70] flex flex-col overflow-y-auto bg-[#F3EFE6] px-5 pb-10 pt-24 lg:hidden"
          >
            <nav aria-label={content.nav.mobileNav} className="mx-auto flex w-full max-w-xl flex-col">
              {links.map((link, index) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  initial={reduceMotion ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: reduceMotion ? 0 : 0.06 * index, duration: 0.3 }}
                  className={`group flex items-baseline justify-between border-b border-[#171714]/12 py-6 ${focusRing}`}
                >
                  <span className="title-highlight font-display text-4xl font-medium tracking-[-0.04em] text-[#171714] sm:text-5xl">
                    {link.label}
                  </span>
                  <span className="font-mono text-[0.62rem] text-[#171714]/60">
                    0{index + 1}
                  </span>
                </motion.a>
              ))}

              <div className="mt-8 grid gap-3">
                <Link
                  to="/portfolio"
                  onClick={() => setOpen(false)}
                  className={`flex items-center justify-between rounded-sm bg-[#171714] px-5 py-4 font-mono text-[0.66rem] uppercase tracking-[0.14em] text-[#F3EFE6] ${focusRing}`}
                >
                  <span className="title-highlight">{content.nav.portfolio}</span>
                  <ArrowUpRight size={14} />
                </Link>
              </div>

              <p className="mt-10 font-mono text-[0.58rem] uppercase tracking-[0.18em] text-[#171714]/60">
                Florianópolis · SC · Brasil
              </p>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
