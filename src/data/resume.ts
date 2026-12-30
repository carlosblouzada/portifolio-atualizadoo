export type ResumeLocale = 'pt' | 'en';

export interface ResumeExperience {
  role: string;
  company: string;
  period: string;
  context?: string;
  bullets: string[];
  stack?: string;
}

export interface ResumeProject {
  title: string;
  subtitle?: string;
  period: string;
  url?: string;
  description: string;
  stack: string;
  tools?: string;
}

export interface ResumeEducation {
  degree: string;
  school: string;
  period: string;
  note?: string;
}

export interface ResumeContent {
  locale: ResumeLocale;
  pageTitle: string;
  downloadLabel: string;
  printLabel: string;
  headline: string;
  location: string;
  sections: {
    summary: string;
    skills: string;
    experience: string;
    military: string;
    projects: string;
    education: string;
    additional: string;
  };
  summary: string[];
  skills: { category: string; items: string[] }[];
  experiences: ResumeExperience[];
  military: string;
  projects: ResumeProject[];
  education: ResumeEducation[];
  additionalInfo: string[];
  pdfFile?: string;
}

export const resumeEn: ResumeContent = {
  locale: 'en',
  pageTitle: 'Resume',
  downloadLabel: 'Download official resume (EN)',
  printLabel: 'Download official resume (PDF)',
  headline: 'Full-Stack Developer & IT Support in Brazil',
  location: 'Brazil · Remote for Brazil & Portugal (Portugal hours)',
  sections: {
    summary: 'Professional Summary',
    skills: 'Technical Skills',
    experience: 'Professional Experience',
    military: 'Military Service',
    projects: 'Selected Projects',
    education: 'Education & Training',
    additional: 'Additional Information',
  },
  summary: [
    'Full-stack developer and IT support professional based in Brazil, working remotely for Brazil and Portugal on Portugal business hours. Focused on turning recurring operational problems into organized processes through custom systems, Shopify ecommerce, automations, and WhatsApp AI agents.',
    'Hands-on experience with React, Next.js, TypeScript, Node.js, PHP, Python, PostgreSQL, MySQL, n8n, Evolution API, Docker, VPS, and MCP (Model Context Protocol). Active Brazilian CNPJ and immediate availability for Full-Stack Development and IT Support roles.',
  ],
  skills: [
    { category: 'Front-End', items: ['React', 'Next.js', 'TypeScript', 'HTML5', 'CSS3', 'Tailwind CSS'] },
    { category: 'Back-End', items: ['Node.js', 'PHP', 'Python', 'REST APIs', 'Webhooks'] },
    { category: 'Databases', items: ['PostgreSQL', 'MySQL', 'Supabase'] },
    { category: 'Automation & AI', items: ['n8n', 'Evolution API', 'WhatsApp AI Agents', 'MCP'] },
    { category: 'Ecommerce', items: ['Shopify (custom storefront)'] },
    { category: 'Infrastructure / DevOps', items: ['Docker', 'VPS', 'Linux', 'Git', 'GitHub'] },
    { category: 'IT Support', items: ['Diagnostics', 'HelpDesk', 'Movidesk', 'Remote support'] },
  ],
  experiences: [
    {
      role: 'Founder & Full-Stack Developer',
      company: 'Louzada Tech',
      period: 'Jul 2025 – Present',
      context: 'Independent practice (active CNPJ) · Remote',
      bullets: [
        'Deliver custom web systems, Shopify custom storefronts, n8n/WhatsApp automations, and AI agents for clients.',
        'Built Kentro Backup (WhatsApp conversation backup and management for a compounding pharmacy) and Zero1 (burger restaurant app and inventory with automated alerts and WhatsApp queries).',
        'Handle requirements gathering, full-stack development, Docker/VPS deployment, and ongoing technical support.',
      ],
      stack: 'React, Next.js, TypeScript, Node.js, PHP, Python, PostgreSQL, MySQL, n8n, Evolution API, Docker, VPS, MCP',
    },
    {
      role: 'Technical Lead & Full-Stack Developer',
      company: 'MagiWorks',
      period: 'Jan 2025 – Present',
      context: 'Project-based · Part-time dedication · Remote',
      bullets: [
        'Supported system architecture, database modeling, and full-stack implementation for a digital services marketplace.',
        'Built API integrations and aligned technical execution with product priorities.',
      ],
      stack: 'TypeScript, Python, React, Node.js, PostgreSQL, Supabase, Git/GitHub',
    },
    {
      role: 'Product Owner (PO)',
      company: 'Impulse RH Consultoria',
      period: 'Mar 2025 – Present',
      context: 'On-demand consultancy · Remote',
      bullets: [
        'Managed product backlog, user stories, functional requirements, and acceptance criteria.',
        'Bridged communication between clients, stakeholders, and developers using Scrum/Kanban.',
      ],
      stack: 'Jira, Scrum, Kanban, React, Tailwind CSS, Git/GitHub',
    },
    {
      role: 'Front-End & Mobile Developer',
      company: 'Digital Influencer Networking',
      period: 'Oct 2023 – May 2024',
      bullets: [
        'Built and maintained web and mobile interfaces with a strong focus on responsiveness, usability, and cross-device consistency.',
        'Developed and validated Android mobile app features, ensuring stability and compatibility across devices.',
        'Integrated REST APIs and third-party services to create dynamic, data-driven applications.',
      ],
      stack: 'React, TypeScript, HTML5, CSS3, Node.js, Android Studio, Git/GitHub, Jira',
    },
    {
      role: 'Junior Technical Support Analyst',
      company: 'HSystem',
      period: 'Jun 2023 – Sep 2023',
      bullets: [
        'Provided technical support to hotel clients via HelpDesk systems, resolving incidents related to PMS software and booking integrations.',
        'Diagnosed technical issues, analyzed database records, and applied solutions to keep client operations running smoothly.',
        'Used remote access tools for incident resolution and maintained clear client communication.',
      ],
      stack: 'PMS, Omnibees, HelpDesk, Movidesk, remote support, SQL queries',
    },
  ],
  military:
    'Brazilian Air Force (Força Aérea Brasileira) — Military service that developed strong discipline, organization, responsibility, and teamwork — qualities directly applied in technology and support environments.',
  projects: [
    {
      title: 'Kentro Backup',
      subtitle: 'Status: Delivered · In production',
      period: '2026',
      description:
        'Problem: compounding pharmacy needed reliable backup and search across 7,000+ WhatsApp conversations. Role: Full-Stack & Automation Developer. Built automatic sync every 5 minutes, full-text search, OCR, and AI classification.',
      stack: 'React, TypeScript, Node.js, Supabase, PostgreSQL, Evolution API, Docker, VPS',
    },
    {
      title: 'Zero1',
      subtitle: 'Status: In daily operation',
      period: '2026',
      description:
        'Problem: manual counter inventory checks caused stockouts in a burger restaurant. Role: Full-Stack & Automation Developer. Built Android tablet app plus AI WhatsApp inventory updates and alerts via n8n, Evolution API, Docker, and VPS.',
      stack: 'Android, Kotlin, TypeScript, Node.js, n8n, Evolution API, PostgreSQL, Docker, VPS',
    },
    {
      title: 'Custom Shopify Storefront',
      subtitle: 'Status: Delivered · In production',
      period: '2026',
      description:
        'Problem: ecommerce brand needed a bespoke front end and faster UX without leaving Shopify operations. Role: Full-Stack Developer. Built custom storefront integrated with Shopify catalog and checkout.',
      stack: 'React, Next.js, TypeScript, Shopify',
    },
    {
      title: 'CVE Simulados',
      subtitle: 'Status: Published on GitHub',
      period: '2026',
      url: 'https://github.com/carlosblouzada/cve',
      description:
        'Practice platform with 150-question bank, 30-question mock exams, performance dashboard, and ranking.',
      stack: 'Next.js, TypeScript, Supabase',
    },
    {
      title: 'Concurso Inteligente',
      subtitle: 'Status: Delivered',
      period: '2026',
      description:
        'Adaptive study platform with AI & OCR question extraction and human review before publishing.',
      stack: 'React, TypeScript, Supabase, PostgreSQL',
    },
    {
      title: 'inRun',
      subtitle: 'Status: In development',
      period: '2026',
      description:
        'Offline-first running app with background GPS tracking, splits, and personal records.',
      stack: 'React Native, Expo, TypeScript, Supabase, PostGIS',
    },
    {
      title: 'my-first-mcp',
      subtitle: 'Status: Published on GitHub',
      period: '2026',
      url: 'https://github.com/carlosblouzada/my-first-mcp',
      description:
        'Python MCP server with Tools, URI Resources, and Prompt, tested in MCP Inspector after Claude Academy MCP certifications.',
      stack: 'Python, MCP, Git/GitHub',
    },
    {
      title: 'InRumo',
      subtitle: 'Status: In production · Google Play',
      period: '2026',
      url: 'https://inrumo.io',
      description:
        'Problem: app-based drivers lacked visibility into real net profit per ride and operating costs. Role: Co-founder & Developer. SaaS platform and Google Play app with ride analysis and real-time operational intelligence.',
      stack: 'React, TypeScript, Node.js, PostgreSQL',
    },
    {
      title: 'Louzada Tech',
      subtitle: 'Status: Active',
      period: '2025 – Present',
      url: 'https://louzadatech.com',
      description:
        'Independent practice (active CNPJ) delivering custom software, Shopify ecommerce, n8n/WhatsApp automations, AI agents, and IT support.',
      stack: 'React, Next.js, TypeScript, Node.js, PHP, Python, n8n, MCP',
    },
  ],
  education: [
    {
      degree: 'Technologist Degree in Systems Analysis and Development (ADS)',
      school: 'ETEP — Brazil',
      period: 'Completed Nov 18, 2026',
    },
    {
      degree: "Bachelor's Degree in Software Engineering",
      school: 'UniFatecie — Brazil',
      period: 'In progress',
    },
    {
      degree: 'Postgraduate in Teaching',
      school: 'FACUVALE — Brazil',
      period: 'In progress',
    },
    {
      degree: 'Model Context Protocol Advanced Topics & Introduction to Model Context Protocol',
      school: 'Claude Academy',
      period: 'Completed',
    },
    {
      degree: 'Node.js and Modern APIs',
      school: 'IFRS — Brazil',
      period: '',
    },
    {
      degree: 'Databases, PHP, and JavaScript',
      school: 'IFSul — Brazil',
      period: '',
    },
    {
      degree: 'Introduction to Git and GitHub',
      school: 'FGV — Brazil',
      period: '',
    },
    {
      degree: 'Full-Stack Web Development Bootcamp',
      school: 'Labenu — Brazil',
      period: 'Sep 2022 – Mar 2023',
      note: 'Intensive program covering front-end (React, JavaScript) and back-end (Node.js, REST APIs, databases).',
    },
    {
      degree: 'Information & Communication Technology and Programming Logic',
      school: 'SENAI — Brazil',
      period: '',
    },
  ],
  additionalInfo: [
    'Availability: Immediate availability for remote Full-Stack Development and IT Support (Brazil and Portugal, working Portugal business hours)',
    'Active Brazilian CNPJ for B2B contracts',
    'Valid passport',
    'Languages: Portuguese (native), English (basic, with technical documentation reading), Spanish (basic)',
  ],
};

export const resumePt: ResumeContent = {
  locale: 'pt',
  pageTitle: 'Currículo',
  downloadLabel: 'Baixar currículo oficial (PT)',
  printLabel: 'Baixar currículo oficial (PDF)',
  headline: 'Desenvolvedor Full-Stack e Suporte de TI no Brasil',
  location: 'Brasil · Remoto para Brasil e Portugal (horário de Portugal)',
  sections: {
    summary: 'Resumo Profissional',
    skills: 'Competências Técnicas',
    experience: 'Experiência Profissional',
    military: 'Serviço Militar',
    projects: 'Projetos Selecionados',
    education: 'Formação & Capacitação',
    additional: 'Informações Adicionais',
  },
  summary: [
    'Desenvolvedor full-stack e profissional de suporte de TI no Brasil, trabalhando remoto para Brasil e Portugal no horário de Portugal. Foco em transformar problemas repetidos em processos organizados com sistemas sob medida, ecommerce Shopify, automações e agentes de IA no WhatsApp.',
    'Experiência prática com React, Next.js, TypeScript, Node.js, PHP, Python, PostgreSQL, MySQL, n8n, Evolution API, Docker, VPS e MCP (Model Context Protocol). CNPJ ativo e disponibilidade imediata para atuação em Desenvolvimento Full-Stack e Suporte de TI.',
  ],
  skills: [
    { category: 'Front-End', items: ['React', 'Next.js', 'TypeScript', 'HTML5', 'CSS3', 'Tailwind CSS'] },
    { category: 'Back-End', items: ['Node.js', 'PHP', 'Python', 'REST APIs', 'Webhooks'] },
    { category: 'Bancos de Dados', items: ['PostgreSQL', 'MySQL', 'Supabase'] },
    { category: 'Automação & IA', items: ['n8n', 'Evolution API', 'Agentes de IA no WhatsApp', 'MCP'] },
    { category: 'Ecommerce', items: ['Shopify (front-end próprio)'] },
    { category: 'Infraestrutura / DevOps', items: ['Docker', 'VPS', 'Linux', 'Git', 'GitHub'] },
    { category: 'Suporte de TI', items: ['Diagnóstico', 'HelpDesk', 'Movidesk', 'Atendimento remoto'] },
  ],
  experiences: [
    {
      role: 'Fundador & Desenvolvedor Full-Stack',
      company: 'Louzada Tech',
      period: 'jul 2025 – o momento',
      context: 'Atuação própria (CNPJ ativo) · Remoto',
      bullets: [
        'Entrega de sistemas web sob medida, lojas com front-end próprio ligadas à Shopify, automações com n8n/WhatsApp e agentes de IA.',
        'Entregou Kentro Backup (backup e gestão de conversas no WhatsApp para farmácia de manipulação) e Zero1 (aplicativo e estoque para hamburgueria com alertas automáticos e consulta pelo WhatsApp).',
        'Atuação ponta a ponta: levantamento de requisitos, desenvolvimento full-stack, deploy em Docker/VPS e suporte técnico contínuo.',
      ],
      stack: 'React, Next.js, TypeScript, Node.js, PHP, Python, PostgreSQL, MySQL, n8n, Evolution API, Docker, VPS, MCP',
    },
    {
      role: 'Líder Técnico & Desenvolvedor Full-Stack',
      company: 'MagiWorks',
      period: 'jan 2025 – o momento',
      context: 'Por projeto · Dedicação parcial · Remoto',
      bullets: [
        'Apoio à arquitetura do sistema, modelagem de banco de dados e desenvolvimento full-stack de plataforma de serviços digitais.',
        'Implementação de integrações de API e alinhamento técnico com as prioridades do produto.',
      ],
      stack: 'TypeScript, Python, React, Node.js, PostgreSQL, Supabase, Git/GitHub',
    },
    {
      role: 'Product Owner (PO)',
      company: 'Impulse RH Consultoria',
      period: 'mar 2025 – o momento',
      context: 'Consultoria sob demanda · Remoto',
      bullets: [
        'Gestão do backlog de produto, histórias de usuário, requisitos funcionais e critérios de aceitação.',
        'Ponte entre clientes, stakeholders e time técnico com Scrum/Kanban.',
      ],
      stack: 'Jira, Scrum, Kanban, React, Tailwind CSS, Git/GitHub',
    },
    {
      role: 'Desenvolvedor Front-End & Mobile',
      company: 'Digital Influencer Networking',
      period: 'out 2023 – mai 2024',
      bullets: [
        'Construção e manutenção de interfaces web e mobile com foco em responsividade, usabilidade e consistência entre dispositivos.',
        'Desenvolvimento e validação de features em app Android, garantindo estabilidade e compatibilidade.',
        'Integração de REST APIs e serviços de terceiros para aplicações dinâmicas orientadas a dados.',
      ],
      stack: 'React, TypeScript, HTML5, CSS3, Node.js, Android Studio, Git/GitHub, Jira',
    },
    {
      role: 'Analista de Suporte Técnico Jr',
      company: 'HSystem',
      period: 'jun 2023 – set 2023',
      bullets: [
        'Suporte técnico a clientes hoteleiros via HelpDesk, resolvendo incidentes em PMS e integrações de reservas.',
        'Diagnóstico de problemas técnicos, análise de registros em banco de dados e aplicação de soluções.',
        'Uso de ferramentas de acesso remoto e comunicação clara com clientes durante todo o processo.',
      ],
      stack: 'PMS, Omnibees, HelpDesk, Movidesk, acesso remoto, consultas SQL',
    },
  ],
  military:
    'Força Aérea Brasileira — Serviço militar que desenvolveu forte competência em disciplina, organização, responsabilidade e trabalho em equipe, qualidades aplicadas diretamente em ambientes de tecnologia e suporte.',
  projects: [
    {
      title: 'Kentro Backup',
      subtitle: 'Status: Entregue · Em produção',
      period: '2026',
      description:
        'Problema: farmácia de manipulação precisava de backup confiável e busca em mais de 7 mil conversas no WhatsApp. Papel: Desenvolvedor Full-Stack e Automação. Entregou sincronização automática a cada 5 minutos, busca full-text, OCR e classificação com IA.',
      stack: 'React, TypeScript, Node.js, Supabase, PostgreSQL, Evolution API, Docker, VPS',
    },
    {
      title: 'Zero1',
      subtitle: 'Status: Em uso na operação',
      period: '2026',
      description:
        'Problema: conferência manual de estoque item a item no balcão gerava rupturas na hamburgueria. Papel: Desenvolvedor Full-Stack e Automação. Entregou app Android em tablet e atendimento por WhatsApp com IA para adição/subtração no banco e alertas via n8n, Evolution API, Docker e VPS.',
      stack: 'Android, Kotlin, TypeScript, Node.js, n8n, Evolution API, PostgreSQL, Docker, VPS',
    },
    {
      title: 'Shopify front-end próprio',
      subtitle: 'Status: Entregue · Em produção',
      period: '2026',
      description:
        'Problema: loja precisava de experiência visual sob medida e navegação mais rápida mantendo a operação na Shopify. Papel: Desenvolvedor Full-Stack. Entregou front-end próprio ligado ao catálogo e checkout da Shopify.',
      stack: 'React, Next.js, TypeScript, Shopify',
    },
    {
      title: 'CVE Simulados',
      subtitle: 'Status: Publicado no GitHub',
      period: '2026',
      url: 'https://github.com/carlosblouzada/cve',
      description:
        'Treino com banco de 150 questões, simulados de 30 questões, painel de desempenho e ranking.',
      stack: 'Next.js, TypeScript, Supabase',
    },
    {
      title: 'Concurso Inteligente',
      subtitle: 'Status: Entregue',
      period: '2026',
      description:
        'Estudos adaptativos com extração de questões por IA e OCR e revisão humana antes da publicação.',
      stack: 'React, TypeScript, Supabase, PostgreSQL',
    },
    {
      title: 'inRun',
      subtitle: 'Status: Em desenvolvimento',
      period: '2026',
      description:
        'Aplicativo de corrida offline-first com GPS em segundo plano, splits e recordes pessoais.',
      stack: 'React Native, Expo, TypeScript, Supabase, PostGIS',
    },
    {
      title: 'my-first-mcp',
      subtitle: 'Status: Publicado no GitHub',
      period: '2026',
      url: 'https://github.com/carlosblouzada/my-first-mcp',
      description:
        'Servidor MCP em Python com Tools, Resources por URI e Prompt, testado no MCP Inspector após certificações MCP na Claude Academy.',
      stack: 'Python, MCP, Git/GitHub',
    },
    {
      title: 'InRumo',
      subtitle: 'Status: Em produção · Google Play',
      period: '2026',
      url: 'https://inrumo.io',
      description:
        'Problema: motoristas de aplicativo tinham dificuldade para calcular lucro real por corrida e controlar custos. Papel: Cofundador e Desenvolvedor. Plataforma SaaS e app na Google Play com análise de corridas e inteligência operacional em tempo real.',
      stack: 'React, TypeScript, Node.js, PostgreSQL',
    },
    {
      title: 'Louzada Tech',
      subtitle: 'Status: Ativo',
      period: '2025 – o momento',
      url: 'https://louzadatech.com',
      description:
        'Atuação própria com CNPJ ativo entregando sistemas sob medida, ecommerce Shopify, automações com n8n/WhatsApp, agentes de IA e suporte de TI.',
      stack: 'React, Next.js, TypeScript, Node.js, PHP, Python, n8n, MCP',
    },
  ],
  education: [
    {
      degree: 'Tecnólogo em Análise e Desenvolvimento de Sistemas (ADS)',
      school: 'ETEP — Brasil',
      period: 'Concluído em 18/11/2026',
    },
    {
      degree: 'Bacharelado em Engenharia de Software',
      school: 'UniFatecie — Brasil',
      period: 'Em curso',
    },
    {
      degree: 'Pós-graduação em Docência',
      school: 'FACUVALE — Brasil',
      period: 'Em curso',
    },
    {
      degree: 'Model Context Protocol Advanced Topics & Introduction to Model Context Protocol',
      school: 'Claude Academy',
      period: 'Concluído',
    },
    {
      degree: 'Node.js e APIs Modernas',
      school: 'IFRS — Brasil',
      period: '',
    },
    {
      degree: 'Banco de Dados, PHP e JavaScript',
      school: 'IFSul — Brasil',
      period: '',
    },
    {
      degree: 'Introdução ao Git e GitHub',
      school: 'FGV — Brasil',
      period: '',
    },
    {
      degree: 'Bootcamp Desenvolvimento Web Full Stack',
      school: 'Labenu — Brasil',
      period: 'set 2022 – mar 2023',
      note: 'Programa intensivo com front-end (React, JavaScript) e back-end (Node.js, REST APIs, bancos de dados).',
    },
    {
      degree: 'Tecnologias de Informação e Comunicação e Lógica de Programação',
      school: 'SENAI — Brasil',
      period: '',
    },
  ],
  additionalInfo: [
    'Disponibilidade: Imediata para atuação remota em Desenvolvimento Full-Stack e Suporte de TI (Brasil e Portugal, no horário de Portugal)',
    'CNPJ ativo para contratação PJ / prestação de serviços',
    'Passaporte válido',
    'Idiomas: Português (nativo), Inglês (básico, com leitura de documentação técnica), Espanhol (básico)',
  ],
};
