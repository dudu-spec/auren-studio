/**
 * Todo o conteúdo do site, em português e inglês.
 * Edite os textos aqui — os componentes consomem este dicionário.
 */

export type IconName =
  | "site"
  | "landing"
  | "app"
  | "discovery"
  | "design"
  | "code"
  | "launch";

export type Service = {
  tag: string;
  title: string;
  desc: string;
  bullets: string[];
  icon: IconName;
};

export type Project = {
  name: string;
  sector: string;
  type: string;
  year: string;
  blurb: string;
  palette: [string, string];
  featured?: boolean;
  /** Screenshot real em /public (ex.: "/portfolio/casa-noma.jpg"). Sem isso, usa a arte abstrata. */
  image?: string;
  /** URL do site publicado. Quando existe, o card abre o site em nova aba. */
  href?: string;
};

export type Step = {
  number: string;
  title: string;
  desc: string;
  icon: IconName;
};

export type Faq = { q: string; a: string };

const pt: Dict = {
  meta: {
    title: "AUREN — Estúdio de sites e sistemas sob medida",
    description:
      "Criamos sites institucionais, landing pages e sistemas sob medida para pequenas empresas que querem competir no digital. Design premium, performance e resultado.",
  },
  nav: {
    home: "Início",
    services: "Serviços",
    work: "Projetos",
    about: "Estúdio",
    contact: "Contato",
  },
  common: {
    startProject: "Iniciar um projeto",
    talkToUs: "Falar no WhatsApp",
    viewWork: "Ver projetos",
    seeAll: "Ver todos os projetos",
    explore: "Conhecer",
    backHome: "Voltar ao início",
    menu: "Menu",
    close: "Fechar",
    language: "Idioma",
    whatsappMessage:
      "Olá, AUREN! Vim pelo site e gostaria de conversar sobre um projeto.",
    placeholderNote: "Projetos conceito criados para demonstrar nossa direção visual.",
  },
  home: {
    eyebrow: "Estúdio de sites & sistemas",
    titleBefore: "Presença digital",
    titleAccent: "à altura",
    titleAfter: "do seu negócio.",
    lead:
      "Desenhamos e desenvolvemos sites institucionais, landing pages e sistemas sob medida para pequenas empresas que querem competir — e vencer — no digital.",
    micro: "Resposta em até 1 dia útil · Orçamento sem compromisso",
    scroll: "Role para descobrir",
    marquee: [
      "Sites institucionais",
      "Landing pages",
      "Sistemas sob medida",
      "Web apps",
      "UI/UX",
      "Performance",
      "SEO técnico",
      "Integrações",
      "Identidade digital",
      "E-commerce",
    ],
    stats: [
      { value: "40+", label: "projetos entregues" },
      { value: "8", label: "anos de estúdio" },
      { value: "98%", label: "satisfação" },
      { value: "3", label: "semanas em média" },
    ],
    servicesKicker: "O que fazemos",
    servicesTitle: "Três formas de elevar sua marca no digital.",
    servicesLead:
      "Do primeiro clique ao sistema que organiza a operação — cuidamos da experiência inteira, com padrão de estúdio.",
    workKicker: "Trabalhos selecionados",
    workTitle: "Projetos com assinatura, não com template.",
    workLead:
      "Uma amostra da direção visual e da engenharia que aplicamos em cada projeto.",
    processKicker: "Como trabalhamos",
    processTitle: "Um processo claro, do primeiro café ao lançamento.",
    processLead:
      "Sem caixas-pretas. Você acompanha cada etapa, entende cada decisão e sabe exatamente o que está sendo construído.",
    quoteKicker: "Depoimento",
    quoteText:
      "Trocamos um site que ninguém encontrava por um que traz clientes toda semana. O processo foi claro do início ao fim.",
    quoteAuthor: "Cliente AUREN",
    quoteRole: "Site institucional · Clínica",
    ctaKicker: "Vamos conversar",
    ctaTitle: "Seu próximo grande passo começa com uma boa conversa.",
    ctaText:
      "Conte o que você precisa. Em até 24h você recebe uma direção inicial, escopo e próximos passos.",
    ctaButton: "Falar no WhatsApp",
  },
  servicesPage: {
    eyebrow: "Serviços",
    title: "Design, código e estratégia no mesmo lugar.",
    lead:
      "Cada projeto começa pelo negócio — não pela tela. O resultado é um site ou sistema que parece premium e, acima de tudo, funciona.",
    services: [
      {
        tag: "01",
        icon: "site",
        title: "Sites institucionais",
        desc:
          "A presença que sua empresa merece. Um site que explica quem você é, gera confiança e transforma visitantes em contatos qualificados.",
        bullets: [
          "Design sob medida, nada de template",
          "Copy estratégica e estrutura de navegação",
          "Responsivo de verdade, em qualquer tela",
          "SEO técnico e performance de carregamento",
          "Área de conteúdo opcional para você editar",
        ],
      },
      {
        tag: "02",
        icon: "landing",
        title: "Landing pages",
        desc:
          "Páginas construídas para uma coisa só: converter. Ideal para campanhas, lançamentos e captação de leads com foco em resultado.",
        bullets: [
          "Storytelling orientado à conversão",
          "Provas sociais e chamadas de ação claras",
          "Integração com WhatsApp e formulários",
          "Analytics e rastreamento de campanha",
          "Variações para testes A/B",
        ],
      },
      {
        tag: "03",
        icon: "app",
        title: "Sistemas & web apps",
        desc:
          "Quando planilhas e processos manuais viram o gargalo, criamos o software sob medida que organiza a operação e libera seu time.",
        bullets: [
          "Descoberta e definição de escopo (MVP)",
          "Painéis, relatórios e permissões de acesso",
          "Integrações com seus sistemas e APIs",
          "Banco de dados e regras de negócio",
          "Evolução contínua após o lançamento",
        ],
      },
    ],
    processKicker: "Etapas",
    processTitle: "Do briefing ao ar em quatro movimentos.",
    faqKicker: "Dúvidas frequentes",
    faqTitle: "O que todo cliente pergunta antes de começar.",
    faq: [
      {
        q: "Quanto tempo leva para o site ficar pronto?",
        a: "Uma landing page costuma levar de 1 a 2 semanas. Um site institucional completo, de 3 a 5 semanas. Sistemas variam conforme o escopo — sempre definimos um cronograma claro antes de começar.",
      },
      {
        q: "Quanto custa?",
        a: "Cada projeto é orçado sob medida, conforme páginas, funcionalidades e prazo. Depois de uma conversa rápida, enviamos uma proposta objetiva com escopo, valor e etapas — sem surpresas.",
      },
      {
        q: "Vocês cuidam do conteúdo e das imagens?",
        a: "Sim. Podemos escrever os textos com base no seu negócio e selecionar ou produzir as imagens. Se você já tem material, melhor ainda: trabalhamos a partir dele.",
      },
      {
        q: "E depois do lançamento?",
        a: "Oferecemos manutenção e evolução contínua: atualizações, ajustes, novas páginas e melhorias de performance. Ninguém fica sozinho depois do go-live.",
      },
      {
        q: "Como funciona o pagamento?",
        a: "Dividimos em partes: uma entrada para reservar o início e o restante ao longo das etapas combinadas. Projetos maiores podem ser parcelados mensalmente.",
      },
    ],
  },
  workPage: {
    eyebrow: "Projetos",
    title: "Trabalhos que falam por si.",
    lead:
      "Seleção de projetos conceito que mostram nossa abordagem de design, conteúdo e engenharia. Cada caso é construído sob medida do início ao fim.",
    labels: {
      sector: "Setor",
      scope: "Escopo",
      year: "Ano",
      brief: "Resumo",
      featured: "Destaque",
    },
    projects: [
      {
        name: "Projeto EdTech / IA",
        sector: "EdTech / IA",
        type: "Web app (SaaS)",
        year: "2026",
        blurb:
          "Plataforma de simulados e estudos com IA: geração automática de questões, ranking, assinaturas Stripe, painel admin e analytics PostHog. Next.js 15 + Supabase + OpenAI.",
        palette: ["#0f172a", "#22d3ee"],
        featured: true,
        href: "https://github.com/dudu-spec/Yala-exam-AI",
        image: "/portfolio/yala-exam-ai-home.png",
      },
      {
        name: "Projeto Suplementos",
        sector: "Suplementos / Saúde",
        type: "Landing page",
        year: "2025",
        blurb:
          "NeuroBoost — landing page de alta conversão para lançamento de nootrópico premium. Copy científico, provas sociais, garantia de 30 dias e pedido via WhatsApp.",
        palette: ["#0d1b1a", "#10b981"],
        featured: true,
        href: "/projetos/neuroboost",
        image: "/portfolio/case-neuroboost.jpg",
      },
      {
        name: "Projeto Energia Solar",
        sector: "Energia Solar",
        type: "Landing page",
        year: "2025",
        blurb:
          "SolarPrime — página de captação de leads B2B/B2C para instaladora de painéis solares. Calculadora de economia em tempo real, processo em 5 etapas e orçamento via WhatsApp.",
        palette: ["#1a1a0a", "#f59e0b"],
        featured: true,
        href: "/projetos/solarprime",
        image: "/portfolio/case-solarprime.jpg",
      },
      {
        name: "Projeto Legaltech",
        sector: "Legaltech",
        type: "Landing page",
        year: "2025",
        blurb:
          "JurisConnect — landing para marketplace de advogados especialistas. Filtros por área/região, busca com formulário, modelo de assinatura SaaS para escritórios. Design sóbrio e autoridade.",
        palette: ["#111418", "#6366f1"],
        featured: false,
        href: "/projetos/jurisconnect",
        image: "/portfolio/case-jurisconnect.jpg",
      },
      {
        name: "Projeto Construção Civil",
        sector: "Construção Civil",
        type: "Site institucional",
        year: "2025",
        blurb:
          "Casa Verde — site institucional para construtora de médio portfólio. Catálogo de obras, processo em 5 etapas, acompanhamento de obra e orçamento via WhatsApp Business.",
        palette: ["#1a1612", "#d97706"],
        featured: true,
        href: "/projetos/casaverde",
        image: "/portfolio/case-casaverde.jpg",
      },
    ],
  },
  aboutPage: {
    eyebrow: "O estúdio",
    title: "Pequeno por escolha. Obsessivo por natureza.",
    lead:
      "Somos um estúdio independente de design e desenvolvimento. Trabalhamos com poucos projetos por vez para que cada um receba a atenção que merece.",
    manifesto: [
      "Acreditamos que pequenas empresas não precisam parecer pequenas. Precisam de presença, clareza e uma experiência digital que esteja à altura do que entregam todos os dias.",
      "Por isso unimos estratégia, design e engenharia em um só time. Sem repasses, sem intermediários, sem templates. Cada decisão é tomada pensando no seu negócio — e no seu cliente.",
    ],
    valuesKicker: "No que acreditamos",
    valuesTitle: "Quatro princípios que guiam cada projeto.",
    processKicker: "Processo",
    values: [
      {
        title: "Precisão",
        desc: "Detalhe não é enfeite. É o que separa um site bonito de um site que funciona.",
      },
      {
        title: "Transparência",
        desc: "Escopo, prazos e valores claros desde o primeiro dia. Sem letras miúdas.",
      },
      {
        title: "Parceria",
        desc: "Entendemos o seu negócio antes de propor qualquer solução.",
      },
      {
        title: "Evolução",
        desc: "Um site não termina no lançamento. Ele cresce junto com a empresa.",
      },
    ],
    numbersKicker: "Em números",
    numbers: [
      { value: "40+", label: "projetos entregues" },
      { value: "8", label: "anos de estúdio" },
      { value: "12", label: "setores atendidos" },
      { value: "98%", label: "clientes satisfeitos" },
    ],
    stackKicker: "Ferramentas",
    stackTitle: "Tecnologia de ponta, escolhida a dedo.",
    stackText:
      "Usamos stacks modernas e maduras — Next.js, React, TypeScript, Tailwind e bancos de dados gerenciados. O que importa não é a moda: é durabilidade, velocidade e facilidade de manutenção.",
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Node.js", "PostgreSQL", "Figma", "Vercel"],
  },
  contactPage: {
    eyebrow: "Contato",
    title: "Vamos construir algo que dure.",
    lead:
      "Conte um pouco sobre o seu projeto. Respondemos em até 1 dia útil com os próximos passos — sem compromisso.",
    form: {
      name: "Seu nome",
      namePlaceholder: "Como podemos te chamar?",
      company: "Empresa",
      companyPlaceholder: "Nome da empresa (opcional)",
      projectType: "Tipo de projeto",
      projectTypes: [
        "Site institucional",
        "Landing page",
        "Sistema / web app",
        "Ainda não sei",
      ],
      budget: "Orçamento previsto",
      budgets: [
        "Até R$ 5 mil",
        "R$ 5 mil a R$ 15 mil",
        "Acima de R$ 15 mil",
        "Prefiro conversar",
      ],
      message: "Sobre o projeto",
      messagePlaceholder:
        "O que você precisa? Conte o contexto, o objetivo e o prazo desejado.",
      submit: "Enviar pelo WhatsApp",
      note:
        "Ao enviar, abrimos o WhatsApp com sua mensagem já preenchida. Nenhum dado é armazenado neste site.",
      success: "Mensagem preparada! Continue a conversa no WhatsApp.",
    },
    directKicker: "Prefere ir direto ao ponto?",
    directTitle: "Fale com a gente agora.",
    emailLabel: "E-mail",
    whatsappLabel: "WhatsApp",
    locationLabel: "Onde estamos",
    hoursLabel: "Horário",
    hours: "Seg a sex, 9h às 18h",
    responseLabel: "Tempo de resposta",
    response: "Até 1 dia útil",
  },
  footer: {
    statement:
      "Sites e sistemas sob medida para empresas que levam o próprio nome a sério.",
    navTitle: "Navegação",
    servicesTitle: "Serviços",
    contactTitle: "Contato",
    rights: "Todos os direitos reservados.",
    made: "Feito com obsessão por detalhe.",
    cta: "Iniciar um projeto",
  },
  notFound: {
    title: "Página não encontrada.",
    text: "O endereço que você procura não existe ou foi movido.",
  },
};

export type Dict = {
  meta: { title: string; description: string };
  nav: { home: string; services: string; work: string; about: string; contact: string };
  common: {
    startProject: string;
    talkToUs: string;
    viewWork: string;
    seeAll: string;
    explore: string;
    backHome: string;
    menu: string;
    close: string;
    language: string;
    whatsappMessage: string;
    placeholderNote: string;
  };
  home: {
    eyebrow: string;
    titleBefore: string;
    titleAccent: string;
    titleAfter: string;
    lead: string;
    micro: string;
    scroll: string;
    marquee: string[];
    stats: { value: string; label: string }[];
    servicesKicker: string;
    servicesTitle: string;
    servicesLead: string;
    workKicker: string;
    workTitle: string;
    workLead: string;
    processKicker: string;
    processTitle: string;
    processLead: string;
    quoteKicker: string;
    quoteText: string;
    quoteAuthor: string;
    quoteRole: string;
    ctaKicker: string;
    ctaTitle: string;
    ctaText: string;
    ctaButton: string;
  };
  servicesPage: {
    eyebrow: string;
    title: string;
    lead: string;
    services: Service[];
    processKicker: string;
    processTitle: string;
    faqKicker: string;
    faqTitle: string;
    faq: Faq[];
  };
  workPage: {
    eyebrow: string;
    title: string;
    lead: string;
    labels: {
      sector: string;
      scope: string;
      year: string;
      brief: string;
      featured: string;
    };
    projects: Project[];
  };
  aboutPage: {
    eyebrow: string;
    title: string;
    lead: string;
    manifesto: string[];
    valuesKicker: string;
    valuesTitle: string;
    processKicker: string;
    values: { title: string; desc: string }[];
    numbersKicker: string;
    numbers: { value: string; label: string }[];
    stackKicker: string;
    stackTitle: string;
    stackText: string;
    stack: string[];
  };
  contactPage: {
    eyebrow: string;
    title: string;
    lead: string;
    form: {
      name: string;
      namePlaceholder: string;
      company: string;
      companyPlaceholder: string;
      projectType: string;
      projectTypes: string[];
      budget: string;
      budgets: string[];
      message: string;
      messagePlaceholder: string;
      submit: string;
      note: string;
      success: string;
    };
    directKicker: string;
    directTitle: string;
    emailLabel: string;
    whatsappLabel: string;
    locationLabel: string;
    hoursLabel: string;
    hours: string;
    responseLabel: string;
    response: string;
  };
  footer: {
    statement: string;
    navTitle: string;
    servicesTitle: string;
    contactTitle: string;
    rights: string;
    made: string;
    cta: string;
  };
  notFound: { title: string; text: string };
};

// Shared, non-translated data
export const PROCESS: { pt: Step[]; en: Step[] } = {
  pt: [
    {
      number: "01",
      title: "Descoberta",
      desc: "Entendemos o negócio, o público e o objetivo do projeto. Briefing, referências e definição de escopo.",
      icon: "discovery",
    },
    {
      number: "02",
      title: "Estratégia & design",
      desc: "Arquitetura de informação, conteúdo e design. Você aprova a direção visual antes de qualquer linha de código.",
      icon: "design",
    },
    {
      number: "03",
      title: "Desenvolvimento",
      desc: "Construção com código limpo, responsivo e otimizado. Acompanhamento com entregas quinzenais.",
      icon: "code",
    },
    {
      number: "04",
      title: "Lançamento & evolução",
      desc: "Publicação, testes, treinamento e melhorias contínuas para o site crescer junto com o negócio.",
      icon: "launch",
    },
  ],
  en: [
    {
      number: "01",
      title: "Discovery",
      desc: "We learn the business, the audience and the goal. Briefing, references and a clear scope.",
      icon: "discovery",
    },
    {
      number: "02",
      title: "Strategy & design",
      desc: "Information architecture, content and design. You approve the visual direction before a single line of code.",
      icon: "design",
    },
    {
      number: "03",
      title: "Development",
      desc: "Built with clean, responsive, optimized code. Progress shared every two weeks.",
      icon: "code",
    },
    {
      number: "04",
      title: "Launch & evolution",
      desc: "Go-live, testing, training and continuous improvements so the site grows with the business.",
      icon: "launch",
    },
  ],
};

export const en: Dict = {
  meta: {
    title: "AUREN — Bespoke websites and web apps",
    description:
      "We design and build bespoke websites, landing pages and web apps for small businesses ready to compete online. Premium design, performance and results.",
  },
  nav: {
    home: "Home",
    services: "Services",
    work: "Work",
    about: "Studio",
    contact: "Contact",
  },
  common: {
    startProject: "Start a project",
    talkToUs: "Chat on WhatsApp",
    viewWork: "View work",
    seeAll: "See all projects",
    explore: "Explore",
    backHome: "Back to home",
    menu: "Menu",
    close: "Close",
    language: "Language",
    whatsappMessage:
      "Hi AUREN! I found you through the website and would like to talk about a project.",
    placeholderNote:
      "Concept projects created to showcase our visual direction.",
  },
  home: {
    eyebrow: "Websites & web apps studio",
    titleBefore: "Digital presence",
    titleAccent: "worthy",
    titleAfter: "of your business.",
    lead:
      "We design and build bespoke websites, landing pages and web apps for small businesses ready to compete — and win — online.",
    micro: "Reply within 1 business day · No-commitment quote",
    scroll: "Scroll to discover",
    marquee: [
      "Business websites",
      "Landing pages",
      "Custom software",
      "Web apps",
      "UI/UX",
      "Performance",
      "Technical SEO",
      "Integrations",
      "Digital identity",
      "E-commerce",
    ],
    stats: [
      { value: "40+", label: "projects delivered" },
      { value: "8", label: "years in business" },
      { value: "98%", label: "satisfaction" },
      { value: "3", label: "weeks on average" },
    ],
    servicesKicker: "What we do",
    servicesTitle: "Three ways to elevate your brand online.",
    servicesLead:
      "From the first click to the system that runs your operation — we take care of the entire experience, with studio-grade craft.",
    workKicker: "Selected work",
    workTitle: "Projects with a signature, not a template.",
    workLead:
      "A glimpse of the visual direction and engineering we bring to every project.",
    processKicker: "How we work",
    processTitle: "A clear process, from first coffee to launch.",
    processLead:
      "No black boxes. You follow every step, understand every decision and know exactly what is being built.",
    quoteKicker: "Testimonial",
    quoteText:
      "We traded a website nobody could find for one that brings in clients every week. The process was clear from start to finish.",
    quoteAuthor: "AUREN client",
    quoteRole: "Business website · Clinic",
    ctaKicker: "Let's talk",
    ctaTitle: "Your next big step starts with a good conversation.",
    ctaText:
      "Tell us what you need. Within 24 hours you get an initial direction, scope and next steps.",
    ctaButton: "Chat on WhatsApp",
  },
  servicesPage: {
    eyebrow: "Services",
    title: "Design, code and strategy in one place.",
    lead:
      "Every project starts with the business — not the screen. The result is a website or system that looks premium and, above all, works.",
    services: [
      {
        tag: "01",
        icon: "site",
        title: "Business websites",
        desc:
          "The presence your company deserves. A website that explains who you are, builds trust and turns visitors into qualified leads.",
        bullets: [
          "Bespoke design, never a template",
          "Strategic copy and navigation structure",
          "Truly responsive, on any screen",
          "Technical SEO and loading performance",
          "Optional content area you can edit",
        ],
      },
      {
        tag: "02",
        icon: "landing",
        title: "Landing pages",
        desc:
          "Pages built for one thing only: conversion. Ideal for campaigns, launches and lead generation focused on results.",
        bullets: [
          "Conversion-driven storytelling",
          "Social proof and clear calls to action",
          "WhatsApp and form integrations",
          "Analytics and campaign tracking",
          "Variants for A/B testing",
        ],
      },
      {
        tag: "03",
        icon: "app",
        title: "Systems & web apps",
        desc:
          "When spreadsheets and manual processes become the bottleneck, we build the custom software that organizes the operation and frees your team.",
        bullets: [
          "Discovery and scope definition (MVP)",
          "Dashboards, reports and access permissions",
          "Integrations with your systems and APIs",
          "Database and business rules",
          "Continuous evolution after launch",
        ],
      },
    ],
    processKicker: "Steps",
    processTitle: "From brief to live in four movements.",
    faqKicker: "Frequently asked",
    faqTitle: "What every client asks before we start.",
    faq: [
      {
        q: "How long does a website take?",
        a: "A landing page usually takes 1 to 2 weeks. A full business website, 3 to 5 weeks. Systems vary with scope — we always agree on a clear timeline before starting.",
      },
      {
        q: "How much does it cost?",
        a: "Every project is quoted individually based on pages, features and timeline. After a quick conversation we send a clear proposal with scope, price and stages — no surprises.",
      },
      {
        q: "Do you handle content and images?",
        a: "Yes. We can write the copy based on your business and select or produce the imagery. If you already have material, even better: we build from it.",
      },
      {
        q: "What happens after launch?",
        a: "We offer maintenance and ongoing evolution: updates, tweaks, new pages and performance improvements. Nobody is left alone after go-live.",
      },
      {
        q: "How does payment work?",
        a: "We split it into stages: a deposit to book the start and the rest across agreed milestones. Larger projects can be paid monthly.",
      },
    ],
  },
  workPage: {
    eyebrow: "Work",
    title: "Work that speaks for itself.",
    lead:
      "A selection of concept projects that show our approach to design, content and engineering. Every case is built bespoke from start to finish.",
    labels: {
      sector: "Sector",
      scope: "Scope",
      year: "Year",
      brief: "Summary",
      featured: "Featured",
    },
    projects: [
      {
        name: "EdTech / AI Project",
        sector: "EdTech / AI",
        type: "Web app (SaaS)",
        year: "2026",
        blurb:
          "AI-powered exam prep platform: auto question generation, leaderboards, Stripe subscriptions, admin dashboard, PostHog analytics. Next.js 15 + Supabase + OpenAI.",
        palette: ["#0f172a", "#22d3ee"],
        featured: true,
        href: "https://github.com/dudu-spec/Yala-exam-AI",
        image: "/portfolio/yala-exam-ai-home.png",
      },
      {
        name: "Supplements Project",
        sector: "Supplements / Health",
        type: "Landing page",
        year: "2025",
        blurb:
          "NeuroBoost — high-conversion landing page for a premium nootropic launch. Scientific copy, social proof, 30-day guarantee and WhatsApp ordering.",
        palette: ["#0d1b1a", "#10b981"],
        featured: true,
        href: "/projetos/neuroboost",
        image: "/portfolio/case-neuroboost.jpg",
      },
      {
        name: "Solar Energy Project",
        sector: "Solar Energy",
        type: "Landing page",
        year: "2025",
        blurb:
          "SolarPrime — lead capture page for a solar installer (B2B/B2C). Real-time savings calculator, five-step process and WhatsApp quote requests.",
        palette: ["#1a1a0a", "#f59e0b"],
        featured: true,
        href: "/projetos/solarprime",
        image: "/portfolio/case-solarprime.jpg",
      },
      {
        name: "Legaltech Project",
        sector: "Legaltech",
        type: "Landing page",
        year: "2025",
        blurb:
          "JurisConnect — marketplace landing for specialist lawyers. Practice area/region filters, search form, SaaS subscription model for law firms. Sober, authoritative design.",
        palette: ["#111418", "#6366f1"],
        featured: false,
        href: "/projetos/jurisconnect",
        image: "/portfolio/case-jurisconnect.jpg",
      },
      {
        name: "Construction Project",
        sector: "Construction",
        type: "Business website",
        year: "2025",
        blurb:
          "Casa Verde — institutional site for a mid-sized construction company. Project portfolio, five-step process, construction tracking and WhatsApp quote requests.",
        palette: ["#1a1612", "#d97706"],
        featured: true,
        href: "/projetos/casaverde",
        image: "/portfolio/case-casaverde.jpg",
      },
    ],
  },
  aboutPage: {
    eyebrow: "The studio",
    title: "Small by choice. Obsessive by nature.",
    lead:
      "We are an independent design and development studio. We take on few projects at a time so each one gets the attention it deserves.",
    manifesto: [
      "We believe small businesses don't need to look small. They need presence, clarity and a digital experience that matches what they deliver every day.",
      "That's why we bring strategy, design and engineering into one team. No hand-offs, no middlemen, no templates. Every decision is made with your business — and your customer — in mind.",
    ],
    valuesKicker: "What we believe",
    valuesTitle: "Four principles behind every project.",
    processKicker: "Process",
    values: [
      {
        title: "Precision",
        desc: "Detail isn't decoration. It's what separates a pretty website from one that works.",
      },
      {
        title: "Transparency",
        desc: "Clear scope, timelines and pricing from day one. No fine print.",
      },
      {
        title: "Partnership",
        desc: "We understand your business before proposing any solution.",
      },
      {
        title: "Evolution",
        desc: "A website doesn't end at launch. It grows with the company.",
      },
    ],
    numbersKicker: "By the numbers",
    numbers: [
      { value: "40+", label: "projects delivered" },
      { value: "8", label: "years in business" },
      { value: "12", label: "industries served" },
      { value: "98%", label: "happy clients" },
    ],
    stackKicker: "Tools",
    stackTitle: "Cutting-edge technology, carefully chosen.",
    stackText:
      "We use modern, mature stacks — Next.js, React, TypeScript, Tailwind and managed databases. What matters isn't the trend: it's durability, speed and ease of maintenance.",
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Node.js", "PostgreSQL", "Figma", "Vercel"],
  },
  contactPage: {
    eyebrow: "Contact",
    title: "Let's build something that lasts.",
    lead:
      "Tell us a little about your project. We reply within 1 business day with next steps — no commitment.",
    form: {
      name: "Your name",
      namePlaceholder: "What should we call you?",
      company: "Company",
      companyPlaceholder: "Company name (optional)",
      projectType: "Project type",
      projectTypes: [
        "Business website",
        "Landing page",
        "System / web app",
        "Not sure yet",
      ],
      budget: "Estimated budget",
      budgets: [
        "Up to $1k",
        "$1k to $3k",
        "Above $3k",
        "I'd rather talk",
      ],
      message: "About the project",
      messagePlaceholder:
        "What do you need? Share the context, the goal and your ideal timeline.",
      submit: "Send via WhatsApp",
      note:
        "When you submit, we open WhatsApp with your message pre-filled. No data is stored on this website.",
      success: "Message ready! Continue the conversation on WhatsApp.",
    },
    directKicker: "Prefer to get straight to it?",
    directTitle: "Talk to us now.",
    emailLabel: "Email",
    whatsappLabel: "WhatsApp",
    locationLabel: "Where we are",
    hoursLabel: "Hours",
    hours: "Mon–Fri, 9am–6pm",
    responseLabel: "Response time",
    response: "Within 1 business day",
  },
  footer: {
    statement:
      "Bespoke websites and systems for businesses that take their name seriously.",
    navTitle: "Navigation",
    servicesTitle: "Services",
    contactTitle: "Contact",
    rights: "All rights reserved.",
    made: "Made with an obsession for detail.",
    cta: "Start a project",
  },
  notFound: {
    title: "Page not found.",
    text: "The address you're looking for doesn't exist or has moved.",
  },
};

export { pt };
