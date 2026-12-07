import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowUpRight,
  Box,
  Expand,
  Github,
  Instagram,
  Mail,
  type LucideIcon,
} from 'lucide-react';
import { useReveal } from '../hooks/useReveal';
import { useHighlightReveal } from '../hooks/useHighlightReveal';
import { caseStudies } from '../data/portfolioCases';
import { experiments } from '../playground/registry';
import { StudioFooter } from '../components/StudioFooter';
import { VideoEmbed } from '../components/VideoEmbed';
import { ImageLightbox, type LightboxImage } from '../components/ImageLightbox';

type FilterId = 'all' | 'case' | 'produto' | 'ecommerce' | 'marca' | 'portal' | 'lab';
type WorkType = 'case' | 'lab';
type WorkVisual = 'screens' | 'page' | 'lab';

type WorkItem = {
  id: string;
  title: string;
  summary: string;
  categoryLabel: string;
  sector: Exclude<FilterId, 'all' | 'case'>;
  type: WorkType;
  period: string;
  status?: string;
  tags: string[];
  href: string;
  thumbnail?: string;
  thumbnailAlt?: string;
  aspect?: string;
  screens?: Array<{ src: string; alt: string }>;
  visual: WorkVisual;
};

const focusRing =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B7E82E] focus-visible:ring-offset-4 focus-visible:ring-offset-[#F3EFE6]';

const statusLabels: Record<string, string> = {
  live: 'Ativo',
  wip: 'Em andamento',
  concept: 'Conceito',
};

const caseSectors: Record<string, WorkItem['sector']> = {
  motodiario: 'produto',
  pedalhe: 'ecommerce',
  unitv: 'portal',
  vertica: 'marca',
};

const caseItems: WorkItem[] = caseStudies.map((project) => {
  const primaryImage = project.gallery[0];
  const isScreen = primaryImage?.kind === 'screen';

  return {
    id: `case-${project.id}`,
    title: project.name,
    summary: project.summary,
    categoryLabel: project.category,
    sector: caseSectors[project.id] ?? 'produto',
    type: 'case',
    period: project.period ?? '2026',
    tags: project.tech.slice(0, 4),
    href: `/portfolio/${project.id}`,
    thumbnail: primaryImage?.src,
    thumbnailAlt: primaryImage?.alt ?? primaryImage?.caption ?? project.name,
    aspect: primaryImage?.previewAspect,
    screens: isScreen
      ? (() => {
          const screenImages = project.gallery.filter((image) => image.kind === 'screen');
          const previewImages = screenImages.slice(1, 3).length
            ? screenImages.slice(1, 3)
            : screenImages.slice(0, 2);

          return previewImages.map((image) => ({
            src: image.src,
            alt: image.alt ?? image.caption ?? project.name,
          }));
        })()
      : undefined,
    visual: isScreen ? 'screens' : 'page',
  };
});

const labItems: WorkItem[] = experiments.map((experiment) => ({
  id: `lab-${experiment.id}`,
  title: experiment.title,
  summary: experiment.description,
  categoryLabel: `Lab 3D · ${statusLabels[experiment.status] ?? experiment.status}`,
  sector: 'lab',
  type: 'lab',
  period: experiment.date.slice(0, 4),
  status: statusLabels[experiment.status] ?? experiment.status,
  tags: experiment.tags.slice(0, 4),
  href: `/playground/${experiment.id}`,
  thumbnail: experiment.thumbnail,
  thumbnailAlt: experiment.title,
  visual: 'lab',
}));

const works: WorkItem[] = [...caseItems, ...labItems];

type ThreeDProject = {
  src: string;
  title: string;
  meta: string;
  alt: string;
};

const threeDProjects: ThreeDProject[] = [
  {
    src: '/port/3d/maquete1.webp',
    title: 'Maquete 01',
    meta: 'Cenário de evento',
    alt: 'Maquete 3D de palco e arena para evento',
  },
  {
    src: '/port/3d/Maquete Laundex1.webp',
    title: 'Laundex',
    meta: 'Maquete 3D',
    alt: 'Maquete 3D da lavanderia Laundex',
  },
  {
    src: '/port/3d/Maquete Laundex2.webp',
    title: 'Laundex — estudo',
    meta: 'Maquete técnica',
    alt: 'Estudo técnico da maquete da lavanderia Laundex',
  },
  {
    src: '/port/3d/devconf.webp',
    title: 'DevConf',
    meta: 'Cenografia 3D',
    alt: 'Cenografia 3D da DevConf',
  },
  {
    src: '/port/3d/monkey.webp',
    title: 'Monkey',
    meta: 'Maquete 3D',
    alt: 'Maquete 3D do Monkey Sports Park',
  },
  {
    src: '/port/3d/pdv.webp',
    title: 'PDV',
    meta: 'Ambiente 3D',
    alt: 'Ambiente 3D de ponto de venda',
  },
  {
    src: '/port/3d/CEnario Valor Carreira2.webp',
    title: 'Valor Carreira',
    meta: 'Cenário 3D',
    alt: 'Cenário 3D do evento Valor Carreira',
  },
];

const mainReel = {
  title: 'Reel principal',
  src: 'https://player.vimeo.com/video/816333951?title=0&byline=0&portrait=0',
  url: 'https://vimeo.com/816333951',
};

const videoReels = [
  { title: 'E-ouv Gov. Federal', url: 'https://vimeo.com/801965062' },
  { title: 'Gestão de Risco', url: 'https://vimeo.com/802180969' },
  { title: 'Colaborar Faz a Diferença', url: 'https://vimeo.com/801951255' },
  { title: 'Web Projects', url: 'https://vimeo.com/880236451' },
  { title: 'Mobiliário', url: 'https://vimeo.com/211000871' },
];

const brands = [
  {
    src: '/marca/vertica-assinatura.svg',
    name: 'Vertica 3D',
    note: 'identidade visual',
    background: '#11161F',
  },
  {
    src: '/marca/pedalhe-logo.png',
    name: 'Pedalhe',
    note: 'identidade visual',
    background: '#0A0A0A',
  },
  {
    src: '/marca/orange_cargo.webp',
    name: 'Orange Cargo',
    note: 'identidade visual',
    background: '#FFFFFF',
  },
  {
    src: '/marca/universipraia.png',
    name: 'Universipraia',
    note: 'identidade visual',
    background: '#FFFFFF',
  },
  {
    src: '/marca/saboreandoporai.jpeg',
    name: 'Saboreando por aí',
    note: 'identidade visual',
    background: '#FFFFFF',
  },
  {
    src: '/marca/eldonita.png',
    name: 'Eldonita',
    note: 'identidade visual',
    background: '#FFFFFF',
  },
];

const socialLinks: Array<{
  name: string;
  meta: string;
  href: string;
  icon: LucideIcon;
  external?: boolean;
}> = [
  {
    name: 'GitHub',
    meta: 'código e projetos',
    href: 'https://github.com/marukarocha/',
    icon: Github,
    external: true,
  },
  {
    name: 'Sketchfab',
    meta: 'estudos 3D',
    href: 'https://sketchfab.com/maruk.xyz',
    icon: Box,
    external: true,
  },
  {
    name: 'Instagram',
    meta: 'processo e bastidores',
    href: 'https://www.instagram.com/maruk.xyz/',
    icon: Instagram,
    external: true,
  },
  {
    name: 'Email',
    meta: 'maruk.xyz@gmail.com',
    href: 'mailto:maruk.xyz@gmail.com',
    icon: Mail,
  },
];

const ArchiveSectionIntro = ({
  kicker,
  title,
  titleId,
  intro,
}: {
  kicker: string;
  title: string;
  titleId: string;
  intro: string;
}) => (
  <div className="border-t border-[#171714]/15 pt-6">
    <p className="font-mono text-[0.56rem] uppercase tracking-[0.2em] text-[#171714]/55">
      {kicker}
    </p>
    <h2
      id={titleId}
      className="mt-6 max-w-4xl font-display text-[clamp(2.3rem,4.2vw,4.5rem)] font-medium leading-[0.94] tracking-[-0.05em]"
    >
      <span className="title-highlight" data-highlight-reveal>{title}</span>
    </h2>
    <p className="mt-5 max-w-xl text-[0.9rem] leading-6 text-[#171714]/58">
      {intro}
    </p>
  </div>
);

const filters: Array<{ id: FilterId; label: string }> = [
  { id: 'all', label: 'Todos' },
  { id: 'case', label: 'Cases' },
  { id: 'produto', label: 'Produto' },
  { id: 'ecommerce', label: 'E-commerce' },
  { id: 'marca', label: 'Marca' },
  { id: 'portal', label: 'Portal' },
  { id: 'lab', label: 'Lab 3D' },
];

const matchesFilter = (item: WorkItem, filter: FilterId) => {
  if (filter === 'all') return true;
  if (filter === 'case' || filter === 'lab') return item.type === filter;
  return item.sector === filter;
};

const PortfolioHeader = () => (
  <header className="fixed inset-x-0 top-0 z-50 border-b border-[#171714]/10 bg-[#F3EFE6]/92 backdrop-blur-md">
    <div className="mx-auto flex h-16 max-w-[1560px] items-center justify-between px-5 sm:px-8 lg:h-[74px] lg:px-10">
      <Link
        to="/"
        className={`flex items-baseline gap-2 text-[#171714] ${focusRing}`}
        aria-label="Maruk Studio — início"
      >
        <span className="font-display text-[0.95rem] font-semibold uppercase tracking-[0.24em]">
          Maruk
        </span>
        <span className="font-mono text-[0.5rem] uppercase tracking-[0.2em] text-[#171714]/62">
          studio
        </span>
      </Link>

      <p className="hidden max-w-[24rem] truncate font-mono text-[0.56rem] uppercase tracking-[0.16em] text-[#171714]/55 md:block">
        Portfólio / Todos os trabalhos
      </p>

      <nav aria-label="Navegação do portfólio" className="flex items-center">
        <span
          aria-current="page"
          className="title-highlight font-mono text-[0.6rem] uppercase tracking-[0.14em] text-[#171714]"
        >
          Portfólio
        </span>
      </nav>
    </div>
  </header>
);

const WorkVisual = ({ work, index }: { work: WorkItem; index: number }) => {
  if (work.visual === 'screens' && work.screens?.length) {
    return (
      <div className="flex items-end justify-center gap-3 overflow-hidden bg-[#E5E0D4] px-4 py-6 sm:gap-5 sm:px-7 sm:py-8">
        {work.screens.map((screen, screenIndex) => (
          <img
            key={screen.src}
            src={screen.src}
            alt={screen.alt}
            loading={index === 0 ? 'eager' : 'lazy'}
            className={`block w-auto max-w-[46%] object-contain shadow-[0_18px_50px_rgba(23,23,20,0.16)] ${
              screenIndex === 0 ? 'h-[280px] sm:h-[380px] lg:h-[430px]' : 'h-[310px] sm:h-[420px] lg:h-[470px]'
            }`}
          />
        ))}
      </div>
    );
  }

  return (
    <div className="overflow-hidden border border-[#171714]/12 bg-[#E5E0D4]">
      <div className="flex h-8 items-center gap-1.5 border-b border-[#171714]/10 bg-[#ECE7DC] px-3">
        <span className="h-1.5 w-1.5 rounded-full bg-[#171714]/20" aria-hidden="true" />
        <span className="h-1.5 w-1.5 rounded-full bg-[#171714]/15" aria-hidden="true" />
        <span className="h-1.5 w-1.5 rounded-full bg-[#171714]/10" aria-hidden="true" />
      </div>
      <div className={`overflow-hidden ${work.aspect ?? (work.visual === 'lab' ? 'aspect-[16/10]' : 'aspect-[4/3]')}`}>
        <img
          src={work.thumbnail}
          alt={work.thumbnailAlt ?? work.title}
          loading={index < 2 ? 'eager' : 'lazy'}
          className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.015] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
        />
      </div>
    </div>
  );
};

const WorkRow = ({ work, index }: { work: WorkItem; index: number }) => {
  const visualFirst = index % 2 === 0;
  const textClass = visualFirst
    ? 'col-span-12 lg:order-2 lg:col-span-5 lg:col-start-8'
    : 'col-span-12 lg:order-1 lg:col-span-6';
  const visualClass = visualFirst
    ? 'col-span-12 lg:order-1 lg:col-span-6'
    : 'col-span-12 lg:order-2 lg:col-span-5 lg:col-start-8';

  return (
    <Link
      to={work.href}
      viewTransition
      className={`group grid grid-cols-12 items-start gap-x-6 gap-y-7 border-t border-[#171714]/15 py-8 sm:py-10 lg:gap-x-8 lg:py-12 ${focusRing}`}
    >
      <div className={`order-1 ${textClass}`}>
        <div className="flex items-center justify-between gap-4 font-mono text-[0.54rem] uppercase tracking-[0.16em] text-[#171714]/55">
          <span>{String(index + 1).padStart(2, '0')}</span>
          <span>{work.type === 'case' ? 'Case' : work.status ?? 'Lab 3D'}</span>
          <span>{work.period}</span>
        </div>

        <h2 className="mt-6 break-words font-display text-[clamp(2.3rem,4.4vw,4.8rem)] font-medium leading-[0.9] tracking-[-0.055em]">
          <span className="title-highlight">{work.title}</span>
        </h2>
        <p className="mt-4 max-w-xl text-[0.98rem] leading-7 text-[#171714]/68">
          {work.summary}
        </p>

        <div className="mt-6 flex flex-wrap gap-2">
          {work.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-[#171714]/15 px-2.5 py-1 font-mono text-[0.5rem] uppercase tracking-[0.12em] text-[#171714]/55"
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="mt-8 flex items-center justify-between gap-4 border-t border-[#171714]/12 pt-4">
          <span className="font-mono text-[0.56rem] uppercase tracking-[0.14em] text-[#171714]/60">
            {work.categoryLabel}
          </span>
          <span className="inline-flex items-center gap-2 font-mono text-[0.58rem] uppercase tracking-[0.14em] text-[#171714]">
            <span className="title-highlight">
              {work.type === 'case' ? 'Abrir case' : 'Abrir experimento'}
            </span>
            <ArrowUpRight
              size={14}
              strokeWidth={1.8}
              className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </span>
        </div>
      </div>

      <div className={`order-2 ${visualClass}`}>
        <WorkVisual work={work} index={index} />
      </div>
    </Link>
  );
};

export const PortfolioIndexPage = () => {
  const [activeFilter, setActiveFilter] = useState<FilterId>('all');
  const [lightbox, setLightbox] = useState<{ images: LightboxImage[]; index: number } | null>(null);
  const revealRef = useReveal<HTMLDivElement>();
  const brandSectionRef = useRef<HTMLElement>(null);
  const brandTrackRef = useRef<HTMLDivElement>(null);
  const brandLockedRef = useRef(false);
  const brandTargetRef = useRef(0);
  const brandFrameRef = useRef(0);
  useHighlightReveal();
  const filteredWorks = works.filter((work) => matchesFilter(work, activeFilter));

  useEffect(() => {
    const section = brandSectionRef.current;
    const track = brandTrackRef.current;
    if (!section || !track) return;

    const animateTrack = () => {
      const distance = brandTargetRef.current - track.scrollLeft;

      if (Math.abs(distance) < 0.5) {
        track.scrollLeft = brandTargetRef.current;
        brandFrameRef.current = 0;
        return;
      }

      track.scrollLeft += distance * 0.16;
      brandFrameRef.current = window.requestAnimationFrame(animateTrack);
    };

    const onWheel = (event: WheelEvent) => {
      if (!window.matchMedia('(min-width: 1024px)').matches) return;
      if (Math.abs(event.deltaX) > Math.abs(event.deltaY)) return;

      const maxScroll = track.scrollWidth - track.clientWidth;
      if (maxScroll <= 0) return;

      const rect = section.getBoundingClientRect();
      const delta = event.deltaMode === 1 ? event.deltaY * 20 : event.deltaY;

      if (rect.bottom <= 0 || rect.top >= window.innerHeight) {
        brandLockedRef.current = false;
        return;
      }

      if (!brandLockedRef.current) {
        const canLockDown = delta > 0 && track.scrollLeft < maxScroll - 1;
        const canLockUp = delta < 0 && track.scrollLeft > 0;
        const sectionReady = rect.top <= 110;

        if (!sectionReady || (!canLockDown && !canLockUp)) return;

        brandLockedRef.current = true;
        brandTargetRef.current = track.scrollLeft;

        window.scrollTo({
          top: window.scrollY + rect.top - 74,
          left: 0,
          behavior: 'auto',
        });
      }

      const atEnd = brandTargetRef.current >= maxScroll - 1;
      const atStart = brandTargetRef.current <= 0;

      if ((delta > 0 && atEnd) || (delta < 0 && atStart)) {
        brandLockedRef.current = false;
        return;
      }

      event.preventDefault();

      brandTargetRef.current = Math.min(
        maxScroll,
        Math.max(0, brandTargetRef.current + delta * 1.1),
      );

      if (!brandFrameRef.current) {
        brandFrameRef.current = window.requestAnimationFrame(animateTrack);
      }
    };

    window.addEventListener('wheel', onWheel, { passive: false });
    return () => {
      window.removeEventListener('wheel', onWheel);
      if (brandFrameRef.current) {
        window.cancelAnimationFrame(brandFrameRef.current);
        brandFrameRef.current = 0;
      }
    };
  }, []);

  const openLightbox = (images: LightboxImage[], index: number) => {
    setLightbox({ images, index });
  };

  useEffect(() => {
    document.title = 'Portfólio | Maruk Studio — Cases e experimentos';
    document.body.style.backgroundColor = '#F3EFE6';

    let metaDescription = document.querySelector('meta[name="description"]');
    if (!metaDescription) {
      metaDescription = document.createElement('meta');
      metaDescription.setAttribute('name', 'description');
      document.head.appendChild(metaDescription);
    }
    metaDescription.setAttribute(
      'content',
      'Portfólio de Maruk Studio: cases em produção, e-commerce, marcas, portais e experimentos 3D. Design e desenvolvimento do briefing ao deploy.',
    );

    return () => {
      document.body.style.backgroundColor = '';
    };
  }, []);

  return (
    <div className="min-h-screen bg-[#F3EFE6] font-sans text-[#171714] antialiased selection:bg-[#B7E82E] selection:text-[#171714]">
      <PortfolioHeader />

      <main ref={revealRef} className="mx-auto w-full max-w-[1560px] px-5 pb-20 pt-24 sm:px-8 sm:pt-28 lg:px-10 lg:pb-28 lg:pt-32">
        <section data-reveal aria-labelledby="portfolio-title">
          <div className="grid grid-cols-12 gap-x-6 gap-y-8 border-b border-[#171714]/15 pb-10 lg:gap-x-8">
            <div className="col-span-12 lg:col-span-8">
              <p className="font-mono text-[0.58rem] uppercase tracking-[0.2em] text-[#171714]/60">
                Portfólio completo · 2026
              </p>
              <h1
                id="portfolio-title"
                className="mt-6 max-w-5xl font-display text-[clamp(3.4rem,8vw,8.2rem)] font-medium leading-[0.86] tracking-[-0.06em]"
              >
                <span className="title-highlight" data-highlight-reveal>Todos os trabalhos.</span>
                <span className="ml-[0.12em] inline-block h-[0.13em] w-[0.13em] bg-[#B7E82E]" aria-hidden="true" />
              </h1>
              <p className="mt-8 max-w-2xl text-[1.05rem] leading-8 text-[#171714]/70 sm:text-[1.15rem]">
                Cases em produção, marcas, portais e experimentos 3D. O que muda é o problema; o
                critério de execução é o mesmo.
              </p>
            </div>

            <div className="col-span-12 flex flex-col justify-end border-t border-[#171714]/15 pt-5 lg:col-span-3 lg:col-start-10">
              <div className="flex items-baseline justify-between gap-4 border-b border-[#171714]/12 py-3">
                <span className="font-display text-3xl font-medium tracking-[-0.04em]">
                  {String(caseItems.length).padStart(2, '0')}
                </span>
                <span className="font-mono text-[0.52rem] uppercase tracking-[0.14em] text-[#171714]/55">
                  cases
                </span>
              </div>
              <div className="flex items-baseline justify-between gap-4 border-b border-[#171714]/12 py-3">
                <span className="font-display text-3xl font-medium tracking-[-0.04em]">
                  {String(labItems.length).padStart(2, '0')}
                </span>
                <span className="font-mono text-[0.52rem] uppercase tracking-[0.14em] text-[#171714]/55">
                  experimentos
                </span>
              </div>
              <div className="flex items-baseline justify-between gap-4 py-3">
                <span className="font-display text-3xl font-medium tracking-[-0.04em]">
                  {String(works.length).padStart(2, '0')}
                </span>
                <span className="font-mono text-[0.52rem] uppercase tracking-[0.14em] text-[#171714]/55">
                  trabalhos
                </span>
              </div>
            </div>
          </div>
        </section>

        <section data-reveal aria-labelledby="archive-title" className="pt-10 sm:pt-14">
          <div className="flex flex-col gap-6 border-b border-[#171714]/15 pb-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <h2
                  id="archive-title"
                  className="font-mono text-[0.56rem] uppercase tracking-[0.2em] text-[#171714]/60"
                >
                  Filtrar por
                </h2>
              </div>
              <p aria-live="polite" className="font-mono text-[0.55rem] uppercase tracking-[0.14em] text-[#171714]/50">
                {filteredWorks.length} {filteredWorks.length === 1 ? 'trabalho' : 'trabalhos'}
              </p>
            </div>

            <div
              role="group"
              aria-label="Filtrar trabalhos por disciplina"
              className="flex flex-wrap gap-2"
            >
              {filters.map((filter) => {
                const count = works.filter((work) => matchesFilter(work, filter.id)).length;
                const active = activeFilter === filter.id;

                return (
                  <button
                    key={filter.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setActiveFilter(filter.id)}
                    className={`inline-flex items-center gap-2 border px-3 py-2 font-mono text-[0.55rem] uppercase tracking-[0.13em] transition-colors ${focusRing} ${
                      active
                        ? 'border-[#171714] bg-[#171714] text-[#F3EFE6]'
                        : 'border-[#171714]/18 text-[#171714]/60 hover:border-[#171714]/45 hover:text-[#171714]'
                    }`}
                  >
                    {filter.label}
                    <span className={active ? 'text-[#B7E82E]' : 'text-[#171714]/38'}>{count}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div id="works-list" className="mt-2">
            {filteredWorks.length ? (
              filteredWorks.map((work, index) => <WorkRow key={work.id} work={work} index={index} />)
            ) : (
              <div className="border-t border-[#171714]/15 py-16 text-center">
                <p className="text-[1rem] leading-7 text-[#171714]/65">
                  Nenhum trabalho nesta categoria.
                </p>
                <button
                  type="button"
                  onClick={() => setActiveFilter('all')}
                  className={`mt-5 border-b border-[#171714]/30 pb-1 font-mono text-[0.58rem] uppercase tracking-[0.14em] transition-colors hover:border-[#171714] ${focusRing}`}
                >
                  Mostrar todos
                </button>
              </div>
            )}
          </div>
        </section>

        <section data-reveal aria-labelledby="3d-title" className="mt-20 sm:mt-28">
          <ArchiveSectionIntro
            kicker="3D"
            title="Maquetes, cenários e ambientes."
            titleId="3d-title"
            intro="Projetos de espaço, evento e produto com imagem completa para leitura."
          />
          <div className="mt-10 columns-1 gap-6 md:columns-2">
            {threeDProjects.map((item, index) => (
              <figure key={item.src} className="mb-6 break-inside-avoid">
                <button
                  type="button"
                  aria-label={`Ampliar ${item.title}`}
                  onClick={() =>
                    openLightbox(
                      threeDProjects.map((project) => ({ src: project.src, caption: project.title })),
                      index,
                    )
                  }
                  className={`group relative block w-full overflow-hidden border border-[#171714]/12 bg-[#E5E0D4] ${focusRing}`}
                >
                  <img
                    src={item.src}
                    alt={item.alt}
                    loading="lazy"
                    className="block h-auto w-full transition-transform duration-700 ease-out group-hover:scale-[1.01] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                  />
                  <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 border border-[#F3EFE6]/35 bg-[#171714]/75 px-2.5 py-1.5 font-mono text-[0.47rem] uppercase tracking-[0.12em] text-[#F3EFE6]/80 backdrop-blur">
                    <Expand size={10} strokeWidth={1.8} />
                    Ampliar
                  </span>
                </button>
                <figcaption className="mt-3 flex items-baseline justify-between gap-3 border-t border-[#171714]/15 pt-2">
                  <span
                    className="title-highlight font-display text-xl font-medium tracking-[-0.03em] text-[#171714]"
                    data-highlight-reveal
                  >
                    {item.title}
                  </span>
                  <span className="font-mono text-[0.5rem] uppercase tracking-[0.13em] text-[#171714]/45">
                    {item.meta}
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section data-reveal aria-labelledby="video-title" className="mt-20 sm:mt-28">
          <ArchiveSectionIntro
            kicker="Vídeo"
            title="Motion e direção."
            titleId="video-title"
            intro="Reel principal e uma seleção de trabalhos em motion, edição e arte."
          />
          <div className="mt-10 grid gap-8 lg:grid-cols-[1.5fr_1fr]">
            <div className="border border-[#171714]/12 bg-[#171714]">
              <VideoEmbed src={mainReel.src} title={mainReel.title} label={mainReel.title} />
              <div className="flex items-center justify-between border-t border-[#F3EFE6]/12 px-4 py-3">
                <span className="font-mono text-[0.55rem] uppercase tracking-[0.18em] text-[#F3EFE6]/55">
                  {mainReel.title}
                </span>
                <a
                  href={mainReel.url}
                  target="_blank"
                  rel="noreferrer"
                  className={`inline-flex items-center gap-1.5 font-mono text-[0.55rem] uppercase tracking-[0.16em] text-[#B7E82E] transition-colors hover:text-[#F3EFE6] ${focusRing}`}
                >
                  Vimeo
                  <ArrowUpRight size={11} strokeWidth={1.8} />
                </a>
              </div>
            </div>

            <div>
              <p className="font-mono text-[0.52rem] uppercase tracking-[0.2em] text-[#171714]/45">
                Seleção
              </p>
              <ul className="mt-3 border-t border-[#171714]/15">
                {videoReels.map((video, index) => (
                  <li key={video.url}>
                    <a
                      href={video.url}
                      target="_blank"
                      rel="noreferrer"
                      className={`group flex items-center justify-between gap-4 border-b border-[#171714]/15 py-3.5 text-[0.9rem] text-[#171714]/68 transition-colors hover:text-[#171714] ${focusRing}`}
                    >
                      <span className="flex items-center gap-3">
                        <span className="font-mono text-[0.5rem] uppercase tracking-[0.12em] text-[#171714]/40">
                          0{index + 1}
                        </span>
                        <span className="title-highlight">{video.title}</span>
                      </span>
                      <ArrowUpRight
                        size={13}
                        strokeWidth={1.7}
                        className="text-[#171714]/35 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#171714]"
                      />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section
          ref={brandSectionRef}
          aria-labelledby="branding-title"
          className="mt-20 sm:mt-28"
        >
          <ArchiveSectionIntro
            kicker="Branding"
            title="Marcas e identidades."
            titleId="branding-title"
            intro="Identidade visual e direção de marca em projetos próprios e de clientes."
          />
          <div
            ref={brandTrackRef}
            className="brand-slider mt-10 flex gap-5 overflow-x-auto overscroll-x-contain pb-4"
            aria-label="Marcas e identidades — arraste para o lado"
          >
            {brands.map((brand) => (
              <figure
                key={brand.src}
                className="group w-[250px] shrink-0 snap-start sm:w-[300px] lg:w-[350px]"
              >
                <div
                  className="relative flex aspect-[4/3] items-center justify-center overflow-hidden p-7 sm:p-9"
                  style={{ backgroundColor: brand.background }}
                >
                  <img
                    src={brand.src}
                    alt={brand.name}
                    loading="lazy"
                    className="h-full w-full object-contain transition-transform duration-500 ease-out group-hover:scale-[1.16] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-[#B7E82E] transition-transform duration-500 ease-out group-hover:scale-x-100 motion-reduce:transition-none"
                  />
                </div>
                <figcaption className="mt-3 border-t border-[#171714]/15 pt-2">
                  <span className="title-highlight inline-block text-[0.9rem] text-[#171714]/72">
                    {brand.name}
                  </span>
                  <span className="mt-1 block font-mono text-[0.48rem] uppercase tracking-[0.12em] text-[#171714]/45">
                    {brand.note}
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section data-reveal aria-labelledby="redes-title" className="mt-20 sm:mt-28">
          <ArchiveSectionIntro
            kicker="Redes"
            title="Onde mais o trabalho aparece."
            titleId="redes-title"
            intro="Código, estudos 3D, processo e contato direto."
          />
          <div className="mt-10 grid border-t border-[#171714]/15 sm:grid-cols-2">
            {socialLinks.map((social) => {
              const Icon = social.icon;
              return (
                <a
                  key={social.name}
                  href={social.href}
                  target={social.external ? '_blank' : undefined}
                  rel={social.external ? 'noreferrer' : undefined}
                  className={`group flex items-center justify-between gap-5 border-b border-[#171714]/15 py-6 pr-0 sm:odd:border-r sm:odd:pr-8 sm:even:pl-8 lg:py-8 ${focusRing}`}
                >
                  <span className="flex items-center gap-4">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center border border-[#171714]/15 text-[#171714]/60 transition-colors group-hover:border-[#171714] group-hover:text-[#171714]">
                      <Icon size={17} strokeWidth={1.6} />
                    </span>
                    <span>
                      <span className="title-highlight block font-display text-2xl font-medium tracking-[-0.03em]">
                        {social.name}
                      </span>
                      <span className="mt-0.5 block font-mono text-[0.51rem] uppercase tracking-[0.13em] text-[#171714]/45">
                        {social.meta}
                      </span>
                    </span>
                  </span>
                  <ArrowUpRight
                    size={16}
                    strokeWidth={1.7}
                    className="shrink-0 text-[#171714]/35 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#171714]"
                  />
                </a>
              );
            })}
          </div>
        </section>

        <section data-reveal className="mt-20 border-t border-[#171714]/15 pt-6 sm:mt-28">
          <p className="font-mono text-[0.56rem] uppercase tracking-[0.2em] text-[#171714]/55">
            Próximo passo
          </p>
          <h2 className="mt-6 max-w-3xl font-display text-[clamp(2.2rem,4vw,4.4rem)] font-medium leading-[0.95] tracking-[-0.05em]">
            <span className="title-highlight" data-highlight-reveal>Tem um projeto que precisa existir?</span>
          </h2>
          <a
            href="mailto:maruk.xyz@gmail.com?subject=Projeto%20para%20Maruk%20Studio"
            className={`group mt-8 inline-flex items-center gap-2 border-b border-[#171714]/30 pb-1 font-mono text-[0.6rem] uppercase tracking-[0.15em] text-[#171714] transition-colors hover:border-[#171714] hover:text-[#171714] ${focusRing}`}
          >
            Falar sobre projeto
            <ArrowUpRight
              size={13}
              strokeWidth={1.8}
              className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </a>
        </section>
      </main>

      <StudioFooter />

      {lightbox ? (
        <ImageLightbox
          images={lightbox.images}
          startIndex={lightbox.index}
          theme="light"
          onClose={() => setLightbox(null)}
        />
      ) : null}
    </div>
  );
};
