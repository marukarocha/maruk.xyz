export interface HomeProject {
  id: string;
  index: string;
  name: string;
  discipline: string;
  period: string;
  role: string;
  summary: string;
  credits: string;
  href: string;
  tags: string[];
  previewAspect?: string;
  images: Array<{ src: string; alt: string }>;
}

export interface HomeContent {
  nav: {
    work: string;
    about: string;
    contact: string;
    portfolio: string;
    lab: string;
    menu: string;
    close: string;
    open: string;
    language: string;
    skip: string;
    mainNav: string;
    mobileNav: string;
    footerNav: string;
    home: string;
  };
  hero: {
    kicker: string;
    titleLines: [string, string, string];
    lead: string;
    primaryCta: string;
    secondaryCta: string;
    objectAlt: string;
  };
  work: {
    kicker: string;
    title: string;
    intro: string;
    labels: {
      discipline: string;
      role: string;
      period: string;
      credits: string;
    };
    viewCase: string;
    allProjects: string;
    projects: HomeProject[];
  };
  about: {
    kicker: string;
    title: string;
    body: string;
    bodySecondary: string;
    signature: string;
    panelKicker: string;
    panelTitle: string;
    panelBody: string;
    panelTags: string[];
    facts: Array<{ value: string; label: string }>;
  };
  creative: {
    kicker: string;
    title: string;
    intro: string;
    videoLabel: string;
    selectionLabel: string;
    creationTitle: string;
    creationIntro: string;
    openLab: string;
    openPortfolio: string;
  };
  capabilities: {
    kicker: string;
    title: string;
    intro: string;
    items: Array<{ number: string; title: string; text: string; tags: string[] }>;
    portfolioLink: string;
  };
  process: {
    kicker: string;
    title: string;
    intro: string;
    steps: Array<{ number: string; title: string; text: string }>;
    closing: string;
  };
  contact: {
    kicker: string;
    titleLines: [string, string];
    body: string;
    email: string;
    emailCta: string;
    location: string;
    availability: string;
    socialTitle: string;
  };
  footer: {
    rights: string;
    built: string;
    backToTop: string;
  };
}

const pt: HomeContent = {
  nav: {
    work: 'Trabalho',
    about: 'Estúdio',
    contact: 'Contato',
    portfolio: 'Portfólio',
    lab: 'Lab 3D',
    menu: 'Menu',
    close: 'Fechar menu',
    open: 'Abrir menu',
    language: 'Mudar para inglês',
    skip: 'Pular para o conteúdo',
    mainNav: 'Navegação principal',
    mobileNav: 'Navegação móvel',
    footerNav: 'Navegação do rodapé',
    home: 'Maruk Studio — início',
  },
  hero: {
    kicker: 'design & dev.',
    titleLines: ['Boas ideias.', 'Feitas com', 'critério.'],
    lead:
      'Estratégia, design, front-end e 3D para marcas e produtos digitais. Um estúdio em Florianópolis que pensa, desenha e constrói — do primeiro rascunho ao deploy.',
    primaryCta: 'Ver trabalho',
    secondaryCta: 'Falar sobre um projeto',
    objectAlt: 'Composição 3D interativa com telas de projetos do estúdio.',
  },
  work: {
    kicker: '02 — Trabalho selecionado',
    title: 'Três projetos. Três problemas diferentes.',
    intro:
      'Produto próprio, e-commerce sob medida e presença de marca. O que muda é o problema; o critério de execução é o mesmo.',
    labels: {
      discipline: 'Disciplina',
      role: 'Função',
      period: 'Período',
      credits: 'Créditos',
    },
    viewCase: 'Abrir estudo de caso',
    allProjects: 'Ver portfólio completo',
    projects: [
      {
        id: 'motodiario',
        index: '01',
        name: 'Motodiario.app',
        discipline: 'Produto · Full stack',
        period: '2024—2026',
        role: 'Founder · Product design · Desenvolvimento',
        summary:
          'Plataforma própria em produção para motoboys organizarem ganhos, abastecimentos, manutenção, quilometragem e metas.',
        credits: 'Estratégia, interface e desenvolvimento: Maruk.',
        href: '/portfolio/motodiario',
        tags: ['React', 'TypeScript', 'Firebase', 'PWA'],
        images: [
          {
            src: '/port/motodiario/telas/motodiario_combustivel.jpeg',
            alt: 'Tela de abastecimentos do Motodiario.app',
          },
          {
            src: '/port/motodiario/telas/motodiario_compactmode.jpeg',
            alt: 'Modo compacto do Motodiario.app',
          },
        ],
      },
      {
        id: 'pedalhe',
        index: '02',
        name: 'Pedalhe',
        discipline: 'E-commerce · WordPress',
        period: 'Em produção',
        role: 'Tema e plugins próprios · Integrações',
        summary:
          'Loja de roupas técnicas para ciclismo com tema próprio, regras de carrinho e pagamento PIX independente.',
        credits: 'Tema, plugins e interface: Maruk.',
        href: '/portfolio/pedalhe',
        tags: ['WooCommerce', 'PHP', 'PIX'],
        images: [
          { src: '/portfolio/pedalhe/produto.webp', alt: 'Página de produto da loja Pedalhe' },
          { src: '/portfolio/pedalhe/shop.webp', alt: 'Catálogo da loja Pedalhe' },
        ],
      },
      {
        id: 'vertica',
        index: '03',
        name: 'Vertica 3D',
        discipline: 'Marca · Web',
        period: 'Publicado',
        role: 'Identidade visual e interface',
        summary:
          'Marca e site para impressão 3D, com a ideia de que ideias ganham forma.',
        credits: 'Identidade e direção visual: Maruk.',
        href: '/portfolio/vertica',
        tags: ['Branding', 'UI', 'Web'],
        previewAspect: 'aspect-[16/10]',
        images: [
          { src: '/portfolio/vertica/vertica-home.webp', alt: 'Home do site Vertica 3D' },
        ],
      },
    ],
  },
  about: {
    kicker: '01 — O estúdio',
    title: 'Um estúdio para ideias que precisam existir.',
    body:
      'Maruk é um estúdio independente de design e desenvolvimento. Unimos estratégia, interface e código para transformar ideias em marcas, produtos e experiências digitais que funcionam no mundo real — não apenas no moodboard.',
    bodySecondary:
      'Do primeiro rascunho ao deploy, o processo é direto: você fala com quem pensa, desenha e constrói.',
    signature: 'Maruk Studio · Florianópolis, SC',
    panelKicker: 'Nosso jeito de trabalhar',
    panelTitle: 'Pensar, desenhar e construir.',
    panelBody:
      'Estratégia, direção visual, front-end, 3D e motion em um único processo.',
    panelTags: ['Design', 'Front-end', 'E-commerce', '3D'],
    facts: [
      { value: '20+', label: 'anos de web' },
      { value: '50+', label: 'projetos entregues' },
      { value: '4', label: 'cases em produção' },
      { value: '7', label: 'experimentos no lab' },
    ],
  },
  creative: {
    kicker: '03 — Vídeo & criação',
    title: 'Imagem em movimento.',
    intro:
      'Reel, motion e peças criadas para marcas, produtos e experimentos 3D.',
    videoLabel: 'Reel principal',
    selectionLabel: 'Seleção',
    creationTitle: '3D selecionado',
    creationIntro: 'Maquetes, cenários e estudos que saem do papel.',
    openLab: 'Abrir laboratório',
    openPortfolio: 'Ver portfólio',
  },
  capabilities: {
    kicker: '04 — Frentes do estúdio',
    title: 'O que eu faço',
    intro:
      'Do produto à última camada de movimento. O escopo muda conforme o problema, sem terceirizar o que importa.',
    items: [
      {
        number: '01',
        title: 'Produto & Front-end',
        text: 'Interfaces de aplicação, design systems, estados e performance. React, Next.js, TypeScript e Tailwind no dia a dia.',
        tags: ['React', 'Next.js', 'TypeScript', 'Tailwind'],
      },
      {
        number: '02',
        title: 'E-commerce & WordPress',
        text: 'Lojas que precisam ir além do template: temas, plugins, checkout, campos e tipos de conteúdo personalizados.',
        tags: ['WooCommerce', 'PHP', 'Temas', 'Plugins'],
      },
      {
        number: '03',
        title: 'Integrações & APIs',
        text: 'REST, webhooks, autenticação, Firebase e pagamentos via PIX. Sistemas que conversam entre si.',
        tags: ['REST', 'Webhooks', 'Firebase', 'PIX'],
      },
      {
        number: '04',
        title: '3D & Motion',
        text: 'Three.js, WebGL, GSAP e Blender para showcases, produtos interativos e cenas navegáveis no navegador.',
        tags: ['Three.js', 'WebGL', 'GSAP', 'Blender'],
      },
    ],
    portfolioLink: 'Ver portfólio completo',
  },
  process: {
    kicker: '05 — Processo',
    title: 'Clareza antes de código.',
    intro: 'Um processo curto, direto e com decisões visíveis.',
    steps: [
      {
        number: '01',
        title: 'Explorar',
        text: 'Entender o contexto, as restrições e o que realmente importa.',
      },
      {
        number: '02',
        title: 'Estruturar',
        text: 'Definir arquitetura, direção visual e fluxo de experiência.',
      },
      {
        number: '03',
        title: 'Construir',
        text: 'Design e código trabalhando juntos, com entregas navegáveis.',
      },
      {
        number: '04',
        title: 'Refinar',
        text: 'Testar, otimizar e ajustar o que não estiver à altura.',
      },
    ],
    closing: 'Do primeiro esboço ao deploy.',
  },
  contact: {
    kicker: '06 — Contato',
    titleLines: ['Tem um projeto', 'em mente?'],
    body:
      'Conte o problema, o prazo e o que já existe. Respondo com um caminho claro para tirar a ideia do papel.',
    email: 'maruk.xyz@gmail.com',
    emailCta: 'Escrever um e-mail',
    location: 'Florianópolis, SC · Brasil',
    availability: 'Disponível para novos projetos',
    socialTitle: 'Também estou em',
  },
  footer: {
    rights: '© 2026 Maruk. Todos os direitos reservados.',
    built: 'Desenvolvido com React, TypeScript e Three.js.',
    backToTop: 'Voltar ao topo',
  },
};

const en: HomeContent = {
  nav: {
    work: 'Work',
    about: 'Studio',
    contact: 'Contact',
    portfolio: 'Portfolio',
    lab: '3D Lab',
    menu: 'Menu',
    close: 'Close menu',
    open: 'Open menu',
    language: 'Switch to Portuguese',
    skip: 'Skip to content',
    mainNav: 'Main navigation',
    mobileNav: 'Mobile navigation',
    footerNav: 'Footer navigation',
    home: 'Maruk Studio — home',
  },
  hero: {
    kicker: 'design & dev.',
    titleLines: ['Good ideas.', 'Carefully', 'made.'],
    lead:
      'Strategy, design, front-end and 3D for brands and digital products. An independent studio in Florianópolis that thinks, designs and builds — from first sketch to deploy.',
    primaryCta: 'View work',
    secondaryCta: 'Discuss a project',
    objectAlt: 'Interactive 3D composition featuring studio project screens.',
  },
  work: {
    kicker: '02 — Selected work',
    title: 'Three projects. Three different problems.',
    intro:
      'An owned product, a custom e-commerce build and a brand presence. The problem changes; the standard of execution does not.',
    labels: {
      discipline: 'Discipline',
      role: 'Role',
      period: 'Period',
      credits: 'Credits',
    },
    viewCase: 'Open case study',
    allProjects: 'View full portfolio',
    projects: [
      {
        id: 'motodiario',
        index: '01',
        name: 'Motodiario.app',
        discipline: 'Product · Full stack',
        period: '2024—2026',
        role: 'Founder · Product design · Development',
        summary:
          'An owned platform in production helping motorcycle couriers organize earnings, fuel, maintenance, mileage and goals.',
        credits: 'Strategy, interface and development: Maruk.',
        href: '/portfolio/motodiario',
        tags: ['React', 'TypeScript', 'Firebase', 'PWA'],
        images: [
          {
            src: '/port/motodiario/telas/motodiario_combustivel.jpeg',
            alt: 'Motodiario.app fuel screen',
          },
          {
            src: '/port/motodiario/telas/motodiario_compactmode.jpeg',
            alt: 'Motodiario.app compact mode',
          },
        ],
      },
      {
        id: 'pedalhe',
        index: '02',
        name: 'Pedalhe',
        discipline: 'E-commerce · WordPress',
        period: 'Live',
        role: 'Custom theme and plugins · Integrations',
        summary:
          'A technical cycling apparel store with a custom theme, custom cart rules and an independent PIX payment integration.',
        credits: 'Theme, plugins and interface: Maruk.',
        href: '/portfolio/pedalhe',
        tags: ['WooCommerce', 'PHP', 'PIX'],
        images: [
          { src: '/portfolio/pedalhe/produto.webp', alt: 'Pedalhe store product page' },
          { src: '/portfolio/pedalhe/shop.webp', alt: 'Pedalhe store catalogue' },
        ],
      },
      {
        id: 'vertica',
        index: '03',
        name: 'Vertica 3D',
        discipline: 'Brand · Web',
        period: 'Published',
        role: 'Visual identity and interface',
        summary:
          'Brand and website for a 3D printing company, built around the idea that ideas take shape.',
        credits: 'Identity and visual direction: Maruk.',
        href: '/portfolio/vertica',
        tags: ['Branding', 'UI', 'Web'],
        previewAspect: 'aspect-[16/10]',
        images: [
          { src: '/portfolio/vertica/vertica-home.webp', alt: 'Vertica 3D website home page' },
        ],
      },
    ],
  },
  about: {
    kicker: '01 — The studio',
    title: 'A studio for ideas that need to exist.',
    body:
      'Maruk is an independent design and development studio. We combine strategy, interface and code to turn ideas into brands, products and digital experiences that work in the real world — not just on the moodboard.',
    bodySecondary:
      'From first sketch to deploy, the process is direct: you talk to the person who thinks, designs and builds.',
    signature: 'Maruk Studio · Florianópolis, Brazil',
    panelKicker: 'How we work',
    panelTitle: 'Think, design and build.',
    panelBody:
      'Strategy, visual direction, front-end, 3D and motion in a single process.',
    panelTags: ['Design', 'Front-end', 'E-commerce', '3D'],
    facts: [
      { value: '20+', label: 'years on the web' },
      { value: '50+', label: 'projects shipped' },
      { value: '4', label: 'live case studies' },
      { value: '7', label: 'lab experiments' },
    ],
  },
  creative: {
    kicker: '03 — Film & craft',
    title: 'Image in motion.',
    intro:
      'Reels, motion and pieces created for brands, products and 3D experiments.',
    videoLabel: 'Main reel',
    selectionLabel: 'Selection',
    creationTitle: 'Selected 3D',
    creationIntro: 'Maquettes, sets and studies that leave the page.',
    openLab: 'Open the lab',
    openPortfolio: 'View portfolio',
  },
  capabilities: {
    kicker: '04 — Studio capabilities',
    title: 'What I do',
    intro:
      'From product to the last layer of motion. The scope changes with the problem, without outsourcing what matters.',
    items: [
      {
        number: '01',
        title: 'Product & Front-end',
        text: 'Application interfaces, design systems, states and performance. React, Next.js, TypeScript and Tailwind every day.',
        tags: ['React', 'Next.js', 'TypeScript', 'Tailwind'],
      },
      {
        number: '02',
        title: 'E-commerce & WordPress',
        text: 'Stores that need to go beyond the template: themes, plugins, checkout, custom fields and content types.',
        tags: ['WooCommerce', 'PHP', 'Themes', 'Plugins'],
      },
      {
        number: '03',
        title: 'Integrations & APIs',
        text: 'REST, webhooks, authentication, Firebase and PIX payments. Systems that talk to each other.',
        tags: ['REST', 'Webhooks', 'Firebase', 'PIX'],
      },
      {
        number: '04',
        title: '3D & Motion',
        text: 'Three.js, WebGL, GSAP and Blender for showcases, interactive products and navigable browser scenes.',
        tags: ['Three.js', 'WebGL', 'GSAP', 'Blender'],
      },
    ],
    portfolioLink: 'View full portfolio',
  },
  process: {
    kicker: '05 — Process',
    title: 'Clarity before code.',
    intro: 'A short, direct process with visible decisions.',
    steps: [
      {
        number: '01',
        title: 'Explore',
        text: 'Understand the context, constraints and what actually matters.',
      },
      {
        number: '02',
        title: 'Structure',
        text: 'Define architecture, visual direction and the experience flow.',
      },
      {
        number: '03',
        title: 'Build',
        text: 'Design and code working together, with navigable deliverables.',
      },
      {
        number: '04',
        title: 'Refine',
        text: 'Test, optimise and adjust whatever is not up to standard.',
      },
    ],
    closing: 'From first sketch to deploy.',
  },
  contact: {
    kicker: '06 — Contact',
    titleLines: ['Have a project', 'in mind?'],
    body:
      'Tell me the problem, the timeline and what already exists. I will reply with a clear path to move the idea forward.',
    email: 'maruk.xyz@gmail.com',
    emailCta: 'Write an email',
    location: 'Florianópolis, SC · Brazil',
    availability: 'Available for new projects',
    socialTitle: 'Also around',
  },
  footer: {
    rights: '© 2026 Maruk. All rights reserved.',
    built: 'Built with React, TypeScript and Three.js.',
    backToTop: 'Back to top',
  },
};

export const homeContent = { pt, en };
export type HomeLanguage = keyof typeof homeContent;
