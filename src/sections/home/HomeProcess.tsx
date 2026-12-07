import type { HomeContent } from '../../data/homeContent';
import { useReveal } from '../../hooks/useReveal';

interface HomeProcessProps {
  content: HomeContent;
}

export const HomeProcess = ({ content }: HomeProcessProps) => {
  const revealRef = useReveal<HTMLElement>();

  return (
    <section
      ref={revealRef}
      aria-labelledby="process-heading"
      className="bg-[#171714] py-24 text-[#F3EFE6] sm:py-32 lg:py-40"
    >
      <div className="mx-auto w-full max-w-[1560px] px-5 sm:px-8 lg:px-10">
        <div data-reveal className="border-t border-[#F3EFE6]/18 pt-5">
          <p className="font-mono text-[0.58rem] uppercase tracking-[0.2em] text-[#F3EFE6]/60">
            {content.process.kicker}
          </p>
          <h2
            id="process-heading"
            className="mt-6 max-w-3xl font-display text-[clamp(2.6rem,5vw,5.4rem)] font-medium leading-[0.92] tracking-[-0.055em]"
          >
            <span className="title-highlight" data-highlight-reveal>
              {content.process.title}
            </span>
          </h2>
          <p className="mt-5 max-w-xl text-[0.95rem] leading-7 text-[#F3EFE6]/64">
            {content.process.intro}
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-0 sm:grid-cols-2 lg:mt-24 lg:grid-cols-4">
          {content.process.steps.map((step, index) => (
            <div
              key={step.number}
              data-reveal
              className={`border-t border-[#F3EFE6]/18 py-7 sm:py-9 ${
                index === 0 ? 'lg:pr-8' : 'lg:border-l lg:border-[#F3EFE6]/12 lg:pl-8'
              } ${index % 2 === 1 ? 'sm:border-l sm:border-[#F3EFE6]/12 sm:pl-6 lg:pl-8' : 'sm:pr-6'}`}
            >
              <span className="font-mono text-[0.62rem] uppercase tracking-[0.18em] text-[#B7E82E]">
                {step.number}
              </span>
              <h3 className="mt-8 font-display text-[clamp(1.75rem,2.4vw,2.5rem)] font-medium leading-none tracking-[-0.04em]">
                {step.title}
              </h3>
              <p className="mt-4 max-w-xs text-[0.9rem] leading-6 text-[#F3EFE6]/66">
                {step.text}
              </p>
            </div>
          ))}
        </div>

        <p
          data-reveal
          className="mt-16 border-t border-[#F3EFE6]/18 pt-5 font-mono text-[0.58rem] uppercase tracking-[0.18em] text-[#F3EFE6]/60 sm:mt-20"
        >
          {content.process.closing}
        </p>
      </div>
    </section>
  );
};
