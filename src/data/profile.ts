export interface ProjectItem {
  id: string;
  title: string;
  description: string;
  tags: string[];
  repoUrl: string;
  demoUrl?: string;
}

export interface TimelineItem {
  id: string;
  period: string;
  title: string;
  summary: string;
  tags?: string[];
  url?: string;
  image?: string;
  imageAlt?: string;
}

export interface TechGroup {
  category: string;
  items: string[];
}

export const profile = {
  name: 'Bernardo Diniz',
  initials: 'BD',
  username: 'bernardooldz',
  role: 'Software Engineer · Código & Produto',
  location: 'Belo Horizonte, MG',
  avatarUrl: 'https://avatars.githubusercontent.com/u/180605125?v=4',
  shortBio:
    'Software Engineer Full Stack com foco em Produto. Trabalho com PHP/Laravel, Next.js, TypeScript, Node.js/NestJS e AWS. Graduando em Sistemas de Informação na PUC Minas.',
  aboutParagraphs: [
    'Atuo na sustentação, modernização de sistemas legados e construção de novas aplicações web, transitando entre backend, frontend e nuvem com PHP/Laravel, TypeScript, Next.js, React, Node.js/NestJS, Python, MySQL, PostgreSQL, Redis e AWS.',
    'Mais do que receber tarefas prontas, gosto de entender o problema de produto por trás de cada demanda — da prototipação e regras de negócio até arquitetura, testes, performance, segurança e entrega. Também uso IA de forma ativa no fluxo de engenharia (Claude, Antigravity, Spec-Driven Development, code review e documentação) e em integrações com LLMs (Google Gemini).',
    'Sou técnico em Informática (Web e Mobile) pelo COTEMIG — onde fui 4x premiado no "The Bests of the Class" — e curso Sistemas de Informação na PUC Minas (previsão de conclusão: 2030/1).',
  ],
  education: [
    {
      institution: 'PUC Minas',
      course: 'Bacharelado em Sistemas de Informação',
      period: 'Ago 2026 – Jun 2030 (em andamento)',
    },
    {
      institution: 'COTEMIG',
      course: 'Técnico Integrado em Informática (Web e Mobile) · 4x "The Bests of the Class"',
      period: 'Jan 2024 – Dez 2025',
    },
  ],
  socials: {
    github: 'https://github.com/bernardooldz',
    linkedin: 'https://www.linkedin.com/in/bernardo-diniz-/',
  },
  coreStack: [
    'TypeScript',
    'Next.js',
    'React',
    'PHP',
    'Laravel',
    'Node.js',
    'NestJS',
    'Python',
    'PostgreSQL',
    'MySQL',
    'Redis',
    'Prisma',
    'AWS',
    'Docker',
  ],
  techGroups: [
    {
      category: 'Frontend',
      items: ['TypeScript', 'JavaScript', 'Next.js (App Router)', 'React', 'Tailwind CSS', 'Bibliotecas de UI'],
    },
    {
      category: 'Backend & Dados',
      items: ['PHP', 'Laravel', 'Node.js', 'NestJS', 'Python', 'MySQL', 'PostgreSQL', 'Redis', 'Prisma', 'APIs REST', 'Zod', 'Vitest'],
    },
    {
      category: 'Cloud & DevOps',
      items: ['AWS (Lambda, API Gateway, S3, SES, Cognito)', 'Docker', 'Nginx', 'Vercel', 'Git', 'GitHub Actions'],
    },
    {
      category: 'IA & Automação',
      items: ['Google Gemini / AI Studio', 'Claude', 'Antigravity', 'Spec-Driven Development', 'Automações com IA'],
    },
    {
      category: 'Base Mobile & Outros',
      items: ['Flutter', 'Kotlin', 'Swift', 'C#'],
    },
  ] as TechGroup[],
  projects: [
    {
      id: 'drop-qi',
      title: 'Drop.QI',
      description:
        'Produto próprio em produção que publica uma curiosidade diária às 06h gerada com IA, com calendário de sequência e cofre de favoritos no navegador.',
      tags: ['Next.js', 'TypeScript', 'Gemini', 'Redis'],
      repoUrl: 'https://github.com/bernardooldz/drop.qi',
      demoUrl: 'https://drop-qi.vercel.app',
    },
    {
      id: 'voluntarize',
      title: 'Voluntarize',
      description:
        'Plataforma que conecta voluntários a ONGs. Idealizei do zero e liderei uma equipe de 7 pessoas em produto, organização e código — eleito melhor projeto da turma e um dos Projetos Destaque no We Make Software (PUC Minas).',
      tags: ['Liderança', 'Produto', 'JavaScript', 'HTML/CSS'],
      repoUrl: 'https://github.com/bernardooldz/voluntarize-demo',
      demoUrl: 'https://voluntarize-demo.vercel.app',
    },
    {
      id: 'imobiliaria-web',
      title: 'Imobiliária Web',
      description:
        'Sistema web para cadastro e controle de imóveis e inquilinos.',
      tags: ['TypeScript', 'React'],
      repoUrl: 'https://github.com/bernardooldz/imobiliaria-web',
      demoUrl: 'https://imobiliaria-web-hazel.vercel.app',
    },
  ] as ProjectItem[],
  timeline: [
    {
      id: 'drop-qi',
      period: 'Dez 2026',
      title: 'Colocando o Drop.QI no ar',
      summary:
        'Produto próprio de micro-learning no ar: uma curiosidade por dia às 06h gerada com IA, calendário de sequência e visual leve. Um projeto onde pude unir ideia, produto, design e código de ponta a ponta.',
      tags: ['Next.js', 'IA', 'Produto', 'TypeScript'],
      url: 'https://drop-qi.vercel.app',
      image: '/posts/drop-qi-home.jpg',
      imageAlt: 'Tela inicial do Drop.QI',
    },    
    {
      id: 'a-voluntarize-we-make-software',
      period: 'Set 2026',
      title: 'Voluntarize no palco do We Make Software',
      summary:
        'O Voluntarize foi eleito o melhor projeto da turma e um dos Projetos Destaque da mostra, e tive a experiência de apresentar o pitch no teatro da PUC Minas.',
      tags: ['Pitch', 'We Make Software', 'PUC Minas', 'ODS 17'],
      url: 'https://lnkd.in/p/dqdzgUxH',
      image: '/posts/voluntarize-we-make-software.jpg',
      imageAlt: 'Apresentação do projeto Voluntarize no palco do We Make Software na PUC Minas',
    },
    {
      id: 'sistemas-de-informacao-puc',
      period: 'Ago 2026',
      title: 'Início em Sistemas de Informação na PUC Minas',
      summary:
        'Iniciei a graduação em Sistemas de Informação na PUC Minas, aprofundando a base em engenharia de software, arquitetura e visão de produto em paralelo à rotina no mercado.',
      tags: ['Sistemas de Informação', 'PUC Minas', 'Produto'],
    },
    {
      id: 'voluntarize-desenvolvimento',
      period: 'Jul 2026',
      title: 'Idealização e desenvolvimento do Voluntarize',
      summary:
        'Idealizei do zero e liderei uma equipe de 7 pessoas na criação da plataforma que conecta voluntários a ONGs e causas sociais, cuidando de produto, organização e código.',
      tags: ['Liderança', 'Produto', 'JavaScript', 'Web'],
      url: 'https://github.com/bernardooldz/voluntarize-demo',
      image: '/posts/voluntarize-banner.jpg',
      imageAlt: 'Identidade visual do projeto Voluntarize',
    },
    {
      id: 'desenvolvedor-junior-up-estate',
      period: 'Jun 2026 · Atual',
      title: 'Efetivado como Desenvolvedor de Software I na UP Estate',
      summary:
        'Fui efetivado para atuar no desenvolvimento Full Stack em diferentes sistemas da plataforma, transitando entre sistemas legados, novas funcionalidades, integrações e serviços em nuvem para o mercado imobiliário.',
      tags: ['PHP', 'Laravel', 'Next.js', 'MySQL', 'AWS', 'Docker'],
      image: '/posts/up-estate.jpg',
      imageAlt: 'Bernardo Diniz na UP Estate',
    },
    {
      id: 'estagio-up-estate',
      period: 'Fev 2026 – Mai 2026',
      title: 'Início do estágio na UP Estate',
      summary:
        'Entrei como estagiário de desenvolvimento atuando na sustentação e evolução incremental dos sistemas da plataforma (legados e novos) nos fluxos de pré e pós-locação, culminando na efetivação em junho.',
      tags: ['PHP', 'Laravel', 'Next.js', 'MySQL', 'Docker'],
    },
    {
      id: 'formatura-cotemig',
      period: 'Dez 2025',
      title: 'Formatura no curso técnico do COTEMIG',
      summary:
        'Concluí o ensino médio técnico em Informática saindo 4x premiado no "The Bests of the Class" pelo desempenho acadêmico geral da turma.',
      tags: ['Web', 'Mobile', 'Informática'],
      url: 'https://lnkd.in/p/dgpE35zV',
      image: '/posts/formatura-cotemig.jpg',
      imageAlt: 'Formatura no curso técnico em Informática do COTEMIG',
    },
    {
      id: 'estagio-ti-geoestavel',
      period: 'Ago 2025 – Fev 2026',
      title: 'Estágio Full Stack na Geoestável',
      summary:
        'Conduzi, com alta autonomia, a idealização e o desenvolvimento completo do MVP de um sistema web interno de gestão de projetos e alocação de equipes para substituir planilhas, com API em NestJS/Prisma/PostgreSQL, dashboards em Next.js e algoritmo de distribuição de carga.',
      tags: ['Next.js', 'NestJS', 'TypeScript', 'PostgreSQL', 'Docker'],
    },
    {
      id: 'minas-summit-2025',
      period: 'Jun 2025',
      title: 'Meu primeiro pitch em banca no Minas Summit 2025',
      summary:
        'Subi diante de uma banca avaliadora no Minas Summit para apresentar o Museu do Colecionismo, uma rede social para colecionadores que desenvolvemos no 3º ano do COTEMIG. Mais do que o frio na barriga, o melhor daquele dia foi a sensação de defender algo que eu mesmo estava construindo.',
      tags: ['Pitch', 'Produto', 'Inovação'],
      url: 'https://lnkd.in/p/dDeD3Gkp',
      image: '/posts/minas-summit-2025.jpg',
      imageAlt: 'Pitch no Palco Mineirão durante o Minas Summit 2025',
    },
    {
      id: 'cotemig-terceiro-ano',
      period: '2025',
      title: '3º ano no COTEMIG: foco em Web e Mobile',
      summary:
        'Ano mais intenso do técnico, botando a mão na massa em apps mobile, interfaces web e projetos mais completos do começo ao fim.',
      tags: ['Flutter', 'Kotlin', 'Swift', 'TypeScript'],
    },
    {
      id: 'ferias-react-2024-2025',
      period: 'Dez 2024 – Jan 2025',
      title: 'Férias mergulhando sozinho em React',
      summary:
        'Aproveitei as férias de 2024 pra 2025 pra estudar React por conta própria, entender componentização e começar a construir meus primeiros projetos front-end de verdade.',
      tags: ['React', 'JavaScript', 'CSS', 'Front-end'],
    },
    {
      id: 'entrada-cotemig-2024',
      period: '2024',
      title: 'Entrando no COTEMIG: descobrindo um novo mundo',
      summary:
        'Onde tudo virou chave. Tive meu primeiro contato sério com lógica de programação usando C#, banco de dados com MySQL e interfaces web, percebendo que era isso que eu queria fazer.',
      tags: ['C#', 'MySQL', 'Lógica', 'HTML', 'CSS'],
    },
  ] as TimelineItem[],
};
