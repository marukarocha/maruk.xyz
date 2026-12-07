import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { HomeContent } from '../../data/homeContent';
import { useReveal } from '../../hooks/useReveal';

interface HomeCapabilitiesProps {
  content: HomeContent;
}

const focusRing =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B7E82E] focus-visible:ring-offset-4 focus-visible:ring-offset-[#F3EFE6]';

export const HomeCapabilities = ({ content }: HomeCapabilitiesProps) => {
  const revealRef = useReveal<HTMLElement>();

  return (
    <section
      ref={revealRef}
      aria-labelledby="capabilities-heading"
      className="bg-[#F3EFE6] py-24 text-[#171714] sm:py-32 lg:py-40"
    >
      <div className="mx-auto w-full max-w-[1560px] px-5 sm:px-8 lg:px-10">
        <div data-reveal className="border-t border-[#171714]/15 pt-5">
          <p className="font-mono text-[0.58rem] uppercase tracking-[0.2em] text-[#171714]/64">
            {content.capabilities.kicker}
          </p>
          <h2
            id="capabilities-heading"
            className="mt-6 max-w-3xl font-display text-[clamp(2.6rem,5vw,5.4rem)] font-medium leading-[0.92] tracking-[-0.055em]"
          >
            <span className="title-highlight" data-highlight-reveal>
              {content.capabilities.title}
            </span>
          </h2>
          <p className="mt-5 max-w-xl text-[0.95rem] leading-7 text-[#171714]/68">
            {content.capabilities.intro}
          </p>
        </div>

        <div className="mt-12 sm:mt-16">
          {content.capabilities.items.map((item) => (
            <div
              key={item.number}
              data-reveal
              className="grid grid-cols-12 gap-x-6 gap-y-4 border-t border-[#171714]/15 py-7 sm:py-9 lg:gap-x-8"
            >
              <span className="col-span-2 font-mono text-[0.56rem] uppercase tracking-[0.18em] text-[#171714]/60 sm:col-span-1">
                {item.number}
              </span>
              <h3 className="col-span-10 font-display text-[clamp(1.6rem,2.5vw,2.7rem)] font-medium leading-none tracking-[-0.04em] sm:col-span-4">
                {item.title}
              </h3>
              <p className="col-span-12 max-w-lg text-[0.93rem] leading-6 text-[#171714]/70 sm:col-span-5">
                {item.text}
              </p>
              <div className="col-span-12 flex flex-wrap content-start gap-1.5 sm:col-span-2 lg:justify-end">
                {item.tags.map((tag) => (
                  <span
                    key={tag}
                    className="border border-[#171714]/12 px-2 py-0.5 font-mono text-[0.48rem] uppercase tracking-[0.11em] text-[#171714]/64"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div data-reveal className="border-t border-[#171714]/15 pt-6">
          <Link
            to="/portfolio"
            className={`group inline-flex items-center gap-3 font-mono text-[0.62rem] uppercase tracking-[0.16em] text-[#171714] ${focusRing}`}
          >
            <span className="border-b border-[#171714]/30 pb-1 transition-colors group-hover:border-[#171714]">
              {content.capabilities.portfolioLink}
            </span>
            <ArrowUpRight
              size={14}
              strokeWidth={1.8}
              className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </Link>
        </div>
      </div>
    </section>
  );
};
