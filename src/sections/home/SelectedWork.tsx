import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { HomeContent, HomeProject } from '../../data/homeContent';
import { useReveal } from '../../hooks/useReveal';

interface SelectedWorkProps {
  content: HomeContent;
}

const focusRing =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B7E82E] focus-visible:ring-offset-4 focus-visible:ring-offset-[#F3EFE6]';

const ProjectMeta = ({
  project,
  labels,
}: {
  project: HomeProject;
  labels: HomeContent['work']['labels'];
}) => (
  <dl className="grid grid-cols-2 gap-x-6 gap-y-5 border-t border-[#171714]/15 pt-5">
    <div>
      <dt className="font-mono text-[0.52rem] uppercase tracking-[0.17em] text-[#171714]/60">
        {labels.discipline}
      </dt>
      <dd className="mt-1.5 text-[0.82rem] leading-5 text-[#171714]/84">{project.discipline}</dd>
    </div>
    <div>
      <dt className="font-mono text-[0.52rem] uppercase tracking-[0.17em] text-[#171714]/60">
        {labels.period}
      </dt>
      <dd className="mt-1.5 text-[0.82rem] leading-5 text-[#171714]/84">{project.period}</dd>
    </div>
    <div className="col-span-2">
      <dt className="font-mono text-[0.52rem] uppercase tracking-[0.17em] text-[#171714]/60">
        {labels.role}
      </dt>
      <dd className="mt-1.5 text-[0.82rem] leading-5 text-[#171714]/84">{project.role}</dd>
    </div>
    <div className="col-span-2">
      <dt className="font-mono text-[0.52rem] uppercase tracking-[0.17em] text-[#171714]/60">
        {labels.credits}
      </dt>
      <dd className="mt-1.5 text-[0.82rem] leading-5 text-[#171714]/84">{project.credits}</dd>
    </div>
  </dl>
);

const BrowserFrame = ({
  project,
  aspect,
}: {
  project: HomeProject;
  aspect: string;
}) => (
  <div className="overflow-hidden border border-[#171714]/10 bg-[#E5E0D4]">
    <div className="flex h-8 items-center gap-1.5 border-b border-[#171714]/10 bg-[#ECE7DC] px-3">
      <span className="h-1.5 w-1.5 rounded-full bg-[#171714]/20" aria-hidden="true" />
      <span className="h-1.5 w-1.5 rounded-full bg-[#171714]/15" aria-hidden="true" />
      <span className="h-1.5 w-1.5 rounded-full bg-[#171714]/10" aria-hidden="true" />
    </div>
    <div className={`overflow-hidden ${aspect}`}>
      <img
        src={project.images[0].src}
        alt={project.images[0].alt}
        loading="lazy"
        className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.015] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
      />
    </div>
  </div>
);

export const SelectedWork = ({ content }: SelectedWorkProps) => {
  const revealRef = useReveal<HTMLElement>();
  const [featured, ...secondary] = content.work.projects;

  return (
    <section
      ref={revealRef}
      id="work"
      aria-labelledby="work-heading"
      className="scroll-mt-20 bg-[#F3EFE6] pb-24 pt-20 text-[#171714] sm:pb-32 sm:pt-24 lg:pb-40"
    >
      <div className="mx-auto w-full max-w-[1560px] px-5 sm:px-8 lg:px-10">
        <div data-reveal className="border-t border-[#171714]/15 pt-5">
          <p className="font-mono text-[0.58rem] uppercase tracking-[0.2em] text-[#171714]/64">
            {content.work.kicker}
          </p>
          <div className="mt-6 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <h2
              id="work-heading"
              className="max-w-3xl font-display text-[clamp(2.2rem,4.1vw,4.5rem)] font-medium leading-[0.95] tracking-[-0.05em]"
            >
              <span className="title-highlight" data-highlight-reveal>
                {content.work.title}
              </span>
            </h2>
            <p className="max-w-sm text-[0.95rem] leading-7 text-[#171714]/70 lg:pb-1">
              {content.work.intro}
            </p>
          </div>
        </div>

        <article data-reveal className="mt-14 border-t border-[#171714]/20 pt-5 sm:mt-20">
          <Link
            to={featured.href}
            aria-label={`${featured.name} — ${content.work.viewCase}`}
            className={`group grid grid-cols-12 gap-x-6 gap-y-10 lg:gap-x-8 ${focusRing}`}
          >
            <div className="col-span-12 flex flex-col lg:col-span-4">
              <div className="flex items-center justify-between font-mono text-[0.58rem] uppercase tracking-[0.17em] text-[#171714]/62">
                <span>{featured.index}</span>
                <span>{featured.period}</span>
              </div>
              <h3 className="mt-7 whitespace-nowrap font-display text-[clamp(2.45rem,4.2vw,4.35rem)] font-medium leading-[0.9] tracking-[-0.055em]">
                <span className="title-highlight">{featured.name}</span>
              </h3>
              <p className="mt-5 max-w-md text-[1.02rem] leading-7 text-[#171714]/72">
                {featured.summary}
              </p>
              <div className="mt-6 flex flex-wrap gap-2">
                {featured.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-[#171714]/15 px-2.5 py-1 font-mono text-[0.52rem] uppercase tracking-[0.12em] text-[#171714]/68"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <div className="mt-10">
                <ProjectMeta project={featured} labels={content.work.labels} />
              </div>
              <span className="mt-8 inline-flex items-center gap-2 font-mono text-[0.61rem] uppercase tracking-[0.15em] text-[#171714]">
                {content.work.viewCase}
                <ArrowUpRight
                  size={14}
                  strokeWidth={1.8}
                  className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </span>
            </div>

            <div className="col-span-12 lg:col-span-8">
              <figure>
                <div className="relative flex items-end justify-center gap-4 overflow-hidden bg-[#E5E0D4] px-5 pb-0 pt-10 sm:gap-6 sm:px-8 sm:pt-14">
                  <span
                    aria-hidden="true"
                    className="absolute left-0 top-0 h-1.5 w-24 bg-[#B7E82E]"
                  />
                  <img
                    src={featured.images[0].src}
                    alt={featured.images[0].alt}
                    width={720}
                    height={1600}
                    loading="lazy"
                    className="relative z-10 block h-[260px] w-auto shadow-[0_18px_50px_rgba(23,23,20,0.14)] sm:h-[420px] lg:h-[470px]"
                  />
                  <img
                    src={featured.images[1].src}
                    alt={featured.images[1].alt}
                    width={720}
                    height={1600}
                    loading="lazy"
                    className="relative z-20 -mb-6 block h-[300px] w-auto shadow-[0_24px_60px_rgba(23,23,20,0.18)] sm:-mb-10 sm:h-[500px] lg:h-[560px]"
                  />
                </div>
              </figure>
            </div>
          </Link>
        </article>

        <div className="mt-20 grid grid-cols-12 gap-x-6 gap-y-20 lg:mt-28 lg:gap-x-8">
          {secondary.map((project, index) => (
            <article
              key={project.id}
              data-reveal
              className={
                index === 0
                  ? 'col-span-12 lg:col-span-7'
                  : 'col-span-12 lg:col-span-4 lg:col-start-9 lg:mt-40'
              }
            >
              <Link
                to={project.href}
                aria-label={`${project.name} — ${content.work.viewCase}`}
                className={`group block ${focusRing}`}
              >
                <BrowserFrame
                  project={project}
                  aspect={index === 0 ? 'aspect-[5/4] sm:aspect-[16/10]' : project.previewAspect ?? 'aspect-[4/5]'}
                />

                <div className="mt-4 flex items-center justify-between font-mono text-[0.55rem] uppercase tracking-[0.15em] text-[#171714]/62">
                  <span>{project.index}</span>
                  <span>{project.period}</span>
                </div>

                <div className="mt-4 flex items-start justify-between gap-5 border-t border-[#171714]/15 pt-4">
                  <div>
                    <h3 className="break-words font-display text-[clamp(2rem,3.5vw,3.6rem)] font-medium leading-[0.95] tracking-[-0.045em]">
                      <span className="title-highlight">{project.name}</span>
                    </h3>
                    <p className="mt-3 max-w-lg text-[0.93rem] leading-6 text-[#171714]/70">
                      {project.summary}
                    </p>
                  </div>
                  <ArrowUpRight
                    size={18}
                    strokeWidth={1.6}
                    className="mt-1 shrink-0 text-[#171714]/64 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#171714]"
                  />
                </div>

                <div className="mt-5 grid grid-cols-2 gap-x-5 gap-y-4 border-t border-[#171714]/15 pt-4">
                  <div>
                    <span className="font-mono text-[0.5rem] uppercase tracking-[0.16em] text-[#171714]/60">
                      {content.work.labels.discipline}
                    </span>
                    <p className="mt-1 text-[0.78rem] leading-5 text-[#171714]/76">
                      {project.discipline}
                    </p>
                  </div>
                  <div>
                    <span className="font-mono text-[0.5rem] uppercase tracking-[0.16em] text-[#171714]/60">
                      {content.work.labels.role}
                    </span>
                    <p className="mt-1 text-[0.78rem] leading-5 text-[#171714]/76">
                      {project.role}
                    </p>
                  </div>
                  <div className="col-span-2">
                    <span className="font-mono text-[0.5rem] uppercase tracking-[0.16em] text-[#171714]/60">
                      {content.work.labels.credits}
                    </span>
                    <p className="mt-1 text-[0.78rem] leading-5 text-[#171714]/76">
                      {project.credits}
                    </p>
                  </div>
                </div>

                <div className="mt-5 flex justify-end">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[0.57rem] uppercase tracking-[0.14em] text-[#171714]">
                    {content.work.viewCase}
                    <ArrowUpRight size={12} strokeWidth={1.8} />
                  </span>
                </div>
              </Link>
            </article>
          ))}
        </div>

        <div data-reveal className="mt-20 border-t border-[#171714]/20 pt-5 sm:mt-28">
          <Link
            to="/portfolio"
            className={`group inline-flex items-center gap-3 font-mono text-[0.65rem] uppercase tracking-[0.16em] text-[#171714] ${focusRing}`}
          >
            <span className="border-b border-[#171714]/30 pb-1 transition-colors group-hover:border-[#171714]">
              {content.work.allProjects}
            </span>
            <ArrowUpRight
              size={15}
              strokeWidth={1.8}
              className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </Link>
        </div>
      </div>
    </section>
  );
};
