import { useEffect } from 'react';

/**
 * Activates the lime slide highlight on [data-highlight-reveal] elements
 * as they enter the viewport.
 */
export const useHighlightReveal = () => {
  useEffect(() => {
    const elements = Array.from(
      document.querySelectorAll<HTMLElement>('[data-highlight-reveal]'),
    );
    if (!elements.length) return;

    const activate = (element: Element) => {
      element.setAttribute('data-highlight-active', 'true');
    };

    if (!('IntersectionObserver' in window)) {
      elements.forEach(activate);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          activate(entry.target);
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.25, rootMargin: '0px 0px -8% 0px' },
    );

    elements.forEach((element) => {
      if (element.getBoundingClientRect().top < window.innerHeight * 0.9) {
        activate(element);
      } else {
        observer.observe(element);
      }
    });

    return () => observer.disconnect();
  }, []);
};
