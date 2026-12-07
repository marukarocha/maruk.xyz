import { useEffect, useRef } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import gsap from 'gsap';

const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export const RouteTransition = () => {
  const overlayRef = useRef<HTMLDivElement>(null);
  const isAnimating = useRef(false);
  const navigate = useNavigate();
  const location = useLocation();
  const lastLocation = useRef(`${location.pathname}${location.search}`);

  useEffect(() => {
    const overlay = overlayRef.current;
    if (!overlay) return;

    const runTransition = (destination: string) => {
      if (isAnimating.current) return;
      isAnimating.current = true;

      gsap
        .timeline({
          onComplete: () => {
            isAnimating.current = false;
          },
        })
        .set(overlay, { pointerEvents: 'auto' })
        .fromTo(
          overlay,
          { clipPath: 'inset(100% 0 0 0)' },
          { clipPath: 'inset(0% 0 0 0)', duration: 0.38, ease: 'power3.inOut' },
        )
        .add(() => {
          navigate(destination);
          window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
        })
        .to(overlay, {
          clipPath: 'inset(0 0 100% 0)',
          duration: 0.52,
          delay: 0.08,
          ease: 'power3.inOut',
        })
        .set(overlay, { pointerEvents: 'none', clipPath: 'inset(100% 0 0 0)' });
    };

    const onClick = (event: MouseEvent) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey ||
        prefersReducedMotion()
      ) {
        return;
      }

      const target = event.target;
      if (!(target instanceof Element)) return;

      const anchor = target.closest('a');
      if (!(anchor instanceof HTMLAnchorElement)) return;
      if (anchor.target === '_blank' || anchor.hasAttribute('download')) return;

      const href = anchor.getAttribute('href');
      if (!href || href.startsWith('#') || href.startsWith('mailto:') || href.startsWith('tel:')) return;

      const url = new URL(href, window.location.href);
      if (url.origin !== window.location.origin || url.hash) return;
      if (url.pathname === window.location.pathname && url.search === window.location.search) return;
      if (isAnimating.current) {
        event.preventDefault();
        return;
      }

      event.preventDefault();
      event.stopPropagation();
      runTransition(`${url.pathname}${url.search}`);
    };

    document.addEventListener('click', onClick, true);
    return () => document.removeEventListener('click', onClick, true);
  }, [navigate]);

  useEffect(() => {
    const nextLocation = `${location.pathname}${location.search}`;
    if (lastLocation.current === nextLocation) return;
    lastLocation.current = nextLocation;

    const overlay = overlayRef.current;
    if (!overlay || isAnimating.current || prefersReducedMotion()) return;

    gsap
      .timeline()
      .set(overlay, { pointerEvents: 'auto', clipPath: 'inset(0% 0 0 0)' })
      .to(overlay, {
        clipPath: 'inset(0 0 100% 0)',
        duration: 0.5,
        ease: 'power3.inOut',
      })
      .set(overlay, { pointerEvents: 'none', clipPath: 'inset(100% 0 0 0)' });
  }, [location.pathname, location.search]);

  return (
    <div
      ref={overlayRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[200] overflow-hidden bg-[#0A0A0A]"
      style={{ clipPath: 'inset(100% 0 0 0)', willChange: 'clip-path' }}
    >
      <span className="absolute inset-x-0 top-0 h-1.5 bg-[#B7E82E]" />
      <span className="absolute bottom-6 left-5 font-display text-4xl font-medium tracking-[-0.05em] text-[#F3EFE6] sm:bottom-8 sm:left-8 sm:text-5xl">
        Maruk<span className="text-[#B7E82E]">.</span>
      </span>
    </div>
  );
};
