import type { Locale } from './i18n';

export interface Project {
  title: string;
  subtitle?: string;
  role?: string;
  status?: string;
  problem?: string;
  description: string;
  skills: string[];
  poster: {
    initials: string;
    hue: number;
  };
  logo?: string;
  logoBackground?: string;
  logoFit?: 'contain' | 'cover';
  liveUrl?: string;
  repoUrl?: string;
  storeUrl?: string;
  liveLabel?: string;
  repoLabel?: string;
  storeLabel?: string;
  inProgress?: boolean;
  year?: string;
}

export const projects: Project[] = [
  {
    title: 'Kentro Backup',
    subtitle: 'Backup e pesquisa de +7 mil conversas no WhatsApp',
    role: 'Desenvolvedor Full-Stack e Automação',
    status: 'Entregue · Em produção',
    problem:
      'Farmácia de manipulação precisava de backup confiável, filtros amplos e busca rápida em milhares de conversas de atendimento no WhatsApp com clientes novos todos os dias.',
    description:
      'Construí backup e pesquisa de mais de 7 mil conversas com sincronização automática a cada 5 minutos, busca full-text, OCR e classificação com IA, além de evolução contínua.',
    skills: ['react', 'typescript', 'nodejs', 'supabase', 'postgresql', 'evolutionApi', 'docker', 'vps'],
    poster: { initials: 'KB', hue: 160 },
    year: '2026',
  },
  {
    title: 'Zero1',
    subtitle: 'App Android em tablet e estoque via WhatsApp com IA',
    role: 'Desenvolvedor Full-Stack e Automação',
    status: 'Em uso na operação',
    problem:
      'Hamburgueria precisava conferir item a item no balcão, sofrendo com controle manual de estoque e rupturas inesperadas.',
    description:
      'Desenvolvi app Android usado pelos donos em tablet para controlar todo o estoque e atendimento por WhatsApp com IA para adição e subtração de itens no banco de dados, com alertas automáticos via n8n, Evolution API, Docker e VPS.',
    skills: ['android', 'kotlin', 'typescript', 'nodejs', 'n8n', 'evolutionApi', 'postgresql', 'docker', 'vps'],
    poster: { initials: 'Z1', hue: 25 },
    year: '2026',
  },
  {
    title: 'Shopify front-end próprio',
    subtitle: 'Ecommerce headless integrado à Shopify',
    role: 'Desenvolvedor Full-Stack',
    status: 'Entregue · Em produção',
    problem:
      'Operação de ecommerce precisava de layout próprio e navegação mais rápida sem abrir mão do painel, catálogo e checkout da Shopify.',
    description:
      'Construí uma loja virtual com front-end próprio sob medida integrado à Shopify, unindo identidade visual exclusiva e gestão centralizada.',
    skills: ['react', 'nextjs', 'typescript', 'shopify'],
    poster: { initials: 'SH', hue: 135 },
    year: '2026',
  },
  {
    title: 'CVE Simulados',
    subtitle: 'Plataforma de simulados para condutor de veículo de emergência',
    role: 'Desenvolvedor Full-Stack',
    status: 'Publicado no GitHub',
    problem:
      'Candidatos a condutor de veículo de emergência precisavam de um ambiente estruturado para praticar questões reais e acompanhar a evolução.',
    description:
      'Entreguei plataforma de treino com banco de 150 questões, simulados de 30 questões, painel de desempenho e ranking.',
    skills: ['nextjs', 'typescript', 'supabase'],
    poster: { initials: 'CV', hue: 195 },
    repoUrl: 'https://github.com/carlosblouzada/cve',
    repoLabel: 'Ver no GitHub',
    year: '2026',
  },
  {
    title: 'Concurso Inteligente',
    subtitle: 'Estudos adaptativos com extração de questões por IA e OCR',
    role: 'Desenvolvedor Full-Stack',
    status: 'Entregue',
    problem:
      'Organizar provas e questões manualmente para estudo adaptativo consumia muito tempo e gerava gargalo de curadoria.',
    description:
      'Criei plataforma de estudos adaptativos com extração automatizada de questões por IA e OCR, com fluxo de revisão humana antes da publicação.',
    skills: ['react', 'typescript', 'supabase', 'postgresql'],
    poster: { initials: 'CI', hue: 235 },
    year: '2026',
  },
  {
    title: 'inRun',
    subtitle: 'Aplicativo de corrida offline-first com GPS em segundo plano',
    role: 'Desenvolvedor Mobile & Full-Stack',
    status: 'Em desenvolvimento',
    inProgress: true,
    problem:
      'Corredores precisam registrar treinos, splits e recordes pessoais de forma confiável mesmo sem conexão durante o percurso.',
    description:
      'Aplicativo de corrida offline-first com rastreamento GPS em segundo plano, splits, recordes pessoais e dados geoespaciais.',
    skills: ['reactNative', 'expo', 'typescript', 'supabase', 'postgis'],
    poster: { initials: 'IR', hue: 12 },
    year: '2026',
  },
  {
    title: 'my-first-mcp',
    subtitle: 'Servidor MCP (Model Context Protocol)',
    role: 'Desenvolvedor IA & MCP',
    status: 'Publicado no GitHub',
    problem:
      'Conectar assistentes de IA a ferramentas e dados locais de forma padronizada, segura e reutilizável.',
    description:
      'Servidor MCP em Python com Tools, Resources por URI e Prompt, testado no MCP Inspector e publicado no GitHub após certificações MCP na Claude Academy.',
    skills: ['python', 'mcp', 'git'],
    poster: { initials: 'MC', hue: 265 },
    repoUrl: 'https://github.com/carlosblouzada/my-first-mcp',
    repoLabel: 'Ver no GitHub',
    year: '2026',
  },
  {
    title: 'InRumo',
    subtitle: 'Inteligência para motoristas de aplicativo',
    role: 'Cofundador & Desenvolvedor',
    status: 'Em produção · Google Play',
    problem:
      'Motoristas de aplicativo tinham dificuldade para calcular lucro real por corrida, controlar custos e tomar decisões operacionais com base em dados.',
    description:
      'Plataforma SaaS e aplicativo publicados na Google Play para gestão financeira de motoristas de aplicativo, com análise de corridas, cálculo de lucro real e inteligência operacional em tempo real.',
    skills: ['react', 'typescript', 'nodejs', 'postgresql'],
    poster: { initials: 'IN', hue: 35 },
    logo: '/images/products/inrumo.png',
    logoBackground: '#2c343f',
    liveUrl: 'https://inrumo.io',
    liveLabel: 'Ver site',
    storeUrl: 'https://play.google.com/store/apps/details?id=com.vemos.inrumo',
    storeLabel: 'Google Play',
    year: '2026',
  },
  {
    title: 'Louzada Tech',
    subtitle: 'Sistemas sob medida, automações e agentes de IA',
    role: 'Fundador & Desenvolvedor Full-Stack',
    status: 'Ativo · CNPJ',
    problem:
      'Empresas com processos repetitivos, atendimento desorganizado ou sistemas engessados precisando de entrega técnica direta e suporte confiável.',
    description:
      'Atuação própria entregando sistemas sob medida, ecommerce Shopify, automações com n8n e Evolution API, agentes de IA no WhatsApp e suporte de TI.',
    skills: ['react', 'nextjs', 'typescript', 'nodejs', 'php', 'python', 'n8n', 'mcp'],
    poster: { initials: 'LT', hue: 210 },
    logo: '/images/products/louzada-tech.png',
    logoBackground: '#050b18',
    logoFit: 'cover',
    liveUrl: 'https://louzadatech.com',
    liveLabel: 'Ver site',
    year: '2025',
  },
];

export const projectsEn: Project[] = [
  {
    title: 'Kentro Backup',
    subtitle: 'Backup and search for 7,000+ WhatsApp conversations',
    role: 'Full-Stack & Automation Developer',
    status: 'Delivered · In production',
    problem:
      'Compounding pharmacy needed reliable backup, broad filters, and fast search across thousands of WhatsApp customer conversations with new clients daily.',
    description:
      'Built backup and search for 7,000+ conversations with automatic sync every 5 minutes, full-text search, OCR, and AI classification, with ongoing improvements.',
    skills: ['react', 'typescript', 'nodejs', 'supabase', 'postgresql', 'evolutionApi', 'docker', 'vps'],
    poster: { initials: 'KB', hue: 160 },
    year: '2026',
  },
  {
    title: 'Zero1',
    subtitle: 'Android tablet app and AI WhatsApp inventory control',
    role: 'Full-Stack & Automation Developer',
    status: 'In daily operation',
    problem:
      'Burger restaurant had to manually count inventory item by item at the counter, facing stockouts and slow checks.',
    description:
      'Built an Android tablet app for full inventory control plus AI-powered WhatsApp workflows to add/subtract stock in the database, with automated alerts via n8n, Evolution API, Docker, and VPS.',
    skills: ['android', 'kotlin', 'typescript', 'nodejs', 'n8n', 'evolutionApi', 'postgresql', 'docker', 'vps'],
    poster: { initials: 'Z1', hue: 25 },
    year: '2026',
  },
  {
    title: 'Custom Shopify Storefront',
    subtitle: 'Headless ecommerce connected to Shopify',
    role: 'Full-Stack Developer',
    status: 'Delivered · In production',
    problem:
      'Ecommerce operation needed a custom brand experience and faster UX without leaving Shopify catalog and checkout.',
    description:
      'Built a custom-tailored storefront connected to Shopify, combining bespoke front-end performance with centralized store management.',
    skills: ['react', 'nextjs', 'typescript', 'shopify'],
    poster: { initials: 'SH', hue: 135 },
    year: '2026',
  },
  {
    title: 'CVE Simulados',
    subtitle: 'Practice exam platform for emergency vehicle drivers',
    role: 'Full-Stack Developer',
    status: 'Published on GitHub',
    problem:
      'Emergency vehicle driver candidates needed a structured platform to practice real exam questions and track progress.',
    description:
      'Delivered a training platform with a 150-question bank, 30-question mock exams, performance dashboard, and ranking.',
    skills: ['nextjs', 'typescript', 'supabase'],
    poster: { initials: 'CV', hue: 195 },
    repoUrl: 'https://github.com/carlosblouzada/cve',
    repoLabel: 'View on GitHub',
    year: '2026',
  },
  {
    title: 'Concurso Inteligente',
    subtitle: 'Adaptive study platform with AI & OCR question extraction',
    role: 'Full-Stack Developer',
    status: 'Delivered',
    problem:
      'Manually organizing exam questions for adaptive study was slow and created a curation bottleneck.',
    description:
      'Built an adaptive study platform with automated AI and OCR question extraction plus human review before publishing.',
    skills: ['react', 'typescript', 'supabase', 'postgresql'],
    poster: { initials: 'CI', hue: 235 },
    year: '2026',
  },
  {
    title: 'inRun',
    subtitle: 'Offline-first running app with background GPS tracking',
    role: 'Mobile & Full-Stack Developer',
    status: 'In development',
    inProgress: true,
    problem:
      'Runners need reliable workout tracking, splits, and personal records even without an active internet connection.',
    description:
      'Offline-first running app with background GPS tracking, splits, personal records, and PostGIS geospatial storage.',
    skills: ['reactNative', 'expo', 'typescript', 'supabase', 'postgis'],
    poster: { initials: 'IR', hue: 12 },
    year: '2026',
  },
  {
    title: 'my-first-mcp',
    subtitle: 'MCP (Model Context Protocol) server',
    role: 'AI & MCP Developer',
    status: 'Published on GitHub',
    problem:
      'Connect AI assistants to custom tools and local data using a standardized, reusable protocol.',
    description:
      'Python MCP server with Tools, URI Resources, and Prompt, tested in MCP Inspector and published on GitHub after Claude Academy MCP certifications.',
    skills: ['python', 'mcp', 'git'],
    poster: { initials: 'MC', hue: 265 },
    repoUrl: 'https://github.com/carlosblouzada/my-first-mcp',
    repoLabel: 'View on GitHub',
    year: '2026',
  },
  {
    title: 'InRumo',
    subtitle: 'Intelligence for app-based drivers',
    role: 'Co-founder & Developer',
    status: 'In production · Google Play',
    problem:
      'App-based drivers struggled to calculate real net profit per ride, track operating costs, and make data-driven decisions.',
    description:
      'SaaS platform and mobile app published on Google Play for app-based drivers financial management, featuring ride analysis, real profit calculation, and real-time operational intelligence.',
    skills: ['react', 'typescript', 'nodejs', 'postgresql'],
    poster: { initials: 'IN', hue: 35 },
    logo: '/images/products/inrumo.png',
    logoBackground: '#2c343f',
    liveUrl: 'https://inrumo.io',
    liveLabel: 'View website',
    storeUrl: 'https://play.google.com/store/apps/details?id=com.vemos.inrumo',
    storeLabel: 'Google Play',
    year: '2026',
  },
  {
    title: 'Louzada Tech',
    subtitle: 'Custom systems, automations, and AI agents',
    role: 'Founder & Full-Stack Developer',
    status: 'Active · B2B',
    problem:
      'Businesses dealing with repetitive workflows, messy support, or rigid software needing direct technical delivery.',
    description:
      'Independent practice delivering custom systems, Shopify ecommerce, n8n and Evolution API automations, WhatsApp AI agents, and IT support.',
    skills: ['react', 'nextjs', 'typescript', 'nodejs', 'php', 'python', 'n8n', 'mcp'],
    poster: { initials: 'LT', hue: 210 },
    logo: '/images/products/louzada-tech.png',
    logoBackground: '#050b18',
    logoFit: 'cover',
    liveUrl: 'https://louzadatech.com',
    liveLabel: 'View website',
    year: '2025',
  },
];

export const projectsByLocale: Record<Locale, Project[]> = {
  pt: projects,
  en: projectsEn,
};
