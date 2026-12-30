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
    subtitle: 'Backup e gestão de conversas no WhatsApp',
    role: 'Desenvolvedor Full-Stack e Automação',
    status: 'Entregue · Em produção',
    problem:
      'Farmácia de manipulação precisava garantir backup confiável e consulta organizada das conversas de atendimento no WhatsApp.',
    description:
      'Entreguei captura automática, armazenamento estruturado e painel de gestão das conversas, reduzindo perda de histórico e agilizando consultas da equipe.',
    skills: ['typescript', 'nodejs', 'evolutionApi', 'postgresql', 'docker', 'vps'],
    poster: { initials: 'KB', hue: 160 },
    year: '2026',
  },
  {
    title: 'Zero1',
    subtitle: 'Aplicativo e gestão de estoque para hamburgueria',
    role: 'Desenvolvedor Full-Stack e Automação',
    status: 'Entregue · Em produção',
    problem:
      'Hamburgueria sofria com controle manual de estoque, rupturas inesperadas e demora para consultar itens disponíveis no dia a dia.',
    description:
      'Desenvolvi aplicativo e controle de estoque com alertas automáticos de reposição e consulta rápida do estoque diretamente pelo WhatsApp.',
    skills: ['react', 'typescript', 'nodejs', 'n8n', 'evolutionApi', 'postgresql'],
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
    title: 'my-first-mcp',
    subtitle: 'Servidor MCP (Model Context Protocol)',
    role: 'Desenvolvedor IA & MCP',
    status: 'Publicado no GitHub',
    problem:
      'Conectar assistentes de IA a ferramentas e dados locais de forma padronizada, segura e reutilizável.',
    description:
      'Meu primeiro servidor MCP desenvolvido em Python e publicado no GitHub após concluir MCP Introdutório e Avançado na Claude Academy.',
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
    subtitle: 'WhatsApp conversation backup and management',
    role: 'Full-Stack & Automation Developer',
    status: 'Delivered · In production',
    problem:
      'Compounding pharmacy needed reliable backup and organized search across customer service conversations on WhatsApp.',
    description:
      'Delivered automated capture, structured storage, and a management panel, preventing history loss and speeding up team lookups.',
    skills: ['typescript', 'nodejs', 'evolutionApi', 'postgresql', 'docker', 'vps'],
    poster: { initials: 'KB', hue: 160 },
    year: '2026',
  },
  {
    title: 'Zero1',
    subtitle: 'App and inventory management for burger restaurant',
    role: 'Full-Stack & Automation Developer',
    status: 'Delivered · In production',
    problem:
      'Burger restaurant faced manual inventory tracking, unexpected stockouts, and slow daily stock checks.',
    description:
      'Built an app and inventory control system with automated restock alerts and instant stock queries directly via WhatsApp.',
    skills: ['react', 'typescript', 'nodejs', 'n8n', 'evolutionApi', 'postgresql'],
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
    title: 'my-first-mcp',
    subtitle: 'MCP (Model Context Protocol) server',
    role: 'AI & MCP Developer',
    status: 'Published on GitHub',
    problem:
      'Connect AI assistants to custom tools and local data using a standardized, reusable protocol.',
    description:
      'My first MCP server built in Python and published on GitHub after completing Introductory and Advanced MCP at Claude Academy.',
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
