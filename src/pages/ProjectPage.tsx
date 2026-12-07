import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowUpRight,
  Expand,
  Mail,
} from 'lucide-react';
import gsap from 'gsap';
import { ImageLightbox, type LightboxImage } from '../components/ImageLightbox';
import { StudioFooter } from '../components/StudioFooter';
import { useReveal } from '../hooks/useReveal';
import { useHighlightReveal } from '../hooks/useHighlightReveal';
import { caseStudies } from '../data/portfolioCases';
import type { ProjectCase, ProjectGalleryImage } from '../types/portfolio';

const contactHref = 'mailto:maruk.xyz@gmail.com?subject=Oportunidade%20profissional';

const focusRing =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B7E82E] focus-visible:ring-offset-4 focus-visible:ring-offset-[#F3EFE6]';

const SectionLabel = ({ children }: { children: string }) => (
  <p className="font-mono text-[0.56rem] uppercase tracking-[0.2em] text-[#171714]/60">
    {children}
  </p>
);

const MetaItem = ({ label, value }: { label: string; value?: string }) => {
  if (!value) return null;

  return (
    <div>
      <dt className="font-mono text-[0.5rem] uppercase tracking-[0.17em] text-[#171714]/55">
        {label}
      </dt>
      <dd className="mt-1.5 text-[0.84rem] leading-5 text-[#171714]/80">{value}</dd>
    </div>
  );
};

const BrowserPreview = ({
  image,
  onOpen,
  className = '',
  eager = false,
}: {
  image: ProjectGalleryImage;
  onOpen: () => void;
  className?: string;
  eager?: boolean;
}) => (
  <button
    type="button"
    onClick={onOpen}
    aria-label={`Ampliar ${image.caption ?? 'imagem do projeto'}`}
    className={`group block w-full text-left ${focusRing}`}
  >
    <div className="overflow-hidden border border-[#171714]/12 bg-[#E5E0D4]">
      <div className="flex h-8 items-center gap-1.5 border-b border-[#171714]/10 bg-[#ECE7DC] px-3">
        <span className="h-1.5 w-1.5 rounded-full bg-[#171714]/20" aria-hidden="true" />
        <span className="h-1.5 w-1.5 rounded-full bg-[#171714]/15" aria-hidden="true" />
        <span className="h-1.5 w-1.5 rounded-full bg-[#171714]/10" aria-hidden="true" />
      </div>
      <div className={`relative overflow-hidden ${className}`}>
        <img
          src={image.src}
          alt={image.alt ?? image.caption ?? 'Imagem do projeto'}
          loading={eager ? 'eager' : 'lazy'}
          className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.015] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
        />
        <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 border border-[#F3EFE6]/35 bg-[#171714]/75 px-2.5 py-1.5 font-mono text-[0.48rem] uppercase tracking-[0.12em] text-[#F3EFE6]/80 backdrop-blur">
          <Expand size={10} strokeWidth={1.8} />
          Ampliar
        </span>
      </div>
    </div>
  </button>
);

const ScreenPreview = ({
  image,
  onOpen,
  index,
}: {
  image: ProjectGalleryImage;
  onOpen: () => void;
  index: number;
}) => (
  <figure className="min-w-0">
    <button
      type="button"
      onClick={onOpen}
      aria-label={`Ampliar ${image.caption ?? 'tela do projeto'}`}
      className={`group block w-full text-left ${focusRing}`}
    >
      <div className="relative overflow-hidden bg-[#E5E0D4] p-2 sm:p-3">
        <img
          src={image.src}
          alt={image.alt ?? image.caption ?? 'Tela do projeto'}
          loading={index === 0 ? 'eager' : 'lazy'}
          className="mx-auto block h-auto w-full max-h-[520px] object-contain shadow-[0_14px_40px_rgba(23,23,20,0.14)] transition-transform duration-700 ease-out group-hover:scale-[1.01] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
        />
        <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 border border-[#F3EFE6]/35 bg-[#171714]/75 px-2.5 py-1.5 font-mono text-[0.47rem] uppercase tracking-[0.12em] text-[#F3EFE6]/80 backdrop-blur">
          <Expand size={10} strokeWidth={1.8} />
          Ampliar
        </span>
      </div>
    </button>
    <figcaption className="mt-3 border-t border-[#171714]/15 pt-3">
      <span className="block font-mono text-[0.54rem] uppercase tracking-[0.16em] text-[#171714]/70">
        {image.caption}
      </span>
      {image.note ? (
        <span className="mt-2 block max-w-[22rem] text-[0.82rem] leading-5 text-[#171714]/65">
          {image.note}
        </span>
      ) : null}
    </figcaption>
  </figure>
);

const CaseHeader = ({ project }: { project: ProjectCase }) => (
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

      <p className="hidden max-w-[28rem] truncate font-mono text-[0.56rem] uppercase tracking-[0.16em] text-[#171714]/55 md:block">
        Trabalho / {project.name}
      </p>

      <div className="flex items-center gap-5">
        <Link
          to="/portfolio"
          className={`group hidden font-mono text-[0.6rem] uppercase tracking-[0.14em] text-[#171714]/70 transition-colors hover:text-[#171714] sm:inline ${focusRing}`}
        >
          <span className="title-highlight">Portfólio</span>
        </Link>
      </div>
    </div>
  </header>
);

export const ProjectPage = () => {
  const { id } = useParams();
  const project = caseStudies.find((item) => item.id === id);
  const projectIndex = project ? caseStudies.findIndex((item) => item.id === project.id) : -1;
  const nextProject = project ? caseStudies[(projectIndex + 1) % caseStudies.length] : null;

  const [zoomIndex, setZoomIndex] = useState<number | null>(null);
  const heroRef = useRef<HTMLDivElement>(null);
  const revealRef = useReveal<HTMLDivElement>();
  useHighlightReveal();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [id]);

  useEffect(() => {
    if (!project) return;

    document.title = `${project.name} | Maruk Studio`;
    let metaDescription = document.querySelector('meta[name="description"]');
    if (!metaDescription) {
      metaDescription = document.createElement('meta');
      metaDescription.setAttribute('name', 'description');
      document.head.appendChild(metaDescription);
    }
    metaDescription.setAttribute(
      'content',
      `${project.name} — ${project.summary} Estudo de caso por Maruk Studio.`,
    );
  }, [project]);

  useLayoutEffect(() => {
    const root = heroRef.current;
    if (!root) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      gsap
        .timeline({ defaults: { ease: 'power3.out' } })
        .from('[data-hero]', { y: 26, opacity: 0, duration: 0.8, stagger: 0.09 });
    }, root);

    return () => ctx.revert();
  }, [project?.id]);

  if (!project) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-6 bg-[#F3EFE6] px-5 text-center text-[#171714]">
        <p className="font-mono text-[0.58rem] uppercase tracking-[0.2em] text-[#171714]/50">404</p>
        <h1 className="font-display text-4xl font-medium tracking-[-0.04em] sm:text-5xl">
          Projeto não encontrado.
        </h1>
        <Link
          to="/portfolio"
          className={`inline-flex items-center gap-2 border-b border-[#171714]/30 pb-1 font-mono text-[0.6rem] uppercase tracking-[0.15em] transition-colors hover:border-[#171714] ${focusRing}`}
        >
          <ArrowLeft size={13} />
          Voltar ao portfólio
        </Link>
      </div>
    );
  }

  const primaryImage = project.gallery[0];
  const hasScreenPrimary = primaryImage?.kind === 'screen';
  const heroScreens = hasScreenPrimary ? project.gallery.slice(0, 3) : [];
  const galleryImages = hasScreenPrimary ? project.gallery.slice(3) : project.gallery.slice(1);
  const lightboxImages: LightboxImage[] = project.gallery;

  const openImage = (image: ProjectGalleryImage) => {
    const index = project.gallery.findIndex((item) => item.src === image.src);
    setZoomIndex(index >= 0 ? index : 0);
  };

  return (
    <div className="min-h-screen bg-[#F3EFE6] font-sans text-[#171714] antialiased selection:bg-[#B7E82E] selection:text-[#171714]">
      <CaseHeader project={project} />

      <main ref={revealRef} className="mx-auto w-full max-w-[1560px] px-5 pb-20 pt-24 sm:px-8 sm:pt-28 lg:px-10 lg:pb-28 lg:pt-32">
        <div ref={heroRef}>
          <div data-hero className="grid grid-cols-12 gap-x-6 gap-y-10 border-b border-[#171714]/15 pb-10 lg:gap-x-8">
            <div className="col-span-12 lg:col-span-8">
              <p className="font-mono text-[0.58rem] uppercase tracking-[0.2em] text-[#171714]/60">
                {project.category}
              </p>
              <h1 className="mt-6 break-words font-display text-[clamp(3.2rem,7.8vw,8rem)] font-medium leading-[0.88] tracking-[-0.06em]">
                <span className="title-highlight" data-highlight-reveal>{project.name}</span>
              </h1>
              <p className="mt-8 max-w-2xl text-[1.05rem] leading-8 text-[#171714]/70 sm:text-[1.14rem]">
                {project.summary}
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">
                {project.url ? (
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noreferrer"
                    className={`group inline-flex items-center gap-2 border-b border-[#171714]/30 pb-1.5 font-mono text-[0.6rem] uppercase tracking-[0.14em] text-[#171714] transition-colors hover:border-[#171714] hover:text-[#171714] ${focusRing}`}
                  >
                    {project.urlLabel ?? 'Ver no site'}
                    <ArrowUpRight
                      size={13}
                      strokeWidth={1.8}
                      className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    />
                  </a>
                ) : null}
                <a
                  href={contactHref}
                  className={`group inline-flex items-center gap-2 border-b border-[#171714]/20 pb-1.5 font-mono text-[0.6rem] uppercase tracking-[0.14em] text-[#171714]/65 transition-colors hover:border-[#171714] hover:text-[#171714] ${focusRing}`}
                >
                  Falar sobre projeto
                  <Mail size={12} strokeWidth={1.8} />
                </a>
              </div>
            </div>

            <aside className="col-span-12 lg:col-span-3 lg:col-start-10">
              <dl className="grid gap-5 border-t border-[#171714]/15 pt-5">
                <MetaItem label="Função" value={project.role} />
                <MetaItem label="Período" value={project.period} />
                <MetaItem label="Créditos" value={project.credits} />
                <MetaItem label="Stack" value={project.tech.join(' · ')} />
              </dl>
            </aside>
          </div>
        </div>

        {primaryImage ? (
          <section data-reveal aria-labelledby="primary-visual-title" className="mt-14 sm:mt-20">
            <h2 id="primary-visual-title" className="sr-only">
              Visual principal do projeto
            </h2>

            {hasScreenPrimary ? (
              <div className="grid grid-cols-2 items-end gap-3 sm:grid-cols-3 sm:gap-5">
                {heroScreens.map((image, index) => (
                  <ScreenPreview
                    key={`${image.src}-${index}`}
                    image={image}
                    index={index}
                    onOpen={() => openImage(image)}
                  />
                ))}
              </div>
            ) : (
              <figure>
                <BrowserPreview
                  image={primaryImage}
                  onOpen={() => openImage(primaryImage)}
                  className={primaryImage.previewAspect ?? 'aspect-[16/10] sm:aspect-[16/9]'}
                  eager
                />
                <figcaption className="mt-4 grid grid-cols-12 gap-x-6 gap-y-3 border-t border-[#171714]/15 pt-4">
                  <span className="col-span-12 font-mono text-[0.55rem] uppercase tracking-[0.16em] text-[#171714]/55 lg:col-span-3">
                    {primaryImage.caption}
                  </span>
                  <span className="col-span-12 max-w-2xl text-[0.95rem] leading-6 text-[#171714]/70 lg:col-span-7">
                    {primaryImage.note}
                  </span>
                  <span className="col-span-12 font-mono text-[0.5rem] uppercase tracking-[0.12em] text-[#171714]/45 lg:col-span-2 lg:text-right">
                    recorte de prévia · abra para ver a página inteira
                  </span>
                </figcaption>
              </figure>
            )}
          </section>
        ) : null}

        {project.branding ? (
          <section
            data-reveal
            aria-labelledby="branding-case-title"
            className="relative mt-20 -mx-5 overflow-hidden bg-[#0A0A0A] px-5 py-10 text-[#F3EFE6] sm:-mx-8 sm:px-8 sm:py-12 lg:-mx-10 lg:px-10 lg:py-16"
          >
            <span
              aria-hidden="true"
              className="absolute left-0 top-0 h-1.5 w-24 bg-[#FF9C24]"
            />
            <div className="grid grid-cols-12 gap-x-6 gap-y-10 border-t border-[#F3EFE6]/15 pt-6 lg:gap-x-8">
              <div className="col-span-12 lg:col-span-4">
                <p className="font-mono text-[0.56rem] uppercase tracking-[0.2em] text-[#FF9C24]">
                  Identidade visual
                </p>
                <h2
                  id="branding-case-title"
                  className="mt-6 max-w-md font-display text-[clamp(2.2rem,3.8vw,4rem)] font-medium leading-[0.96] tracking-[-0.05em] text-[#F3EFE6]"
                >
                  <span className="title-highlight" data-highlight-reveal>Marca e sistema.</span>
                </h2>
                <p className="mt-6 max-w-md text-[0.96rem] leading-7 text-[#F3EFE6]/70">
                  {project.branding.description}
                </p>

                <div className="mt-9">
                  <h3 className="font-mono text-[0.55rem] uppercase tracking-[0.18em] text-[#F3EFE6]/55">
                    Paleta usada
                  </h3>
                  <div className="mt-4 grid grid-cols-3 gap-3">
                    {project.branding.palette.map((color) => (
                      <div key={color.hex}>
                        <div
                          className="aspect-square border border-[#F3EFE6]/20"
                          style={{ backgroundColor: color.hex }}
                          aria-hidden="true"
                        />
                        <p className="mt-2 text-[0.78rem] leading-4 text-[#F3EFE6]/78">{color.name}</p>
                        <p className="mt-0.5 font-mono text-[0.5rem] uppercase tracking-[0.1em] text-[#F3EFE6]/55">
                          {color.hex}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="col-span-12 lg:col-span-7 lg:col-start-6">
                <div className="grid gap-4 sm:grid-cols-[1.35fr_0.65fr]">
                  <figure>
                    <div className="flex aspect-[2/1] items-center justify-center border border-[#F3EFE6]/10 bg-[#11161F] p-6 sm:p-10">
                      <img
                        src={project.branding.logoWordmark}
                        alt="Assinatura principal da Vertica 3D"
                        loading="lazy"
                        className="block h-auto w-full"
                      />
                    </div>
                    <figcaption className="mt-3 border-t border-[#F3EFE6]/15 pt-2 font-mono text-[0.52rem] uppercase tracking-[0.14em] text-[#F3EFE6]/55">
                      Assinatura principal
                    </figcaption>
                  </figure>

                  <figure>
                    <div className="flex aspect-square items-center justify-center border border-[#F3EFE6]/10 bg-[#11161F] p-6">
                      <img
                        src={project.branding.logoSymbol}
                        alt="Ícone social da Vertica 3D"
                        loading="lazy"
                        className="block h-auto w-[78%]"
                      />
                    </div>
                    <figcaption className="mt-3 border-t border-[#F3EFE6]/15 pt-2 font-mono text-[0.52rem] uppercase tracking-[0.14em] text-[#F3EFE6]/55">
                      Ícone social
                    </figcaption>
                  </figure>
                </div>
              </div>
            </div>
          </section>
        ) : null}

        <section
          data-reveal
          aria-labelledby="context-title"
          className="mt-20 grid grid-cols-12 gap-x-6 gap-y-12 border-t border-[#171714]/15 pt-6 sm:mt-28 lg:gap-x-8"
        >
          <div className="col-span-12 lg:col-span-5">
            <SectionLabel>01 — Contexto</SectionLabel>
            <h2
              id="context-title"
              className="mt-6 max-w-xl font-display text-[clamp(2.2rem,3.8vw,4rem)] font-medium leading-[0.96] tracking-[-0.05em]"
            >
              <span className="title-highlight" data-highlight-reveal>O problema e as restrições.</span>
            </h2>
            {project.problem ? (
              <p className="mt-7 max-w-xl text-[1.02rem] leading-7 text-[#171714]/70">
                {project.problem}
              </p>
            ) : null}

            {project.constraints?.length ? (
              <div className="mt-10">
                <h3 className="font-mono text-[0.56rem] uppercase tracking-[0.18em] text-[#171714]/55">
                  Restrições
                </h3>
                <ul className="mt-4 space-y-3 border-t border-[#171714]/15 pt-4">
                  {project.constraints.map((item) => (
                    <li key={item} className="flex gap-3 text-[0.92rem] leading-6 text-[#171714]/68">
                      <span className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-[#B7E82E]" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </div>

          <div className="col-span-12 lg:col-span-6 lg:col-start-7">
            <SectionLabel>02 — Processo</SectionLabel>
            <h2 className="mt-6 max-w-xl font-display text-[clamp(2.2rem,3.8vw,4rem)] font-medium leading-[0.96] tracking-[-0.05em]">
              <span className="title-highlight" data-highlight-reveal>Como o trabalho foi construído.</span>
            </h2>
            {project.steps?.length ? (
              <ol className="mt-8 border-t border-[#171714]/15">
                {project.steps.map((step, index) => (
                  <li
                    key={step}
                    className="grid grid-cols-[2rem_1fr] gap-4 border-b border-[#171714]/12 py-5"
                  >
                    <span className="font-mono text-[0.55rem] uppercase tracking-[0.16em] text-[#171714]/45">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span className="text-[0.95rem] leading-6 text-[#171714]/72">{step}</span>
                  </li>
                ))}
              </ol>
            ) : null}
          </div>
        </section>

        <section
          data-reveal
          aria-labelledby="decisions-title"
          className="mt-20 sm:mt-28"
        >
          <div className="grid grid-cols-12 gap-x-6 gap-y-10 border-t border-[#171714]/15 pt-6 lg:gap-x-8">
            <div className="col-span-12 lg:col-span-5">
              <SectionLabel>03 — Alternativas e decisões</SectionLabel>
              <h2
                id="decisions-title"
                className="mt-6 max-w-xl font-display text-[clamp(2.2rem,3.8vw,4rem)] font-medium leading-[0.96] tracking-[-0.05em]"
              >
                <span className="title-highlight" data-highlight-reveal>O que foi considerado.</span>
              </h2>
              {project.alternatives?.length ? (
                <div className="mt-8 space-y-8">
                  {project.alternatives.map((alternative, index) => (
                    <article key={alternative.title}>
                      <span className="font-mono text-[0.5rem] uppercase tracking-[0.16em] text-[#171714]/45">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <h3 className="mt-2 font-display text-xl font-medium tracking-[-0.025em]">
                        {alternative.title}
                      </h3>
                      <p className="mt-2 max-w-lg text-[0.92rem] leading-6 text-[#171714]/68">
                        {alternative.description}
                      </p>
                    </article>
                  ))}
                </div>
              ) : (
                <p className="mt-6 max-w-lg text-[0.92rem] leading-6 text-[#171714]/60">
                  Alternativas descartadas não foram documentadas no material aprovado.
                </p>
              )}
            </div>

            <div className="col-span-12 lg:col-span-6 lg:col-start-7">
              <SectionLabel>04 — Resultado</SectionLabel>
              <div className="mt-6 border-l-2 border-[#B7E82E] pl-5 sm:pl-7">
                <p className="max-w-2xl font-display text-[clamp(1.7rem,3vw,3rem)] font-medium leading-[1.05] tracking-[-0.04em] text-[#171714]">
                  {project.result}
                </p>
              </div>
              {project.learnings?.length ? (
                <div className="mt-10">
                  <h3 className="font-mono text-[0.56rem] uppercase tracking-[0.18em] text-[#171714]/55">
                    Aprendizados e leitura do case
                  </h3>
                  <ul className="mt-4 space-y-3 border-t border-[#171714]/15 pt-4">
                    {project.learnings.map((item) => (
                      <li key={item} className="flex gap-3 text-[0.92rem] leading-6 text-[#171714]/68">
                        <span className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-[#B7E82E]" />
                        {item}
                      </li>
                    ))}
                  </ul>
                  <p className="mt-4 max-w-lg font-mono text-[0.5rem] uppercase leading-4 tracking-[0.1em] text-[#171714]/45">
                    Leituras do processo a partir do material aprovado; não são métricas de impacto.
                  </p>
                </div>
              ) : null}
            </div>
          </div>
        </section>

        {galleryImages.length ? (
          <section data-reveal aria-labelledby="evidence-title" className="mt-20 sm:mt-28">
            <div className="flex flex-wrap items-end justify-between gap-4 border-t border-[#171714]/15 pt-6">
              <div>
                <SectionLabel>05 — Evidências visuais</SectionLabel>
                <h2
                  id="evidence-title"
                  className="mt-4 font-display text-[clamp(2rem,3.5vw,3.7rem)] font-medium leading-[0.96] tracking-[-0.05em]"
                >
                  <span className="title-highlight" data-highlight-reveal>O que cada tela resolve.</span>
                </h2>
              </div>
              <p className="max-w-xs text-[0.82rem] leading-5 text-[#171714]/55">
                Prévias recortadas para leitura. Abra qualquer imagem para ver a página inteira.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-12 gap-x-6 gap-y-12 lg:gap-x-8">
              {galleryImages.map((image, index) => {
                const isScreen = image.kind === 'screen';
                const wide = index % 3 === 0;
                const columnClass = isScreen
                  ? 'col-span-6 lg:col-span-4'
                  : wide
                    ? 'col-span-12 lg:col-span-7'
                    : 'col-span-12 lg:col-span-4 lg:col-start-9';

                return (
                  <figure key={`${image.src}-${index}`} className={columnClass}>
                    {isScreen ? (
                      <ScreenPreview
                        image={image}
                        index={index}
                        onOpen={() => openImage(image)}
                      />
                    ) : (
                      <>
                        <BrowserPreview
                          image={image}
                          onOpen={() => openImage(image)}
                          className={image.previewAspect ?? (wide ? 'aspect-[16/10]' : 'aspect-[4/3]')}
                        />
                        <figcaption className="mt-3 border-t border-[#171714]/15 pt-3">
                          <span className="block font-mono text-[0.54rem] uppercase tracking-[0.16em] text-[#171714]/70">
                            {image.caption}
                          </span>
                          {image.note ? (
                            <span className="mt-2 block max-w-md text-[0.82rem] leading-5 text-[#171714]/65">
                              {image.note}
                            </span>
                          ) : null}
                        </figcaption>
                      </>
                    )}
                  </figure>
                );
              })}
            </div>
          </section>
        ) : null}

        {nextProject ? (
          <Link
            to={`/portfolio/${nextProject.id}`}
            viewTransition
            className={`group mt-20 block border-t border-[#171714]/20 pt-6 sm:mt-28 ${focusRing}`}
          >
            <p className="font-mono text-[0.55rem] uppercase tracking-[0.18em] text-[#171714]/50">
              Próximo case
            </p>
            <div className="mt-4 flex items-end justify-between gap-4">
              <h2 className="break-words font-display text-[clamp(2.4rem,6vw,6rem)] font-medium leading-[0.9] tracking-[-0.055em]">
                <span className="title-highlight">{nextProject.name}</span>
              </h2>
              <ArrowUpRight
                size={26}
                strokeWidth={1.5}
                className="mb-1 shrink-0 text-[#171714]/45 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#171714]"
              />
            </div>
          </Link>
        ) : null}
      </main>

      <StudioFooter />

      {zoomIndex !== null ? (
        <ImageLightbox
          images={lightboxImages}
          startIndex={zoomIndex}
          theme="light"
          onClose={() => setZoomIndex(null)}
        />
      ) : null}
    </div>
  );
};
