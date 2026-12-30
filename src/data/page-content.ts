import type { Locale } from './i18n';
import { site } from './site';

const contactHref = `mailto:${site.email}`;

export const pageContent = {
  pt: {
    home: {
      title: 'Portfólio',
      role: 'Desenvolvedor Full-Stack e Suporte de TI no Brasil',
      availability: 'Remoto para Brasil e Portugal, no horário de Portugal',
      tagline: 'Sistemas sob medida, ecommerce Shopify, automações e agentes de IA no WhatsApp',
      workCta: 'Ver projetos',
      workHref: '/projects',
      contactCta: 'Fale comigo',
      contactHref,
      resumeCta: 'Baixar currículo',
      resumeHref: '/resume',
      profileAlt: 'Foto de perfil de',
    },
    about: {
      title: 'Portfólio | Sobre',
      description:
        'Sou Carlos Bergson, desenvolvedor full-stack e profissional de suporte de TI no Brasil — sistemas sob medida, ecommerce Shopify, automações e agentes de IA.',
      profileAlt: 'Foto de perfil de',
    },
    experience: {
      title: 'Portfólio | Experiência',
      description: 'Experiência profissional de Carlos Bergson — desenvolvimento full-stack, suporte de TI, automações e produto.',
      heading: 'Experiência',
      subtitle: 'Cada experiência mostra as tecnologias e ferramentas que utilizei na prática.',
    },
    education: {
      title: 'Portfólio | Formação',
      description:
        'Formação acadêmica e técnica de Carlos Bergson — ADS (ETEP), Engenharia de Software (UniFatecie), pós em Docência (FACUVALE) e MCP Advanced (Claude Academy).',
      heading: 'Formação',
      subtitle: 'Graduação, pós-graduação e certificações em tecnologia e IA.',
      certificatesLink: 'Ver certificados →',
    },
    certificates: {
      title: 'Portfólio | Licenças e certificados',
      description: 'Certificados e licenças de Carlos Bergson em MCP, desenvolvimento web, Git e programação.',
      heading: 'Licenças e certificados',
      subtitle: 'Certificações em MCP, desenvolvimento web, lógica de programação e ferramentas.',
    },
    projects: {
      title: 'Portfólio | Projetos',
      description:
        'Projetos entregues por Carlos Bergson — Kentro Backup, Zero1, ecommerce Shopify com front-end próprio, my-first-mcp e Louzada Tech.',
      heading: 'Projetos',
      subtitle: 'Sistemas sob medida, ecommerce Shopify, automações no WhatsApp e servidores MCP.',
    },
    resume: {
      title: 'Portfólio | Currículo',
      description:
        'Currículo de Carlos Bergson — Desenvolvedor Full-Stack e Suporte de TI. Disponível para download em PDF.',
    },
  },
  en: {
    home: {
      title: 'Portfolio',
      role: 'Full-Stack Developer & IT Support in Brazil',
      availability: 'Remote for Brazil and Portugal, working Portugal business hours',
      tagline: 'Custom systems, Shopify ecommerce, automations, and AI agents on WhatsApp',
      workCta: 'View projects',
      workHref: '/projects',
      contactCta: 'Contact me',
      contactHref,
      resumeCta: 'Download resume',
      resumeHref: '/resume/en',
      profileAlt: 'Profile photo of',
    },
    about: {
      title: 'Portfolio | About',
      description:
        'I am Carlos Bergson, a full-stack developer and IT support professional in Brazil — custom systems, Shopify ecommerce, automations, and AI agents.',
      profileAlt: 'Profile photo of',
    },
    experience: {
      title: 'Portfolio | Experience',
      description: 'Carlos Bergson professional experience — full-stack development, IT support, automations, and product.',
      heading: 'Experience',
      subtitle: 'Each experience shows the technologies and tools I have used in practice.',
    },
    education: {
      title: 'Portfolio | Education',
      description:
        'Carlos Bergson education — Systems Analysis and Development (ETEP), Software Engineering (UniFatecie), Teaching Postgraduate (FACUVALE), and MCP Advanced (Claude Academy).',
      heading: 'Education',
      subtitle: 'Degrees, postgraduate studies, and certifications in technology and AI.',
      certificatesLink: 'View certificates →',
    },
    certificates: {
      title: 'Portfolio | Licenses and certificates',
      description: 'Carlos Bergson certificates and licenses in MCP, web development, Git, and programming.',
      heading: 'Licenses and certificates',
      subtitle: 'Certifications in MCP, web development, programming logic, and tools.',
    },
    projects: {
      title: 'Portfolio | Projects',
      description:
        'Projects delivered by Carlos Bergson — Kentro Backup, Zero1, custom Shopify storefront, my-first-mcp, and Louzada Tech.',
      heading: 'Projects',
      subtitle: 'Custom systems, Shopify ecommerce, WhatsApp automations, and MCP servers.',
    },
    resume: {
      title: 'Portfolio | Resume',
      description: 'Resume of Carlos Bergson — Full-Stack Developer & IT Support. Available for download in PDF.',
    },
  },
} as const satisfies Record<Locale, unknown>;
