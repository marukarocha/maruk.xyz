import type { ProjectCase } from '../types/portfolio';

export const caseStudies: ProjectCase[] = [
  {
    id: 'motodiario',
    name: 'Motodiario.app',
    category: 'Produto / Full stack',
    role: 'Founder · Product design · Desenvolvimento',
    period: '2024—2026',
    credits: 'Projeto próprio. Estratégia, interface e desenvolvimento: Maruk.',
    summary:
      'Plataforma própria em produção para gestão de ganhos, abastecimentos, manutenção, quilometragem e metas de motoboys.',
    problem:
      'Organizar a rotina financeira e operacional de profissionais que trabalham na rua, com dados espalhados.',
    constraints: [
      'Rotina de trabalho na rua, com informações financeiras e operacionais dispersas.',
      'Uso mobile-first, do cadastro ao acompanhamento diário.',
      'Produto em produção, precisando evoluir sem interromper a operação.',
    ],
    steps: [
      'Arquitetura do produto e evolução contínua desde o zero.',
      'Interface e fluxos mobile-first, do cadastro ao acompanhamento.',
      'Autenticação, banco de dados e integrações via Firebase e APIs REST.',
      'Metas, manutenção, quilometragem, mapa de calor e modo compacto.',
    ],
    alternatives: [
      {
        title: 'Controles dispersos',
        description:
          'O ponto de partida descrito no case é uma rotina com dados espalhados. A direção escolhida foi reunir ganhos, abastecimentos, manutenção, quilometragem e metas em uma plataforma própria.',
      },
      {
        title: 'Visão completa + modo compacto',
        description:
          'Além da visão completa, o produto inclui um modo compacto para consulta rápida durante a rotina.',
      },
    ],
    result: 'Produto web completo em produção, evoluindo de forma contínua.',
    learnings: [
      'O case registra evolução contínua: a plataforma está em produção e segue recebendo novos fluxos e funcionalidades.',
    ],
    contentGaps: [
      'Métricas de impacto, depoimentos e alternativas formalmente comparadas não constam no material aprovado.',
    ],
    tech: ['React', 'Next.js', 'TypeScript', 'Tailwind', 'Firebase', 'APIs REST', 'PWA'],
    url: 'https://www.motodiario.app/',
    urlLabel: 'Ver produto',
    gallery: [
      {
        src: '/port/motodiario/telas/motodiario_financeiro_completro_scrool.jpeg',
        caption: 'Financeiro',
        kind: 'screen',
        alt: 'Tela financeira do Motodiario.app',
        note: 'Ganhos, custos e resumo financeiro em uma única leitura.',
      },
      {
        src: '/port/motodiario/telas/motodiario_combustivel.jpeg',
        caption: 'Abastecimentos',
        kind: 'screen',
        alt: 'Tela de abastecimentos do Motodiario.app',
        note: 'Consumo, autonomia e custo por quilômetro.',
      },
      {
        src: '/port/motodiario/telas/motodiario_manutencoes.jpeg',
        caption: 'Manutenções',
        kind: 'screen',
        alt: 'Tela de manutenções do Motodiario.app',
        note: 'Histórico de manutenção dentro do mesmo fluxo.',
      },
      {
        src: '/port/motodiario/telas/motodiario_mapadecalor_gps.jpeg',
        caption: 'Mapa de calor',
        kind: 'screen',
        alt: 'Tela de mapa de calor do Motodiario.app',
        note: 'Leitura geográfica das corridas e deslocamentos.',
      },
      {
        src: '/port/motodiario/telas/motodiario_compactmode.jpeg',
        caption: 'Modo compacto',
        kind: 'screen',
        alt: 'Modo compacto do Motodiario.app',
        note: 'Consulta rápida durante a rotina na rua.',
      },
    ],
  },
  {
    id: 'pedalhe',
    name: 'Pedalhe',
    category: 'E-commerce / WordPress',
    role: 'Tema e plugins próprios · Integrações',
    period: 'Em produção',
    credits: 'Tema, plugins e interface: Maruk. Demais créditos não constam no material aprovado.',
    summary:
      'E-commerce de roupas técnicas para ciclismo em WordPress/WooCommerce, com tema e plugins próprios, regras personalizadas de carrinho e integração independente de pagamento via PIX.',
    problem:
      'Transformar catálogo, checkout e pagamento em uma operação de venda funcional, sem depender de plugins prontos que não cobriam as regras da loja.',
    constraints: [
      'Regras de carrinho além do padrão do WooCommerce.',
      'Pagamento PIX com integração independente.',
      'Evitar depender de plugins prontos que não cobriam as regras da loja.',
    ],
    steps: [
      'Tema próprio: catálogo, página de produto, institucional e landing pages da marca.',
      'Plugin de regras de carrinho: condições e personalizações além do padrão do WooCommerce.',
      'Plugin de pagamento PIX: integração independente, com geração de cobrança e confirmação de status.',
      'Tipos de conteúdo e campos personalizados (ACF/CPTs) para catálogo e comunicação.',
      'Landing page de campanha (NaChuva) dentro do mesmo tema e plugins da marca.',
    ],
    alternatives: [
      {
        title: 'Plugins prontos',
        description:
          'Descartado como solução única porque não cobria as regras de carrinho e o pagamento PIX da loja.',
      },
      {
        title: 'Tema e plugins próprios',
        description:
          'A direção final levou catálogo, regras de carrinho e integração PIX para dentro do tema e dos plugins da marca.',
      },
    ],
    result: 'Loja sob medida, com personalizações que passam do visual para a regra de negócio.',
    learnings: [
      'A personalização decisiva de um e-commerce está na regra de negócio e no checkout, não apenas na camada visual.',
    ],
    contentGaps: [
      'Números de conversão, depoimentos e créditos completos da equipe não constam no material aprovado.',
    ],
    tech: ['WordPress', 'WooCommerce', 'PHP', 'JavaScript', 'API PIX', 'ACF', 'CPTs'],
    gallery: [
      {
        src: '/portfolio/pedalhe/home.webp',
        caption: 'Home',
        kind: 'page',
        alt: 'Home da loja Pedalhe',
        note: 'Direção visual e entrada da marca no e-commerce.',
      },
      {
        src: '/portfolio/pedalhe/shop.webp',
        caption: 'Catálogo',
        kind: 'page',
        alt: 'Catálogo da loja Pedalhe',
        note: 'Estrutura de coleção e navegação de produto.',
      },
      {
        src: '/portfolio/pedalhe/produto.webp',
        caption: 'Produto',
        kind: 'page',
        alt: 'Página de produto da Pedalhe',
        note: 'Página de produto dentro do tema próprio.',
      },
      {
        src: '/portfolio/pedalhe/manifesto.webp',
        caption: 'Manifesto',
        kind: 'page',
        alt: 'Página de manifesto da Pedalhe',
        note: 'Conteúdo institucional conectado à identidade.',
      },
      {
        src: '/portfolio/pedalhe/nachuva.webp',
        caption: 'Landing NaChuva',
        kind: 'page',
        alt: 'Landing page NaChuva da Pedalhe',
        note: 'Campanha construída no mesmo tema e plugins da marca.',
      },
    ],
  },
  {
    id: 'unitv',
    name: 'UNITV',
    category: 'Portal / WordPress',
    role: 'Desenvolvimento e manutenção',
    period: 'Mais de 5 anos em operação',
    credits: 'Desenvolvimento e manutenção: Maruk. Demais créditos não constam no material aprovado.',
    summary:
      'Portal de notícias em WordPress no ar há mais de 5 anos, com mais de 5 mil publicações e rotina editorial contínua.',
    problem:
      'Sustentar um portal de notícias em operação contínua, com publicação editorial e evolução ao longo de vários anos.',
    constraints: [
      'Rotina editorial contínua.',
      'Mais de 5 mil publicações.',
      'Manutenção e evolução por mais de 5 anos.',
    ],
    steps: [
      'Portal de notícias com tema e estrutura editorial em WordPress.',
      'Categorias, matérias, mídia e publicação contínua.',
      'Manutenção e evolução ao longo de mais de 5 anos.',
    ],
    alternatives: [],
    result: 'Portal em WordPress no ar há mais de 5 anos, com mais de 5 mil publicações e rotina editorial contínua.',
    learnings: [
      'A continuidade da operação depende de estrutura editorial estável e manutenção constante.',
    ],
    contentGaps: [
      'Alternativas descartadas, métricas de audiência e créditos completos não constam no material aprovado.',
    ],
    tech: ['WordPress', 'PHP', 'Tema', 'Portal de notícias'],
    url: 'https://www.unitv.com.br/',
    urlLabel: 'Ver portal',
    gallery: [
      {
        src: '/portfolio/unitv/home.webp',
        caption: 'Portal UNITV',
        kind: 'page',
        alt: 'Home do portal UNITV',
        note: 'Capa, chamadas, categorias e navegação editorial.',
      },
    ],
  },
  {
    id: 'vertica',
    name: 'Vertica 3D',
    category: 'Marca / Web',
    role: 'Identidade visual e interface',
    period: 'Publicado',
    credits: 'Identidade visual e interface: Maruk. Demais créditos não constam no material aprovado.',
    summary:
      'Site e identidade visual da Vertica 3D — impressão 3D com a ideia de que "ideias ganham forma". Criação da marca e da direção visual da página.',
    problem:
      'Traduzir a proposta de impressão 3D da Vertica em uma marca e uma interface que comunicassem a ideia de que ideias ganham forma.',
    constraints: [
      'Identidade e site precisavam compartilhar a mesma direção visual.',
      'Comunicar produto, processo e contato em uma única experiência.',
    ],
    steps: [
      'Identidade e direção visual da marca.',
      'Layout e interface do site.',
      'Seções de produto, processo e contato.',
    ],
    alternatives: [],
    result: 'Marca e site publicados, com identidade e direção visual aplicadas à interface.',
    learnings: [
      'Tratar marca e interface como uma mesma direção visual.',
    ],
    contentGaps: [
      'Alternativas descartadas, métricas e créditos completos não constam no material aprovado.',
    ],
    tech: ['Branding', 'Identidade visual', 'UI', 'Web'],
    url: 'https://vertica3d.vercel.app/',
    urlLabel: 'Ver site',
    gallery: [
      {
        src: '/portfolio/vertica/vertica-home.webp',
        caption: 'Tela principal',
        kind: 'page',
        alt: 'Home do site Vertica 3D com a mensagem Ideias ganham forma',
        note: 'Hero, posicionamento e chamadas principais da marca.',
        previewAspect: 'aspect-[2/1]',
      },
      {
        src: '/portfolio/vertica/vertica-full.webp',
        caption: 'Página completa',
        kind: 'page',
        alt: 'Página completa do site Vertica 3D',
        note: 'Navegação completa do site, do hero ao contato.',
        previewAspect: 'aspect-[16/10]',
      },
      {
        src: '/portfolio/vertica/vertica-personalize.webp',
        caption: 'Personalização',
        kind: 'page',
        alt: 'Interface de personalização de plaquinhas da Vertica 3D',
        note: 'Fluxo de personalização e configuração de produto em tempo real.',
        previewAspect: 'aspect-[2/1]',
      },
      {
        src: '/portfolio/vertica/vertica-shop.webp',
        caption: 'Shop',
        kind: 'page',
        alt: 'Página da loja Vertica 3D',
        note: 'Catálogo, coleções e páginas de produto dentro do e-commerce.',
        previewAspect: 'aspect-[16/10]',
      },
    ],
    branding: {
      logoWordmark: '/portfolio/vertica/vertica-logo-assinatura.svg',
      logoSymbol: '/portfolio/vertica/vertica-logo-social.svg',
      description: 'Assinatura clara, ícone social e paleta de cor usados na marca e na interface do site.',
      palette: [
        { name: 'Laranja', hex: '#FF9C24' },
        { name: 'Carvão', hex: '#11161F' },
        { name: 'Branco', hex: '#FFFFFF' },
      ],
    },
  },
];
