import { useEffect } from 'react';
import { homeContent } from '../data/homeContent';
import { useLanguage } from '../i18n/useLanguage';
import { useHighlightReveal } from '../hooks/useHighlightReveal';
import { HomeNav } from '../sections/home/HomeNav';
import { HomeHero } from '../sections/home/HomeHero';
import { SelectedWork } from '../sections/home/SelectedWork';
import { HomeCreativeWork } from '../sections/home/HomeCreativeWork';
import { HomeAbout } from '../sections/home/HomeAbout';
import { HomeCapabilities } from '../sections/home/HomeCapabilities';
import { HomeProcess } from '../sections/home/HomeProcess';
import { HomeContact } from '../sections/home/HomeContact';
import { HomeFooter } from '../sections/home/HomeFooter';

export const HomePage = () => {
  const { language } = useLanguage();
  const content = homeContent[language];
  useHighlightReveal();

  useEffect(() => {
    const previousTitle = document.title;
    const previousBackground = document.body.style.backgroundColor;

    document.title =
      language === 'pt'
        ? 'Maruk — Desenvolvedor e designer · Produto, web e 3D'
        : 'Maruk — Developer and designer · Product, web and 3D';
    document.body.style.backgroundColor = '#F3EFE6';
    document.body.classList.remove('dark');
    document.documentElement.lang = language;

    let metaDescription = document.querySelector('meta[name="description"]');
    if (!metaDescription) {
      metaDescription = document.createElement('meta');
      metaDescription.setAttribute('name', 'description');
      document.head.appendChild(metaDescription);
    }
    metaDescription.setAttribute(
      'content',
      language === 'pt'
        ? 'Estúdio digital independente em Florianópolis. Produto, front-end, e-commerce, integrações e experiências 3D com mais de 20 anos de projetos entregues.'
        : 'Independent digital studio in Florianópolis, Brazil. Product, front-end, e-commerce, integrations and 3D experiences with over 20 years of shipped projects.',
    );

    return () => {
      document.title = previousTitle;
      document.body.style.backgroundColor = previousBackground;
    };
  }, [language]);

  return (
    <div className="min-h-screen bg-[#F3EFE6] font-sans text-[#171714] antialiased selection:bg-[#B7E82E] selection:text-[#171714]">
      <a
        href="#main"
        className="sr-only z-[100] bg-[#171714] px-4 py-3 font-mono text-[0.65rem] uppercase tracking-[0.15em] text-[#F3EFE6] focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        {content.nav.skip}
      </a>

      <HomeNav content={content} />

      <main id="main">
        <HomeHero content={content} />
        <HomeAbout content={content} />
        <SelectedWork content={content} />
        <HomeCreativeWork content={content} />
        <HomeCapabilities content={content} />
        <HomeProcess content={content} />
        <HomeContact content={content} />
      </main>

      <HomeFooter content={content} />
    </div>
  );
};
