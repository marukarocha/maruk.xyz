import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { HomeContent } from '../../data/homeContent';
import { useReveal } from '../../hooks/useReveal';

interface HomeCreativeWorkProps {
  content: HomeContent;
}

const focusRing =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B7E82E] focus-visible:ring-offset-4 focus-visible:ring-offset-[#0A0A0A]';

const mainReel = {
  id: '816333951',
  title: 'Reel principal',
  url: 'https://vimeo.com/816333951',
};

const videoReels = [
  { id: '801965062', title: 'E-ouv Gov. Federal', url: 'https://vimeo.com/801965062' },
  { id: '802180969', title: 'Gestão de Risco', url: 'https://vimeo.com/802180969' },
  { id: '801951255', title: 'Colaborar Faz a Diferença', url: 'https://vimeo.com/801951255' },
  { id: '880236451', title: 'Web Projects', url: 'https://vimeo.com/880236451' },
  { id: '211000871', title: 'Mobiliário', url: 'https://vimeo.com/211000871' },
];

const creationItems = [
  {
    src: '/port/3d/maquete1.webp',
    title: 'Maquete 01',
    meta: 'Cenário de evento',
  },
  {
    src: '/port/3d/Maquete Laundex1.webp',
    title: 'Laundex',
    meta: 'Maquete 3D',
  },
  {
    src: '/port/3d/devconf.webp',
    title: 'DevConf',
    meta: 'Cenografia 3D',
  },
  {
    src: '/port/3d/monkey.webp',
    title: 'Monkey',
    meta: 'Maquete 3D',
  },
];

export const HomeCreativeWork = ({ content }: HomeCreativeWorkProps) => {
  const revealRef = useReveal<HTMLElement>();
  const [selectedReel, setSelectedReel] = useState(mainReel);

  return (
    <section
      ref={revealRef}
      id="creative"
      aria-labelledby="creative-heading"
      className="bg-[#0A0A0A] py-24 text-[#F3EFE6] sm:py-32 lg:py-40"
    >
      <div className="mx-auto w-full max-w-[1560px] px-5 sm:px-8 lg:px-10">
        <div data-reveal className="border-t border-[#F3EFE6]/18 pt-5">
          <p className="font-mono text-[0.58rem] uppercase tracking-[0.2em] text-[#B7E82E]">
            {content.creative.kicker}
          </p>
          <h2
            id="creative-heading"
            className="mt-6 max-w-4xl font-display text-[clamp(2.7rem,5.2vw,5.7rem)] font-medium leading-[0.92] tracking-[-0.055em]"
          >
            <span className="title-highlight" data-highlight-reveal>
              {content.creative.title}
            </span>
          </h2>
          <p className="mt-6 max-w-xl text-[0.95rem] leading-7 text-[#F3EFE6]/64">
            {content.creative.intro}
          </p>
        </div>

        <div
          data-reveal
          className="mt-12 grid grid-cols-12 gap-x-6 gap-y-10 sm:mt-16 lg:gap-x-8"
        >
          <div className="col-span-12 lg:col-span-7">
            <div className="border border-[#F3EFE6]/15 bg-[#171714]">
              <div className="aspect-video bg-black">
                <iframe
                  key={selectedReel.id}
                  src={`https://player.vimeo.com/video/${selectedReel.id}?title=0&byline=0&portrait=0`}
                  title={selectedReel.title}
                  className="h-full w-full"
                  allow="autoplay; fullscreen; picture-in-picture"
                  allowFullScreen
                />
              </div>
              <div className="flex items-center justify-between gap-4 border-t border-[#F3EFE6]/12 px-4 py-3">
                <span className="font-mono text-[0.55rem] uppercase tracking-[0.18em] text-[#F3EFE6]/55">
                  {selectedReel.title}
                </span>
                <a
                  href={selectedReel.url}
                  target="_blank"
                  rel="noreferrer"
                  className={`group inline-flex items-center gap-1.5 font-mono text-[0.55rem] uppercase tracking-[0.16em] text-[#B7E82E] transition-colors hover:text-[#F3EFE6] ${focusRing}`}
                >
                  <span className="title-highlight">Vimeo</span>
                  <ArrowUpRight size={11} strokeWidth={1.8} />
                </a>
              </div>
            </div>
          </div>

          <div className="col-span-12 lg:col-span-4 lg:col-start-9">
            <p className="font-mono text-[0.52rem] uppercase tracking-[0.2em] text-[#F3EFE6]/55">
              {content.creative.selectionLabel}
            </p>
            <ul className="mt-3 border-t border-[#F3EFE6]/18">
              {videoReels.map((video, index) => {
                const isActive = selectedReel.id === video.id;

                return (
                  <li key={video.id}>
                    <button
                      type="button"
                      aria-pressed={isActive}
                      onClick={() => setSelectedReel(video)}
                      className={`group flex w-full items-center justify-between gap-4 border-b border-[#F3EFE6]/18 py-3.5 text-left text-[0.9rem] transition-colors hover:text-[#F3EFE6] ${focusRing} ${
                        isActive ? 'text-[#B7E82E]' : 'text-[#F3EFE6]/68'
                      }`}
                    >
                      <span className="flex items-center gap-3">
                        <span className="font-mono text-[0.5rem] uppercase tracking-[0.12em] text-[#F3EFE6]/40">
                          0{index + 1}
                        </span>
                        <span className="title-highlight">{video.title}</span>
                      </span>
                      <ArrowUpRight
                        size={13}
                        strokeWidth={1.7}
                        className={`transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 ${
                          isActive ? 'text-[#B7E82E]' : 'text-[#F3EFE6]/35 group-hover:text-[#B7E82E]'
                        }`}
                      />
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        <div
          data-reveal
          className="mt-20 border-t border-[#F3EFE6]/18 pt-6 sm:mt-28"
        >
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-mono text-[0.56rem] uppercase tracking-[0.2em] text-[#B7E82E]">
                {content.creative.creationTitle}
              </p>
              <h3 className="mt-3 max-w-xl font-display text-[clamp(2rem,3.8vw,4rem)] font-medium leading-[0.96] tracking-[-0.05em]">
                <span className="title-highlight" data-highlight-reveal>
                  {content.creative.creationIntro}
                </span>
              </h3>
            </div>
            <Link
              to="/playground"
              className={`group inline-flex items-center gap-2 border-b border-[#F3EFE6]/30 pb-1 font-mono text-[0.58rem] uppercase tracking-[0.14em] text-[#F3EFE6]/70 transition-colors hover:border-[#F3EFE6] hover:text-[#F3EFE6] ${focusRing}`}
            >
              <span className="title-highlight">{content.creative.openLab}</span>
              <ArrowUpRight size={13} strokeWidth={1.8} />
            </Link>
          </div>

          <div className="mt-8 columns-1 gap-6 md:columns-2">
            {creationItems.map((item) => (
              <figure key={item.src} className="mb-6 break-inside-avoid">
                <div className="overflow-hidden border border-[#F3EFE6]/10 bg-[#171714]">
                  <img
                    src={item.src}
                    alt={item.title}
                    loading="lazy"
                    className="block h-auto w-full"
                  />
                </div>
                <figcaption className="mt-3 flex items-baseline justify-between gap-3 border-t border-[#F3EFE6]/18 pt-2">
                  <span className="title-highlight font-display text-xl font-medium tracking-[-0.03em] text-[#F3EFE6]">
                    {item.title}
                  </span>
                  <span className="font-mono text-[0.48rem] uppercase tracking-[0.12em] text-[#F3EFE6]/45">
                    {item.meta}
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>

          <div className="mt-8 flex justify-end">
            <Link
              to="/portfolio"
              className={`group inline-flex items-center gap-2 border-b border-[#F3EFE6]/30 pb-1 font-mono text-[0.58rem] uppercase tracking-[0.14em] text-[#F3EFE6]/70 transition-colors hover:border-[#F3EFE6] hover:text-[#F3EFE6] ${focusRing}`}
            >
              <span className="title-highlight">{content.creative.openPortfolio}</span>
              <ArrowUpRight size={13} strokeWidth={1.8} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};
