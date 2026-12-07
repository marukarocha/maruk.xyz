import { lazy, Suspense, useLayoutEffect, useRef } from 'react';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import gsap from 'gsap';
import type { HomeContent } from '../../data/homeContent';
import { ErrorBoundary } from '../../components/ErrorBoundary';

const HeroWorkShowcase3D = lazy(() =>
  import('../../components/HeroWorkShowcase3D').then((module) => ({ default: module.HeroWorkShowcase3D })),
);

interface HomeHeroProps {
  content: HomeContent;
}

const focusRing =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B7E82E] focus-visible:ring-offset-4 focus-visible:ring-offset-[#F3EFE6]';

export const HomeHero = ({ content }: HomeHeroProps) => {
  const rootRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      gsap
        .timeline({ defaults: { ease: 'power3.out' } })
        .from('[data-hero-meta]', { y: 14, opacity: 0, duration: 0.55 })
        .from('[data-hero-line]', { yPercent: 110, duration: 1, stagger: 0.08 }, '-=0.25')
        .from('[data-hero-copy]', { y: 18, opacity: 0, duration: 0.75, stagger: 0.09 }, '-=0.55')
        .from('[data-hero-figure]', { y: 24, opacity: 0, duration: 0.9 }, '-=0.7');
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={rootRef}
      id="top"
      aria-labelledby="home-hero-title"
      className="relative overflow-hidden bg-[#F3EFE6] pb-10 pt-20 text-[#171714] sm:pt-24 lg:min-h-[92svh] lg:pb-12 lg:pt-28"
    >
      <div className="relative z-10 mx-auto w-full max-w-[1560px] px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-12 gap-x-6 gap-y-2 lg:gap-x-8">
          <div className="relative z-10 col-span-12 lg:col-span-7">
            <p
              data-hero-meta
              className="mb-8 inline-flex items-center gap-2 font-mono text-[0.6rem] uppercase tracking-[0.18em] text-[#171714]/60"
            >
              <span className="h-1.5 w-1.5 bg-[#B7E82E]" aria-hidden="true" />
              {content.hero.kicker}
            </p>

            <h1
              id="home-hero-title"
              className="font-display text-[clamp(3.4rem,8.4vw,8.6rem)] font-medium leading-[0.87] tracking-[-0.06em]"
            >
              {content.hero.titleLines.map((line, index) => (
                <span key={line} className="block overflow-hidden pb-[0.04em]">
                  <span data-hero-line className="flex items-baseline gap-[0.1em]">
                    {line}
                    {index === content.hero.titleLines.length - 1 && (
                      <span
                        aria-hidden="true"
                        className="mb-[0.1em] inline-block h-[0.13em] w-[0.13em] shrink-0 bg-[#B7E82E]"
                      />
                    )}
                  </span>
                </span>
              ))}
            </h1>

            <div className="mt-8 grid max-w-2xl grid-cols-1 gap-8 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-end lg:mt-10">
              <p
                data-hero-copy
                className="max-w-xl text-[1.02rem] leading-7 text-[#171714]/74 sm:text-[1.1rem] sm:leading-8"
              >
                {content.hero.lead}
              </p>

              <div data-hero-copy className="flex flex-col items-start gap-4 sm:items-end">
                <a
                  href="#work"
                  className={`group inline-flex items-center justify-between gap-8 bg-[#171714] px-5 py-4 font-mono text-[0.64rem] uppercase tracking-[0.15em] text-[#F3EFE6] transition-colors hover:bg-[#B7E82E] hover:text-[#171714] sm:min-w-[196px] ${focusRing}`}
                >
                  {content.hero.primaryCta}
                  <ArrowDown
                    size={15}
                    strokeWidth={1.8}
                    className="transition-transform duration-300 group-hover:translate-y-0.5"
                  />
                </a>
                <a
                  href="#contact"
                  className={`group inline-flex items-center gap-2 border-b border-[#171714]/30 pb-1 font-mono text-[0.62rem] uppercase tracking-[0.14em] text-[#171714]/74 transition-colors hover:border-[#171714] hover:text-[#171714] ${focusRing}`}
                >
                  {content.hero.secondaryCta}
                  <ArrowUpRight
                    size={13}
                    strokeWidth={1.8}
                    className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </a>
              </div>
            </div>
          </div>

          <div
            data-hero-figure
            role="group"
            aria-label={content.hero.objectAlt}
            className="relative col-span-12 mt-4 h-[400px] w-full sm:h-[480px] lg:absolute lg:inset-y-0 lg:right-[-8vw] lg:mt-0 lg:h-full lg:w-[56vw]"
          >
            <ErrorBoundary fallback={null}>
              <Suspense fallback={null}>
                <HeroWorkShowcase3D />
              </Suspense>
            </ErrorBoundary>
          </div>
        </div>

      </div>
    </section>
  );
};
