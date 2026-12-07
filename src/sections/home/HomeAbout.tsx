import type { HomeContent } from '../../data/homeContent';
import { useReveal } from '../../hooks/useReveal';

interface HomeAboutProps {
  content: HomeContent;
}

export const HomeAbout = ({ content }: HomeAboutProps) => {
  const revealRef = useReveal<HTMLElement>();

  return (
    <section
      ref={revealRef}
      id="about"
      aria-labelledby="about-heading"
      className="scroll-mt-20 bg-[#EDE8DD] py-24 text-[#171714] sm:py-32 lg:py-40"
    >
      <div className="mx-auto w-full max-w-[1560px] px-5 sm:px-8 lg:px-10">
        <div data-reveal className="border-t border-[#171714]/15 pt-5">
          <p className="font-mono text-[0.58rem] uppercase tracking-[0.2em] text-[#171714]/64">
            {content.about.kicker}
          </p>
          <h2
            id="about-heading"
            className="mt-6 max-w-4xl font-display text-[clamp(2.5rem,5.2vw,5.7rem)] font-medium leading-[0.92] tracking-[-0.055em]"
          >
            <span className="title-highlight" data-highlight-reveal>
              {content.about.title}
            </span>
          </h2>
        </div>

        <div className="mt-14 grid grid-cols-12 gap-x-6 gap-y-12 lg:mt-20 lg:gap-x-8">
          <div data-reveal className="col-span-12 lg:col-span-7">
            <p className="max-w-2xl text-[1.15rem] leading-8 text-[#171714]/78 sm:text-[1.28rem] sm:leading-9">
              {content.about.body}
            </p>
            <p className="mt-6 max-w-xl text-[0.98rem] leading-7 text-[#171714]/68">
              {content.about.bodySecondary}
            </p>
            <p className="mt-10 font-mono text-[0.58rem] uppercase tracking-[0.18em] text-[#171714]/62">
              {content.about.signature}
            </p>
          </div>

          <div data-reveal className="col-span-12 lg:col-span-4 lg:col-start-9">
            <div className="relative overflow-hidden bg-[#171714] px-6 py-8 text-[#F3EFE6] sm:px-8 sm:py-10">
              <span
                aria-hidden="true"
                className="absolute left-0 top-0 h-1.5 w-20 bg-[#B7E82E]"
              />
              <p className="font-mono text-[0.55rem] uppercase tracking-[0.2em] text-[#F3EFE6]/82">
                {content.about.panelKicker}
              </p>
              <p className="mt-8 max-w-xs font-display text-[clamp(1.8rem,2.6vw,2.7rem)] font-medium leading-[0.98] tracking-[-0.04em]">
                {content.about.panelTitle}
              </p>
              <p className="mt-5 max-w-xs text-[0.9rem] leading-6 text-[#F3EFE6]/85">
                {content.about.panelBody}
              </p>
              <div className="mt-8 flex flex-wrap gap-2">
                {content.about.panelTags.map((tag) => (
                  <span
                    key={tag}
                    className="border border-[#F3EFE6]/25 px-2.5 py-1 font-mono text-[0.5rem] uppercase tracking-[0.13em] text-[#F3EFE6]/82"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div
          data-reveal
          className="mt-20 grid grid-cols-2 gap-y-8 border-t border-[#171714]/15 pt-7 sm:grid-cols-4 lg:mt-28"
        >
          {content.about.facts.map((fact) => (
            <div key={fact.label} className="pr-4">
              <span className="block font-display text-4xl font-medium tracking-[-0.045em] sm:text-5xl">
                {fact.value}
              </span>
              <span className="mt-2 block font-mono text-[0.54rem] uppercase tracking-[0.15em] text-[#171714]/64">
                {fact.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
