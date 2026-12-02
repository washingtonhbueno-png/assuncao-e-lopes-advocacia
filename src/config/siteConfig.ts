export type PracticeAreaKey =
  | 'Direito Tributário'
  | 'Direito Empresarial'
  | 'Direito Civil'
  | 'Direito Penal';

export type ContactInterestOption =
  | PracticeAreaKey
  | 'Não sei identificar / Outros assuntos';

export type ClientProfileOption = 'Pessoa física' | 'Empresa';

export interface PracticeAreaServiceDetail {
  title: string;
  description: string;
}

export interface PracticeAreaHighlight {
  title: string;
  description: string;
  ctaLabel: string;
}

export interface PracticeAreaItem {
  id: string;
  slug: string;
  path: string;
  title: PracticeAreaKey;
  landingHeadline: string;
  shortDescription: string;
  cardHighlight?: string;
  landingDescription: string;
  approachNote: string;
  topics: string[];
  additionalServices?: PracticeAreaServiceDetail[];
  specialHighlight?: PracticeAreaHighlight;
  icon: 'tributario' | 'empresarial' | 'civil' | 'penal';
  seo: {
    title: string;
    description: string;
  };
}

export interface TrustPillarItem {
  id: string;
  label: string;
  icon: 'etica' | 'sigilo' | 'atencao' | 'responsabilidade';
}

export interface ProcessStepItem {
  number: string;
  title: string;
  description: string;
  icon: 'contato' | 'necessidade' | 'passos';
}

export interface PrincipleItem {
  id: string;
  title: string;
  description: string;
  icon: 'etica' | 'sigilo' | 'transparencia' | 'atencao';
}

export interface PartnerItem {
  id: string;
  name: string;
  role: string;
  image: string;
  alt: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

const resolvedMapsApiKey =
  import.meta.env.VITE_GOOGLE_MAPS_API_KEY ||
  (typeof __GOOGLE_MAPS_API_KEY__ !== 'undefined' ? __GOOGLE_MAPS_API_KEY__ : '');

export const siteConfig = {
  firm: {
    name: 'Assunção e Lopes Advocacia',
    shortName: 'Assunção e Lopes',
    cityState: 'Tangará da Serra — Mato Grosso',
    cityStateShort: 'Tangará da Serra/MT',
    copyright: '© 2026 Assunção e Lopes Advocacia. Todos os direitos reservados.',
    // Espaço preparado para futura inserção dos registros profissionais validados (ex.: OAB/MT e sociedade)
    professionalRegistrationSlot: '',
  },

  assets: {
    logo: {
      // Versão derivada lossless do logo.png original (286x179), removendo exclusivamente o excesso de margem branca externa
      src: '/assets/logo-oficial.png',
      originalSrc: '/assets/aistudio/logo_82bcd1f7.png',
      width: 286,
      height: 179,
      alt: 'Logo oficial Assunção e Lopes Advocacia',
    },
    heroPartners: {
      src: '/assets/aistudio/socios-hero-novo.webp_762ff598.jpeg',
      width: 1200,
      height: 1600,
      alt: 'Sócios da Assunção e Lopes Advocacia, Jorge Luiz Assunção Silva e Lilian da Silva Lopes',
    },
    aboutPartners: {
      src: '/assets/aistudio/socios-institucional_14ca9e2e.jpeg',
      alt: 'Apresentação institucional dos sócios da Assunção e Lopes Advocacia',
    },
  },

  contact: {
    whatsappDisplay: '(65) 99980-3725',
    whatsappInternational: '5565999803725',
    secondaryPhones: [
      {
        display: '(65) 99991-3018',
        href: 'tel:+5565999913018',
      },
      {
        display: '(65) 99683-5960',
        href: 'tel:+5565996835960',
      },
    ],
    address: 'Avenida Brasil, nº 1049-N, Jardim Europa — Tangará da Serra/MT.',
    addressStreetLine: 'Avenida Brasil, nº 1049-N, Jardim Europa',
    addressCityLine: 'Tangará da Serra — Mato Grosso, Brasil',
    hours: 'Segunda a sexta-feira, das 8h às 17h.',
    hoursShort: 'Segunda a sexta-feira, das 8h às 17h',
    instagramHandle: '@assuncaolopesadv',
    instagramUrl: 'https://www.instagram.com/assuncaolopesadv/',
  },

  location: {
    searchQuery: 'Avenida Brasil, 1049-N, Jardim Europa, Tangará da Serra, MT, Brasil',
    directionsUrl:
      'https://www.google.com/maps/dir/?api=1&destination=Avenida%20Brasil%201049-N%2C%20Jardim%20Europa%2C%20Tangar%C3%A1%20da%20Serra%2C%20MT%2C%20Brasil',
    googleMapsApiKey: resolvedMapsApiKey,
  },

  seo: {
    productionUrl:
      import.meta.env?.VITE_SITE_URL || 'https://assuncao-e-lopes-advocacia.pages.dev',
    allowIndexing: import.meta.env?.VITE_ALLOW_INDEXING === 'true',
    defaultTitle: 'Assunção e Lopes Advocacia | Tangará da Serra — MT',
    defaultDescription:
      'Assessoria e consultoria jurídica em Tangará da Serra, Mato Grosso. Atuação em Direito Tributário, Empresarial, Civil e Penal.',
  },

  analytics: {
    // Mantido desativado nesta versão preliminar; variáveis opcionais com padrão vazio.
    enabled: false,
    gtmId: import.meta.env?.VITE_GTM_ID || '',
    ga4Id: import.meta.env?.VITE_GA4_ID || '',
    metaPixelId: import.meta.env?.VITE_META_PIXEL_ID || '',
    gscVerification: import.meta.env?.VITE_GSC_VERIFICATION || '',
  },

  hero: {
    eyebrow: 'ASSUNÇÃO E LOPES ADVOCACIA',
    headlineLead: 'Orientação jurídica para',
    headlineHighlight: 'decisões importantes.',
    subtitle:
      'Assessoria e consultoria jurídica para pessoas e empresas nas áreas Tributária, Empresarial, Civil e Penal, com ética, responsabilidade e atenção às particularidades de cada caso.',
    primaryCta: 'Fale com nosso escritório',
    secondaryCta: 'Conheça nossas áreas de atuação',
    locationLabel: 'Tangará da Serra — Mato Grosso',
  },

  trustRibbon: [
    {
      id: 'etica',
      label: 'Ética profissional',
      icon: 'etica',
    },
    {
      id: 'sigilo',
      label: 'Sigilo e confidencialidade',
      icon: 'sigilo',
    },
    {
      id: 'atendimento',
      label: 'Atendimento individualizado',
      icon: 'atencao',
    },
    {
      id: 'atuacao',
      label: 'Atuação jurídica responsável',
      icon: 'responsabilidade',
    },
  ] as TrustPillarItem[],

  about: {
    eyebrow: 'SOBRE O ESCRITÓRIO',
    title: 'Uma advocacia pautada pela ética e pela responsabilidade.',
    paragraphs: [
      'A Assunção e Lopes Advocacia atua na assessoria e consultoria jurídica para pessoas e empresas, considerando as particularidades de cada demanda.',
      'Nossa atuação é orientada pela ética profissional, pelo sigilo, pela transparência e pelo compromisso com uma comunicação clara e responsável.',
      'Buscamos compreender cada contexto para oferecer orientação jurídica fundamentada e alinhada às necessidades apresentadas.',
    ],
    highlights: ['Ética profissional', 'Transparência', 'Atenção individualizada'],
    shortSummary:
      'A Assunção e Lopes Advocacia, localizada em Tangará da Serra — Mato Grosso, atua na assessoria e consultoria jurídica para pessoas e empresas com ética profissional, sigilo, transparência e atenção individualizada às particularidades de cada caso.',
  },

  serviceProcess: {
    eyebrow: 'ATENDIMENTO',
    title: 'Entenda como funciona nosso atendimento.',
    description: 'Conheça os passos para iniciar seu contato com nosso escritório.',
    ctaLabel: 'Fale com nosso escritório',
    steps: [
      {
        number: '01',
        title: 'Acesse nosso canal de atendimento',
        description:
          'Clique em um dos botões de contato ou no botão flutuante de atendimento pelo WhatsApp.',
        icon: 'contato',
      },
      {
        number: '02',
        title: 'Preencha as informações iniciais',
        description:
          'Informe brevemente seu nome, perfil e área jurídica de interesse para direcionamento do atendimento.',
        icon: 'necessidade',
      },
      {
        number: '03',
        title: 'Continue pelo WhatsApp e consulte os próximos passos',
        description:
          'Revise a mensagem preparada no WhatsApp e consulte com o escritório as possibilidades de atendimento para sua demanda.',
        icon: 'passos',
      },
    ] as ProcessStepItem[],
  },

  practiceAreas: [
    {
      id: 'tributario',
      slug: 'direito-tributario',
      path: '/direito-tributario',
      title: 'Direito Tributário',
      landingHeadline: 'Assessoria e atuação em Direito Tributário.',
      shortDescription:
        'Questões tributárias, fiscais e administrativas relacionadas a pessoas e empresas.',
      landingDescription:
        'Orientação jurídica em questões tributárias, fiscais e administrativas relacionadas a pessoas e empresas.',
      approachNote:
        'Cada demanda tributária requer análise criteriosa da documentação fiscal, dos procedimentos administrativos e judiciais cabíveis e do contexto específico do contribuinte.',
      topics: [
        'Defesa administrativa e judicial tributária',
        'Questões relacionadas a débitos fiscais',
        'Restituição de tributos indevidos',
        'Execuções fiscais',
        'Mandados de segurança',
      ],
      icon: 'tributario',
      seo: {
        title: 'Direito Tributário | Assunção e Lopes Advocacia',
        description:
          'Assessoria e atuação em Direito Tributário em Tangará da Serra — MT. Orientação jurídica em questões tributárias, fiscais e administrativas.',
      },
    },
    {
      id: 'empresarial',
      slug: 'direito-empresarial',
      path: '/direito-empresarial',
      title: 'Direito Empresarial',
      landingHeadline: 'Orientação jurídica para as decisões da sua empresa.',
      shortDescription:
        'Assessoria jurídica empresarial, análise de contratos, defesa em execuções, revisão de juros abusivos e cobrança extrajudicial de dívidas.',
      cardHighlight: 'Advogado disponível 24h na assessoria empresarial.',
      landingDescription:
        'Assessoria jurídica em questões empresariais, societárias, contratuais e patrimoniais.',
      approachNote:
        'A assessoria empresarial observa a estrutura societária, as relações contratuais e as particularidades operacionais de cada organização para fundamentar decisões seguras.',
      topics: [
        'Assessoria jurídica empresarial',
        'Planejamento societário',
        'Contratos empresariais',
        'Reestruturação empresarial',
        'Recuperação judicial e extrajudicial',
        'Fusões e aquisições',
        'Renegociação de dívidas',
        'Proteção patrimonial',
        'Proteção de dados e LGPD',
      ],
      additionalServices: [
        {
          title: 'Análise e revisão de contratos',
          description:
            'Análise jurídica de contratos empresariais, revisão de cláusulas contratuais e identificação de possíveis riscos jurídicos.',
        },
        {
          title: 'Defesa em execuções',
          description:
            'Atuação jurídica na defesa em processos de execução, considerando as particularidades de cada demanda.',
        },
        {
          title: 'Revisional de juros abusivos',
          description:
            'Análise de contratos e encargos financeiros para identificação de possíveis juros abusivos e avaliação das medidas jurídicas cabíveis.',
        },
        {
          title: 'Cobrança extrajudicial de dívidas',
          description:
            'Assessoria jurídica na cobrança extrajudicial de créditos e negociação de dívidas.',
        },
      ],
      specialHighlight: {
        title: 'Assessoria empresarial com advogado disponível 24 horas.',
        description:
          'A assessoria jurídica empresarial dispõe de advogado disponível 24 horas, oferecendo suporte jurídico às empresas no âmbito da assessoria contratada.',
        ctaLabel: 'Conheça nossa assessoria empresarial',
      },
      icon: 'empresarial',
      seo: {
        title: 'Direito Empresarial | Assunção e Lopes Advocacia',
        description:
          'Orientação jurídica para as decisões da sua empresa em Tangará da Serra — MT. Assessoria jurídica empresarial, análise de contratos, defesa em execuções, revisão de juros abusivos e cobrança extrajudicial de dívidas.',
      },
    },
    {
      id: 'civil',
      slug: 'direito-civil',
      path: '/direito-civil',
      title: 'Direito Civil',
      landingHeadline: 'Orientação jurídica em questões civis, familiares e patrimoniais.',
      shortDescription:
        'Orientação jurídica em questões familiares, contratuais, sucessórias e patrimoniais.',
      landingDescription:
        'Atuação jurídica em demandas relacionadas às relações civis, familiares, contratuais e sucessórias.',
      approachNote:
        'As questões civis e familiares demandam escuta atenta, análise técnica da documentação e condução responsável, respeitando a realidade de cada situação.',
      topics: [
        'Direito de Família',
        'Divórcio e guarda de filhos',
        'Sucessões e heranças',
        'Contratos',
        'Obrigações',
        'Questões patrimoniais',
      ],
      icon: 'civil',
      seo: {
        title: 'Direito Civil | Assunção e Lopes Advocacia',
        description:
          'Orientação jurídica em questões civis, familiares e patrimoniais em Tangará da Serra — MT. Assunção e Lopes Advocacia.',
      },
    },
    {
      id: 'penal',
      slug: 'direito-penal',
      path: '/direito-penal',
      title: 'Direito Penal',
      landingHeadline: 'Orientação e defesa jurídica na esfera criminal.',
      shortDescription:
        'Orientação e defesa jurídica em procedimentos e demandas da esfera criminal.',
      landingDescription:
        'Atuação jurídica em procedimentos e demandas criminais, respeitando as particularidades de cada caso.',
      approachNote:
        'A atuação criminal exige rigor técnico, estrito sigilo profissional, respeito às garantias legais e acompanhamento criterioso em cada fase do procedimento.',
      topics: [
        'Defesa criminal',
        'Habeas corpus',
        'Tribunal do Júri',
        'Audiências de custódia',
        'Acompanhamento em delegacias',
        'Liberdade provisória',
        'Audiências de instrução e julgamento',
      ],
      icon: 'penal',
      seo: {
        title: 'Direito Penal | Assunção e Lopes Advocacia',
        description:
          'Orientação e defesa jurídica na esfera criminal em Tangará da Serra — MT. Assunção e Lopes Advocacia.',
      },
    },
  ] as PracticeAreaItem[],

  principles: [
    {
      id: 'etica',
      title: 'Ética profissional',
      description: 'Atuação orientada pelos deveres e princípios da advocacia.',
      icon: 'etica',
    },
    {
      id: 'sigilo',
      title: 'Sigilo e confiança',
      description: 'Respeito à confidencialidade das informações.',
      icon: 'sigilo',
    },
    {
      id: 'transparencia',
      title: 'Transparência',
      description: 'Comunicação clara e responsável durante o atendimento.',
      icon: 'transparencia',
    },
    {
      id: 'atencao',
      title: 'Atenção individualizada',
      description: 'Compreensão das particularidades de cada demanda jurídica.',
      icon: 'atencao',
    },
  ] as PrincipleItem[],

  partners: [
    {
      id: 'jorge-luiz',
      name: 'Jorge Luiz Assunção Silva',
      role: 'Advogado | Sócio',
      image: '/assets/aistudio/socio_262038b1.jpeg',
      alt: 'Retrato profissional do advogado Jorge Luiz Assunção Silva, sócio da Assunção e Lopes Advocacia',
    },
    {
      id: 'lilian-lopes',
      name: 'Lilian da Silva Lopes',
      role: 'Advogada | Sócia',
      image: '/assets/aistudio/socia_1bb0c472.png',
      alt: 'Retrato profissional da advogada Lilian da Silva Lopes, sócia da Assunção e Lopes Advocacia',
    },
  ] as PartnerItem[],

  intermediateCta: {
    title: 'Precisa de informações sobre atendimento jurídico?',
    subtitle:
      'Entre em contato com nosso escritório para consultar as possibilidades de atendimento relacionadas à sua necessidade.',
    ctaLabel: 'Fale com nosso escritório',
    hoursLabel: 'Segunda a sexta-feira, das 8h às 17h.',
  },

  faq: [
    {
      id: 'contato',
      question: 'Como posso entrar em contato com o escritório?',
      answer:
        'O contato pode ser realizado pelo WhatsApp ou pelos telefones disponibilizados nesta página.',
    },
    {
      id: 'areas',
      question: 'Quais são as áreas de atuação?',
      answer:
        'O escritório atua nas áreas de Direito Tributário, Empresarial, Civil e Penal.',
    },
    {
      id: 'horario',
      question: 'Qual é o horário de atendimento?',
      answer: 'De segunda a sexta-feira, das 8h às 17h.',
    },
    {
      id: 'localizacao',
      question: 'Onde o escritório está localizado?',
      answer:
        'Na Avenida Brasil, nº 1049-N, Jardim Europa, em Tangará da Serra, Mato Grosso.',
    },
    {
      id: 'modalidades',
      question: 'Como obter informações sobre as modalidades de atendimento?',
      answer:
        'Entre em contato com o escritório para consultar as possibilidades de atendimento de acordo com sua necessidade.',
    },
  ] as FaqItem[],

  contactForm: {
    modalTitle: 'Como podemos atendê-lo?',
    floatingHeaderTitle: 'Atendimento jurídico',
    floatingHeaderSubtitle: 'Assunção e Lopes Advocacia',
    floatingGreeting: 'Olá! Como podemos atendê-lo?',
    description:
      'Preencha as informações abaixo para iniciar seu atendimento pelo WhatsApp.',
    hoursNote: 'Segunda a sexta-feira, das 8h às 17h.',
    nameLabel: 'Seu nome',
    namePlaceholder: 'Digite seu nome',
    profileLabel: 'Você busca atendimento para:',
    profileOptions: ['Pessoa física', 'Empresa'] as ClientProfileOption[],
    areaLabel: 'Qual área jurídica deseja consultar?',
    areaOptions: [
      'Direito Tributário',
      'Direito Empresarial',
      'Direito Civil',
      'Direito Penal',
      'Não sei identificar / Outros assuntos',
    ] as ContactInterestOption[],
    confidentialityNote:
      'Não é necessário informar detalhes do seu caso neste formulário.',
    submitLabel: 'Continuar pelo WhatsApp',
  },
} as const;

export function buildWhatsAppRedirectUrl(params: {
  name: string;
  profile: ClientProfileOption;
  area: ContactInterestOption;
}): string {
  const cleanName = params.name.trim();
  const message = [
    'Olá! Acessei o site da Assunção e Lopes Advocacia e gostaria de informações sobre atendimento jurídico.',
    '',
    `Nome: ${cleanName}`,
    '',
    `Perfil: ${params.profile}`,
    '',
    `Área de interesse: ${params.area}`,
  ].join('\n');

  return `https://wa.me/${siteConfig.contact.whatsappInternational}?text=${encodeURIComponent(message)}`;
}
