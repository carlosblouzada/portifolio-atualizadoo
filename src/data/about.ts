import type { Locale } from './i18n';
import { site } from './site';

const contactHref = `mailto:${site.email}`;

export const aboutPages = {
  pt: {
    title: 'Sobre',
    intro: 'Desenvolvedor Full-Stack e Suporte de TI no Brasil — remoto para Brasil e Portugal, no horário de Portugal.',
    location: 'Brasil · Remoto para Brasil e Portugal (horário de Portugal)',
    narrative: [
      'Sou Carlos Bergson, profissional de TI no Brasil. Gosto de entender como as coisas funcionam e de transformar problema repetido em processo organizado, com sistema, automação e atendimento bem feito.',
      'Trabalho com desenvolvimento full-stack e suporte de TI, atendendo clientes com sistemas sob medida, ecommerce, automações e agentes de IA. Já entreguei backup e gestão de conversas no WhatsApp para farmácia de manipulação, aplicativo e estoque para hamburgueria com alerta automático e consulta pelo WhatsApp, e loja com front-end próprio ligado à Shopify.',
      'No dia a dia uso React, Next.js, TypeScript, Node.js, PHP, Python, banco de dados, n8n, Evolution API, Docker e VPS. Recentemente concluí MCP introdutório e avançado na Claude Academy e publiquei meu primeiro servidor MCP no GitHub.',
      'Sou tecnólogo em ADS, curso Engenharia de Software e pós em Docência. Tenho CNPJ ativo, disponibilidade imediata e trabalho remoto para Brasil e Portugal no horário de lá.',
      'Fora do trabalho, toco violão, leio e corro. Se tua empresa precisa de alguém que atende, diagnostica, automatiza e entrega, vamos conversar.',
    ],
    valuesTitle: 'O que eu faço',
    values: [
      {
        title: 'Desenvolvimento Full-Stack',
        description: 'Sistemas web sob medida, APIs, bancos de dados e painéis administrativos do zero ao deploy.',
      },
      {
        title: 'Ecommerce Shopify',
        description: 'Lojas virtuais com front-end próprio integradas à Shopify, foco em performance e conversão.',
      },
      {
        title: 'Automações n8n e WhatsApp',
        description: 'Fluxos automatizados, alertas, backup e gestão de conversas com n8n e Evolution API.',
      },
      {
        title: 'Agentes de IA e MCP',
        description: 'Agentes inteligentes integrados ao WhatsApp e servidores Model Context Protocol (MCP) sob medida.',
      },
      {
        title: 'Suporte de TI e diagnóstico',
        description: 'Atendimento técnico estruturado, investigação de incidentes e transformação de problemas repetidos em processo.',
      },
    ],
    stackTitle: 'Stack e uso em projetos',
    stackGroups: [
      {
        title: 'Front-end & Ecommerce',
        usage: 'Interfaces web sob medida, painéis administrativos e front-end próprio ligado à Shopify.',
        skills: ['react', 'nextjs', 'typescript', 'shopify'],
      },
      {
        title: 'Back-end & Bancos de dados',
        usage: 'APIs, regras de negócio, backup de conversas e controle de estoque em produção.',
        skills: ['nodejs', 'php', 'python', 'postgresql', 'mysql'],
      },
      {
        title: 'Automações, WhatsApp & IA',
        usage: 'Fluxos n8n, alertas e consultas no WhatsApp via Evolution API, agentes de IA e servidores MCP.',
        skills: ['n8n', 'evolutionApi', 'mcp'],
      },
      {
        title: 'Infraestrutura & Deploy',
        usage: 'Containers, publicação, monitoramento e sustentação de sistemas em servidores VPS.',
        skills: ['docker', 'vps'],
      },
    ],
    stack: [
      'react',
      'nextjs',
      'typescript',
      'nodejs',
      'php',
      'python',
      'postgresql',
      'mysql',
      'n8n',
      'evolutionApi',
      'docker',
      'vps',
      'mcp',
    ],
    actions: {
      projectsLabel: 'Ver projetos',
      projectsHref: '/projects',
      contactLabel: 'Fale comigo',
      contactHref,
      resumeLabel: 'Baixar currículo',
      resumePtHref: '/resume',
      resumeEnHref: '/resume/en',
    },
  },
  en: {
    title: 'About',
    intro: 'Full-Stack Developer & IT Support in Brazil — remote for Brazil and Portugal, working Portugal business hours.',
    location: 'Brazil · Remote for Brazil and Portugal (Portugal hours)',
    narrative: [
      'I am Carlos Bergson, an IT professional based in Brazil. I enjoy understanding how things work and turning recurring problems into organized processes through software, automation, and reliable support.',
      'I work in full-stack development and IT support, serving clients with custom systems, ecommerce, automations, and AI agents. I have delivered WhatsApp conversation backup and management for a compounding pharmacy, a mobile app and inventory system for a burger restaurant with automated alerts and WhatsApp queries, and a custom storefront connected to Shopify.',
      'Day to day I work with React, Next.js, TypeScript, Node.js, PHP, Python, relational databases, n8n, Evolution API, Docker, and VPS infrastructure. I recently completed Introductory and Advanced MCP at Claude Academy and published my first MCP server on GitHub.',
      'I hold a technologist degree in Systems Analysis and Development (ADS), and I am currently studying Software Engineering and a postgraduate degree in Teaching. I have an active Brazilian business registration (CNPJ), immediate availability, and work remotely for Brazil and Portugal on Portugal business hours.',
      'Outside of work, I play acoustic guitar, read, and run. If your company needs someone who supports, diagnoses, automates, and delivers, let us talk.',
    ],
    valuesTitle: 'What I do',
    values: [
      {
        title: 'Full-Stack Development',
        description: 'Custom web systems, APIs, databases, and admin dashboards built from scratch to production.',
      },
      {
        title: 'Shopify Ecommerce',
        description: 'Online stores with custom storefronts integrated with Shopify, focused on speed and conversion.',
      },
      {
        title: 'n8n & WhatsApp Automations',
        description: 'Automated workflows, alerts, backup, and conversation management with n8n and Evolution API.',
      },
      {
        title: 'AI Agents & MCP',
        description: 'Intelligent WhatsApp agents and custom Model Context Protocol (MCP) servers.',
      },
      {
        title: 'IT Support & Diagnostics',
        description: 'Structured technical support, incident troubleshooting, and turning recurring issues into organized processes.',
      },
    ],
    stackTitle: 'Stack & project usage',
    stackGroups: [
      {
        title: 'Front-End & Ecommerce',
        usage: 'Custom web interfaces, admin panels, and custom storefronts connected to Shopify.',
        skills: ['react', 'nextjs', 'typescript', 'shopify'],
      },
      {
        title: 'Back-End & Databases',
        usage: 'APIs, business logic, conversation backup pipelines, and production inventory control.',
        skills: ['nodejs', 'php', 'python', 'postgresql', 'mysql'],
      },
      {
        title: 'Automations, WhatsApp & AI',
        usage: 'n8n workflows, WhatsApp alerts and queries via Evolution API, AI agents, and MCP servers.',
        skills: ['n8n', 'evolutionApi', 'mcp'],
      },
      {
        title: 'Infrastructure & Deploy',
        usage: 'Containerized deployments, hosting, and ongoing system maintenance on VPS servers.',
        skills: ['docker', 'vps'],
      },
    ],
    stack: [
      'react',
      'nextjs',
      'typescript',
      'nodejs',
      'php',
      'python',
      'postgresql',
      'mysql',
      'n8n',
      'evolutionApi',
      'docker',
      'vps',
      'mcp',
    ],
    actions: {
      projectsLabel: 'View projects',
      projectsHref: '/projects',
      contactLabel: 'Contact me',
      contactHref,
      resumeLabel: 'Download resume',
      resumePtHref: '/resume',
      resumeEnHref: '/resume/en',
    },
  },
} as const satisfies Record<Locale, unknown>;

export const aboutPage = aboutPages.pt;
