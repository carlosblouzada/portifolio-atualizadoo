import type { Locale } from './i18n';

export interface CertificateItem {
  title: string;
  issuer: string;
  issuedDate: string;
  expiryDate?: string;
  description?: string;
  highlights?: string[];
  skills?: string[];
  credentialCode?: string;
  credentialUrl?: string;
  certificateFile?: string;
}

export const certificates: CertificateItem[] = [
  {
    title: 'Model Context Protocol Advanced Topics',
    issuer: 'Claude Academy',
    issuedDate: '2026',
    description:
      'Formação avançada em Model Context Protocol (MCP), com foco em construção de servidores MCP, Tools, Resources por URI, Prompts e integração com agentes de IA.',
    skills: ['mcp', 'python'],
    credentialUrl: 'https://github.com/carlosblouzada/my-first-mcp',
  },
  {
    title: 'Introduction to Model Context Protocol',
    issuer: 'Claude Academy',
    issuedDate: '2026',
    description:
      'Fundamentos do Model Context Protocol (MCP) para conexão estruturada entre modelos de IA, ferramentas e fontes de dados.',
    skills: ['mcp'],
  },
  {
    title: 'Node.js e APIs Modernas',
    issuer: 'IFRS',
    issuedDate: 'Formação complementar',
    description: 'Desenvolvimento de APIs REST modernas e serviços back-end com Node.js.',
    skills: ['nodejs'],
  },
  {
    title: 'Banco de Dados, PHP e JavaScript',
    issuer: 'IFSul',
    issuedDate: 'Formação complementar',
    description: 'Modelagem e consultas em bancos de dados relacionais integrados a PHP e JavaScript.',
    skills: ['php', 'javascript', 'mysql', 'postgresql'],
  },
  {
    title: 'Introdução ao Git e GitHub',
    issuer: 'FGV',
    issuedDate: 'Formação complementar',
    description: 'Controle de versão, branches, fluxo colaborativo e publicação de projetos no GitHub.',
    skills: ['git'],
  },
  {
    title: 'Tecnologias de Informação e Comunicação e Lógica de Programação',
    issuer: 'SENAI',
    issuedDate: 'Formação complementar',
    description: 'Fundamentos de TI, comunicação técnica e lógica de programação.',
    skills: ['logicProgramming'],
  },
  {
    title: 'Desenvolva um jogo e Pratique Lógica de Programação: JavaScript e HTML',
    issuer: 'Alura',
    issuedDate: 'abr 2023',
    skills: ['css', 'html', 'javascript'],
  },
  {
    title: 'Introdução ao Git e ao GitHub',
    issuer: 'DIO',
    issuedDate: 'abr 2023',
    skills: ['git'],
    credentialCode: '5CC62847',
  },
  {
    title: 'Desenvolvimento Web Full Stack',
    issuer: 'Labenu',
    issuedDate: 'fev 2023',
    description:
      'Currículo atualizado com as tendências e demandas do mercado de trabalho em desenvolvimento web.',
    highlights: [
      'HTML, CSS, JavaScript, React.js e Node.js',
      'Preparação para desafios reais como desenvolvedor Full Stack',
    ],
    skills: ['html', 'css', 'javascript', 'react', 'nodejs'],
    certificateFile: '/certificates/certificado-carlos-bergson-cruz-louzada.pdf',
  },
  {
    title: 'Crie um site simples usando HTML, CSS e JavaScript',
    issuer: 'Fundação Bradesco',
    issuedDate: 'jun 2022',
    credentialCode: '8CF160FB-D8E5-4CA2-ADF3-9A064D07A821',
    skills: ['html', 'css', 'javascript'],
  },
];

export const certificatesEn: CertificateItem[] = [
  {
    title: 'Model Context Protocol Advanced Topics',
    issuer: 'Claude Academy',
    issuedDate: '2026',
    description:
      'Advanced training in Model Context Protocol (MCP), focused on building MCP servers, Tools, URI Resources, Prompts, and AI agent integrations.',
    skills: ['mcp', 'python'],
    credentialUrl: 'https://github.com/carlosblouzada/my-first-mcp',
  },
  {
    title: 'Introduction to Model Context Protocol',
    issuer: 'Claude Academy',
    issuedDate: '2026',
    description:
      'Fundamentals of Model Context Protocol (MCP) for structured integration between AI models, tools, and data sources.',
    skills: ['mcp'],
  },
  {
    title: 'Node.js and Modern APIs',
    issuer: 'IFRS',
    issuedDate: 'Complementary training',
    description: 'Building modern REST APIs and back-end services with Node.js.',
    skills: ['nodejs'],
  },
  {
    title: 'Databases, PHP, and JavaScript',
    issuer: 'IFSul',
    issuedDate: 'Complementary training',
    description: 'Relational database modeling and queries integrated with PHP and JavaScript.',
    skills: ['php', 'javascript', 'mysql', 'postgresql'],
  },
  {
    title: 'Introduction to Git and GitHub',
    issuer: 'FGV',
    issuedDate: 'Complementary training',
    description: 'Version control, branching workflows, and collaborative project publishing on GitHub.',
    skills: ['git'],
  },
  {
    title: 'Information & Communication Technology and Programming Logic',
    issuer: 'SENAI',
    issuedDate: 'Complementary training',
    description: 'IT fundamentals, technical communication, and programming logic.',
    skills: ['logicProgramming'],
  },
  {
    title: 'Develop a Game and Practice Programming Logic: JavaScript and HTML',
    issuer: 'Alura',
    issuedDate: 'Apr 2023',
    skills: ['css', 'html', 'javascript'],
  },
  {
    title: 'Introduction to Git and GitHub',
    issuer: 'DIO',
    issuedDate: 'Apr 2023',
    skills: ['git'],
    credentialCode: '5CC62847',
  },
  {
    title: 'Full Stack Web Development',
    issuer: 'Labenu',
    issuedDate: 'Feb 2023',
    description: 'Updated curriculum aligned with web development job market trends and demands.',
    highlights: [
      'HTML, CSS, JavaScript, React.js, and Node.js',
      'Preparation for real-world challenges as a Full Stack developer',
    ],
    skills: ['html', 'css', 'javascript', 'react', 'nodejs'],
    certificateFile: '/certificates/certificado-carlos-bergson-cruz-louzada.pdf',
  },
  {
    title: 'Create a Simple Website Using HTML, CSS, and JavaScript',
    issuer: 'Fundação Bradesco',
    issuedDate: 'Jun 2022',
    credentialCode: '8CF160FB-D8E5-4CA2-ADF3-9A064D07A821',
    skills: ['html', 'css', 'javascript'],
  },
];

export const certificatesByLocale: Record<Locale, CertificateItem[]> = {
  pt: certificates,
  en: certificatesEn,
};
