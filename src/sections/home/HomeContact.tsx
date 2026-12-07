import { ArrowUpRight, Github, Instagram, Mail } from 'lucide-react';
import type { HomeContent } from '../../data/homeContent';
import { useReveal } from '../../hooks/useReveal';

interface HomeContactProps {
  content: HomeContent;
}

const focusRing =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B7E82E] focus-visible:ring-offset-4 focus-visible:ring-offset-[#F3EFE6]';

const socialLinks = [
  { name: 'GitHub', href: 'https://github.com/marukarocha/', icon: Github },
  { name: 'Sketchfab', href: 'https://sketchfab.com/maruk.xyz', icon: null },
  { name: 'Instagram', href: 'https://www.instagram.com/maruk.xyz/', icon: Instagram },
];

export const HomeContact = ({ content }: HomeContactProps) => {
  const revealRef = useReveal<HTMLElement>();

  return (
    <section
      ref={revealRef}
      id="contact"
      aria-labelledby="contact-heading"
      className="scroll-mt-20 bg-[#F3EFE6] pb-20 pt-24 text-[#171714] sm:pb-24 sm:pt-32 lg:pb-28 lg:pt-40"
    >
      <div className="mx-auto w-full max-w-[1560px] px-5 sm:px-8 lg:px-10">
        <div data-reveal className="border-t border-[#171714]/15 pt-5">
          <p className="font-mono text-[0.58rem] uppercase tracking-[0.2em] text-[#171714]/64">
            {content.contact.kicker}
          </p>

          <h2
            id="contact-heading"
            className="mt-6 font-display text-[clamp(3.1rem,8.2vw,8.6rem)] font-medium leading-[0.86] tracking-[-0.06em]"
          >
            <span className="block">
              <span className="title-highlight inline-block" data-highlight-reveal>
                {content.contact.titleLines[0]}
              </span>
            </span>
            <span className="flex items-baseline gap-[0.12em]">
              <span className="title-highlight inline-block" data-highlight-reveal>
                {content.contact.titleLines[1]}
              </span>
              <span
                aria-hidden="true"
                className="mb-[0.12em] inline-block h-[0.13em] w-[0.13em] shrink-0 bg-[#B7E82E]"
              />
            </span>
          </h2>

          <div className="mt-8 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <p className="max-w-sm text-[0.95rem] leading-7 text-[#171714]/70">
              {content.contact.body}
            </p>
            <div className="inline-flex shrink-0 items-center gap-2 font-mono text-[0.54rem] uppercase tracking-[0.15em] text-[#171714]/68">
              <span className="h-1.5 w-1.5 rounded-full bg-[#B7E82E]" aria-hidden="true" />
              {content.contact.availability}
            </div>
          </div>
        </div>

        <div data-reveal className="mt-14 border-t border-[#171714]/15 pt-7 sm:mt-20">
          <a
            href={`mailto:${content.contact.email}`}
            className={`group flex flex-col justify-between gap-5 sm:flex-row sm:items-end ${focusRing}`}
          >
            <span className="title-highlight break-all font-display text-[clamp(1.7rem,4.6vw,4.5rem)] font-medium leading-none tracking-[-0.045em]">
              {content.contact.email}
            </span>
            <span className="inline-flex shrink-0 items-center gap-2 font-mono text-[0.62rem] uppercase tracking-[0.15em] text-[#171714]/74">
              <Mail size={14} strokeWidth={1.7} />
              {content.contact.emailCta}
              <ArrowUpRight
                size={14}
                strokeWidth={1.8}
                className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </span>
          </a>
        </div>

        <div data-reveal className="mt-14 grid grid-cols-12 gap-x-6 gap-y-8 border-t border-[#171714]/15 pt-6">
          <div className="col-span-12 sm:col-span-6 lg:col-span-3">
            <p className="font-mono text-[0.52rem] uppercase tracking-[0.17em] text-[#171714]/60">
              {content.contact.socialTitle}
            </p>
          </div>
          <div className="col-span-12 flex flex-wrap gap-x-8 gap-y-4 sm:col-span-6 lg:col-span-5">
            {socialLinks.map((social) => (
              <a
                key={social.name}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`group inline-flex items-center gap-2 border-b border-[#171714]/20 pb-1 font-mono text-[0.6rem] uppercase tracking-[0.14em] text-[#171714]/70 transition-colors hover:border-[#171714] hover:text-[#171714] ${focusRing}`}
              >
                {social.icon ? <social.icon size={13} strokeWidth={1.7} /> : null}
                {social.name}
                <ArrowUpRight
                  size={11}
                  strokeWidth={1.8}
                  className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </a>
            ))}
          </div>
          <p className="col-span-12 font-mono text-[0.56rem] uppercase tracking-[0.15em] text-[#171714]/64 sm:col-span-6 lg:col-span-3 lg:text-right">
            {content.contact.location}
          </p>
        </div>
      </div>
    </section>
  );
};
