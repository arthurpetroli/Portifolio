// =============================================================================
// Single source of truth for the portfolio content.
// Experience, education, certifications, languages and projects follow the
// resume (December 2026 version). When the resume changes, update this file:
// counts and terminal outputs below are derived from these data on purpose.
// =============================================================================

// -----------------------------------------------------------------------------
// Types
// -----------------------------------------------------------------------------
export interface Skill {
  name: string;
  /** Level from 0 to 100. Omitted when the skill is described by a note instead. */
  level?: number;
  /** Short text shown instead of the percentage (e.g. "Básico"). */
  note?: string;
}

export type SkillCategoryId = "frontend" | "backend" | "database" | "devops" | "ai" | "data" | "other";

export interface Certification {
  name: string;
  issuer: string;
  date: string;
  /** AI-related certification (also listed in the AI section). */
  ai?: boolean;
}

export interface CertificationGroup {
  id: string;
  label: string;
  items: Certification[];
}

export interface Experience {
  company: string;
  /** Full organization name, when the short name is not self-explanatory. */
  org?: string;
  role: string;
  period: string;
  type: string;
  description: string[];
  stack: string[];
  current: boolean;
}

export interface ProjectMetric {
  value: string;
  label: string;
}

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  problem: string;
  solution: string;
  impact: string;
  /** Own contribution to the project, when relevant. */
  role?: string;
  tag: string;
  stack: string[];
  github: string | null;
  demo: string | null;
  featured: boolean;
  metrics: ProjectMetric[] | null;
}

export interface AiStudyItem {
  icon: string;
  title: string;
  description: string;
  /** Topics being studied right now, shown as chips under the description. */
  topics?: string[];
}

export interface AiPracticeItem {
  icon: string;
  title: string;
  context: string;
  description: string;
  tags: string[];
  link?: { label: string; href: string };
}

// -----------------------------------------------------------------------------
// Constants
// -----------------------------------------------------------------------------
const AI_AGENTS_BUILT = 5;
const SITE_URL = "https://portifolio-ruddy-phi-20.vercel.app/";

// Personal Data
export const personalData = {
  name: "Arthur Petroli",
  role: "Full Stack Developer · Foco em IA Generativa",
  tagline: "Do back-end aos agentes de IA: software que resolve problemas reais",
  bio: [
    "Estudante concluinte de Engenharia de Computação na UTFPR, movido pela curiosidade de entender como sistemas funcionam em sua essência.",
    "Especializado em Back-end e Full Stack com Python, React e APIs REST. Construo arquiteturas sólidas, escaláveis e interfaces que fazem sentido.",
    "Meu foco hoje é IA generativa: desenvolvi cinco agentes de IA para gestão de projetos na SONDA, atuei no back-end de uma plataforma de feedback com IA na UTFPR e sigo estudando Claude, ChatGPT e agentes de IA.",
    "Não apenas codifico - eu projeto soluções que resolvem problemas reais."
  ],
  email: "arthurpetroli@gmail.com",
  github: "https://github.com/arthurpetroli",
  linkedin: "https://www.linkedin.com/in/arthur-petroli-351013144/",
  site: SITE_URL,
  location: "Brasil"
};

// Education & languages
export const educationData = {
  course: "Engenharia de Computação",
  institution: "UTFPR",
  detail: "Concluinte · desde 2021"
};

export const languagesData = [
  { name: "Português", level: "Nativo" },
  { name: "Inglês", level: "Intermediário (B1/B2)" },
  { name: "Espanhol", level: "Básico a intermediário" }
];

// Skills organized by category
export const skillsData: Record<SkillCategoryId, Skill[]> = {
  frontend: [
    { name: "React", level: 85 },
    { name: "TypeScript", level: 80 },
    { name: "Tailwind CSS", level: 90 },
    { name: "Three.js", level: 65 },
    { name: "Framer Motion", level: 75 },
  ],
  backend: [
    { name: "Python", level: 90 },
    { name: "FastAPI", level: 85 },
    { name: "Django & Django Ninja", level: 80 },
    { name: "Node.js", level: 70 },
    { name: "Celery", level: 75 },
  ],
  database: [
    { name: "PostgreSQL", level: 80 },
    { name: "SQL & SQLite", note: "Modelagem e consultas" },
    { name: "MongoDB", level: 65 },
    { name: "Redis", level: 70 },
  ],
  devops: [
    { name: "Git & GitHub", level: 90 },
    { name: "Linux", level: 80 },
    { name: "CI/CD (GitHub Actions)", level: 80 },
    { name: "Docker", note: "Básico" },
  ],
  ai: [
    { name: "IA Generativa & LLMs", note: "Aplicada em produtos e automação" },
    { name: "Agentes de IA", note: `${AI_AGENTS_BUILT} agentes na SONDA` },
    { name: "ML & NLP", note: "Fundamentos e experimentos" },
    { name: "TensorFlow", level: 70 },
    { name: "Pandas", level: 80 },
    { name: "LSTM/RNN", level: 65 },
  ],
  data: [
    { name: "Power BI", note: "Dashboards com conexão automática" },
    { name: "Power Automate", note: "Automação de prints (SAP)" },
    { name: "Excel", note: "Gantt e dashboards" },
    { name: "Python para automação", note: "Processos e scripts" },
    { name: "SAP", note: "Noções" },
  ],
  other: [
    { name: "VHDL", level: 75 },
    { name: "C/C++", level: 70 },
    { name: "Scrum & Kanban", level: 85 },
    { name: "Java", note: "Sistemas distribuídos" },
    { name: "Arduino / ESP32", note: "IoT e prototipagem" },
    { name: "Redes & Cibersegurança", note: "Cisco Networking Academy" },
  ]
};

// Certifications & courses (same list as the resume, grouped for display)
export const certificationsData: CertificationGroup[] = [
  {
    id: "ai-data",
    label: "IA & Dados",
    items: [
      { name: "Google AI", issuer: "Google", date: "ago/2026", ai: true },
      { name: "Advanced Microsoft 365 Copilot AI: Build & Use Agents", issuer: "Knowledge Accelerators", date: "ago/2026", ai: true },
      { name: "Introduction to Microsoft Copilot", issuer: "Microsoft", date: "ago/2026", ai: true },
      { name: "IA para DEVs", issuer: "OneBitCode", date: "fev/2026", ai: true },
      { name: "Ask Questions to Make Data-Driven Decisions", issuer: "Google", date: "set/2026" },
      { name: "Foundations: Data, Data, Everywhere", issuer: "Google", date: "ago/2026" },
    ]
  },
  {
    id: "dev",
    label: "Desenvolvimento & Processos",
    items: [
      { name: "CSS 3", issuer: "OneBitCode", date: "out/2025" },
      { name: "HTML 5", issuer: "OneBitCode", date: "set/2025" },
      { name: "Docker na Prática", issuer: "OneBitCode", date: "ago/2025" },
      { name: "Análise de Requisitos", issuer: "OneBitCode", date: "jun/2025" },
      { name: "Metodologias Ágeis (SCRUM)", issuer: "OneBitCode", date: "jun/2025" },
      { name: "Comunicação Assertiva", issuer: "Atuar Cursos", date: "jun/2025" },
      { name: "Contribuindo em um Projeto Open Source no GitHub", issuer: "DIO", date: "ago/2024" },
      { name: "Introdução ao .NET", issuer: "DIO", date: "ago/2024" },
      { name: "Versionamento de Código com Git e GitHub", issuer: "DIO", date: "ago/2024" },
      { name: "Git e GitHub", issuer: "Alura", date: "set/2022" },
    ]
  },
  {
    id: "network",
    label: "Redes, Segurança & IoT",
    items: [
      { name: "Segurança de Endpoint", issuer: "Cisco Networking Academy", date: "jun/2025" },
      { name: "Dispositivos de Rede e Configuração Inicial", issuer: "Cisco Networking Academy", date: "abr/2025" },
      { name: "Conceitos Básicos de Rede", issuer: "Cisco Networking Academy", date: "mar/2025" },
      { name: "Introduction to Cybersecurity", issuer: "Cisco Networking Academy", date: "mar/2025" },
      { name: "Network Defense", issuer: "Cisco Networking Academy", date: "mar/2025" },
      { name: "CCNA: Introduction to Networks", issuer: "Cisco Networking Academy", date: "fev/2025" },
      { name: "Introduction to IoT", issuer: "Cisco Networking Academy", date: "out/2021" },
    ]
  }
];

export const certificationsTotal = certificationsData.reduce((total, group) => total + group.items.length, 0);

export const aiCertifications: Certification[] = certificationsData
  .flatMap((group) => group.items)
  .filter((cert) => cert.ai);

// Experience (most recent first, same order as the resume)
export const experienceData: Experience[] = [
  {
    company: "SONDA",
    role: "Estagiário em Projetos",
    period: "Jul 2026 - Dez 2026",
    type: "Remoto",
    description: [
      "Projetos de Soluções de Negócio (Fiscal e Comex), com foco em automação, análise de dados e IA aplicada à gestão de projetos",
      "Desenvolvimento de cinco agentes de IA generativa: gerador de ata das reuniões do Teams, validador de propostas e de especificações funcionais e apoio ao plano de projeto e à governança",
      "Automação de prints com foco em SAP: fluxo no Power Automate que captura telas e mensagens do sistema e gera documento Word automaticamente, além de versão em Python",
      "Dashboards em Power BI com conexão automática às fontes de dados e planilha de gestão de projetos em Excel (milestones, Gantt, carga de trabalho e dashboard)",
      "Participação em migração de dados entre bases, incluindo limpeza dos dados migrados"
    ],
    stack: ["Agentes de IA", "IA Generativa", "Power Automate", "Power BI", "Excel", "Python", "SAP"],
    current: false
  },
  {
    company: "UTFPR",
    org: "Universidade Tecnológica Federal do Paraná",
    role: "Bolsista de Desenvolvimento Back-end",
    period: "Abr 2026 - Dez 2026",
    type: "Remoto",
    description: [
      "Back-end do projeto InovaGrad (EntendAI): sistema de feedback automatizado com IA generativa para estudantes de Engenharia de Software",
      "Arquitetura modular com Python, FastAPI e PostgreSQL, com ambiente preparado em Docker",
      "Modelagem e desenvolvimento de APIs para usuários, disciplinas, turmas, atividades, rubricas, submissões e histórico de tentativas",
      "Estrutura de integração com modelos de IA generativa para feedback personalizado, orientado pelos critérios definidos pelo professor"
    ],
    stack: ["Python", "FastAPI", "PostgreSQL", "Docker", "IA Generativa"],
    current: false
  },
  {
    company: "NEES",
    org: "Núcleo de Excelência em Tecnologias Sociais",
    role: "Desenvolvedor de Back-end",
    period: "Jan 2026 - Jul 2026",
    type: "Remoto",
    description: [
      "Back-end de sistema de gestão de creches com Python (Django) e Django Ninja para APIs REST",
      "Regras de negócio e endpoints com foco em consistência, validação e manutenibilidade",
      "Celery para tarefas assíncronas e processamento por filas, incluindo rotinas de reprocessamento e controle de execuções",
      "Trabalho colaborativo em time, apoiando melhorias de desempenho e evolução contínua das soluções"
    ],
    stack: ["Python", "Django", "Django Ninja", "Celery", "APIs REST"],
    current: false
  },
  {
    company: "Therion",
    org: "Empresa Júnior de Eng. de Computação (UTFPR)",
    role: "Assessor de Projetos",
    period: "Abr 2025 - Jun 2026",
    type: "Presencial",
    description: [
      "Projeto Arcseed (software para design de interiores e edifícios com uso de IA): back-end com integrações, organização de código e APIs, além de prototipagem 3D",
      "Ambiente ágil (Scrum/Kanban): definição de requisitos, tarefas em sprint e versionamento em Git/GitHub",
      "Eventos e pitches (ex.: Londrina Junior/LDJR), reforçando comunicação técnica e alinhamento com stakeholders",
      "Capacitações internas em CI/CD (GitHub Actions) e boas práticas; processo trainee (abr-mai/2025) em todas as diretorias, com Pipefy e Scrum"
    ],
    stack: ["Back-end", "APIs", "IA", "Scrum/Kanban", "GitHub Actions"],
    current: false
  },
  {
    company: "Projetos Acadêmicos",
    org: "UTFPR",
    role: "Desenvolvedor (diversos)",
    period: "2024 - 2025",
    type: "Acadêmico",
    description: [
      "Sistemas distribuídos: cliente/servidor TCP em Java com protocolo JSON, operações em arquivo e logging",
      "CI/CD: pipelines com GitHub Actions para build, testes e deploy em homologação (Railway/Vercel)",
      "ML/NLP: experimentos com LDA e análise de sentimento em tweets (Python)",
      "Chatbot em equipe para micro e pequenas empresas, com foco em resolução de problemas e organização do trabalho"
    ],
    stack: ["Java", "Python", "NLP", "GitHub Actions", "Chatbot"],
    current: false
  }
];

// Projects
export const projectsData: Project[] = [
  {
    id: "eduai",
    title: "EduAI",
    subtitle: "Conteúdo Educacional com IA",
    description: "Plataforma web com IA generativa para professores: a partir de matéria, tópico e nível de ensino, gera textos de apoio, exercícios e avaliações que podem ser revisados, editados e exportados em DOCX/PDF. API REST em FastAPI com arquitetura em camadas, autenticação e logging.",
    problem: "Professores gastam horas criando materiais didáticos personalizados",
    solution: "IA generativa gera textos de apoio, exercícios e avaliações a partir de parâmetros pedagógicos; o professor revisa, edita e exporta",
    impact: "Estudo exploratório com 9 professores da Educação Básica avaliou usabilidade, aceitação da tecnologia, carga de trabalho e tempo de preparação",
    tag: "IA",
    stack: ["FastAPI", "Python", "PostgreSQL", "OpenAI", "React", "CI/CD"],
    github: null,
    demo: "https://edu-ai-drab.vercel.app/",
    featured: true,
    metrics: [
      { value: "9", label: "Professores no estudo" },
      { value: "3", label: "Tipos de material gerado" },
      { value: "CI/CD", label: "GitHub Actions" }
    ]
  },
  {
    id: "entendai",
    title: "EntendAI (InovaGrad)",
    subtitle: "Feedback Formativo com IA Generativa",
    description: "Plataforma web de feedback formativo para Engenharia de Software: o professor define a rubrica, o estudante envia a resposta com uma reflexão e recebe feedback por critério, com a nota recalculada fora do modelo. Back-end modular em Python, FastAPI e PostgreSQL, com ambiente em Docker.",
    problem: "Dar feedback formativo por critério a estudantes, sem deixar a nota nas mãos do modelo",
    solution: "O professor define a rubrica; a IA generativa devolve feedback por critério e a nota é recalculada fora do modelo",
    impact: "Avaliada em quatro estudos, com SUS médio de 91,4 no teste com 9 estudantes",
    role: "Back-end e orquestração de IA: APIs de usuários, disciplinas, turmas, atividades, rubricas, submissões e histórico de tentativas",
    tag: "IA",
    stack: ["Python", "FastAPI", "PostgreSQL", "Docker", "IA Generativa"],
    github: null,
    demo: null,
    featured: false,
    metrics: null
  },
  {
    id: "iabolsa",
    title: "IA Bolsa - Previsão LSTM",
    subtitle: "Machine Learning para Finanças",
    description: "Modelo de Machine Learning com LSTM para séries temporais de preços de ações, com pipeline reprodutível: preparo de dados (limpeza, normalização e janelas temporais), treino/validação, métricas e visualização do desempenho.",
    problem: "Tomada de decisão em investimentos sem base analítica",
    solution: "Previsões baseadas em padrões históricos com IA",
    impact: "Análise preditiva de séries temporais financeiras",
    tag: "AI/ML",
    stack: ["Python", "TensorFlow", "Keras", "Pandas", "NumPy", "Matplotlib"],
    github: "https://github.com/arthurpetroli/IABolsa",
    demo: null,
    featured: false,
    metrics: null
  },
  {
    id: "processador",
    title: "Processador VHDL 10-bit",
    subtitle: "Arquitetura de Hardware",
    description: "Implementação completa de processador digital modular com ULA, registradores e unidade de controle. Validado via simulação e sintetizado em FPGA.",
    problem: "Entendimento profundo de arquitetura de computadores",
    solution: "Construção de processador do zero em linguagem de descrição de hardware",
    impact: "Domínio completo do ciclo de execução de instruções",
    tag: "HARDWARE",
    stack: ["VHDL", "Quartus Prime", "FPGA", "ModelSim"],
    github: "https://github.com/arthurpetroli/Processador",
    demo: null,
    featured: false,
    metrics: null
  },
  {
    id: "portfolio",
    title: "Portfólio Pessoal Interativo",
    subtitle: "React, Three.js e Terminal",
    description: "Site de portfólio para apresentar projetos, stack técnica e experiência, com foco em responsividade, experiência do usuário e organização das informações para recrutadores. Inclui cena 3D, terminal interativo e painel com dados do GitHub.",
    problem: "Apresentar projetos, stack e experiência de forma clara para quem avalia o perfil",
    solution: "Site interativo e responsivo, com o conteúdo organizado por relevância",
    impact: "Foco em responsividade e experiência do usuário",
    tag: "WEB",
    stack: ["React", "TypeScript", "Tailwind", "Three.js", "Framer Motion"],
    github: "https://github.com/arthurpetroli/Portifolio",
    demo: null,
    featured: false,
    metrics: null
  },
  {
    id: "pixeldex",
    title: "PixelDex Pro",
    subtitle: "Pokedex Interativa",
    description: "Aplicação completa de exploração de Pokémons com interface moderna e funcionalidades avançadas de busca e filtro.",
    problem: "Pokedexes existentes são genéricas e sem personalidade",
    solution: "UI/UX imersiva com animações fluidas e dados completos",
    impact: "Experiência de descoberta gamificada",
    tag: "WEB",
    stack: ["React", "TypeScript", "Tailwind", "PokeAPI"],
    github: "https://github.com/arthurpetroli/PixelDexPro",
    demo: null,
    featured: false,
    metrics: null
  },
  {
    id: "sololeveling",
    title: "Solo Leveling System",
    subtitle: "Gamificação de Produtividade",
    description: "Sistema inspirado no manhwa Solo Leveling para transformar tarefas diárias em missões, com sistema de XP, níveis e conquistas.",
    problem: "Falta de motivação para tarefas rotineiras",
    solution: "Gamificação com sistema de progressão e recompensas",
    impact: "Aumento de produtividade através de mecânicas de jogos",
    tag: "WEB",
    stack: ["React", "TypeScript", "Zustand", "Tailwind"],
    github: "https://github.com/arthurpetroli/solo-leveling",
    demo: null,
    featured: false,
    metrics: null
  }
];

// AI focus: what is being studied right now and what was already applied in practice
const eduaiDemo = projectsData.find((project) => project.id === "eduai")?.demo;

export const aiFocusData: { studying: AiStudyItem[]; practice: AiPracticeItem[] } = {
  studying: [
    {
      icon: "sparkles",
      title: "IA Generativa",
      description: "LLMs na prática: instruções, contexto e avaliação das respostas dos modelos."
    },
    {
      icon: "brain",
      title: "Claude",
      description: "Aprendendo a usar o Claude (Anthropic) em fluxos de desenvolvimento e automação.",
      topics: ["Agentes de IA", "Prompts", "Contexto e instruções"]
    },
    {
      icon: "chat",
      title: "ChatGPT",
      description: "Aprendendo a usar o ChatGPT (OpenAI) em produtos e automações.",
      topics: ["Agentes de IA", "Prompts", "Ajuste iterativo"]
    },
    {
      icon: "bot",
      title: "Agentes de IA",
      description: "Agentes que planejam, usam ferramentas e automatizam tarefas, evolução do que já construí na SONDA."
    }
  ],
  practice: [
    {
      icon: "workflow",
      title: "Agentes de IA para gestão de projetos",
      context: "SONDA · Estágio em Projetos",
      description: `${AI_AGENTS_BUILT} agentes de IA generativa: gerador de ata das reuniões do Teams, validador de propostas e de especificações funcionais e apoio ao plano de projeto e à governança, com instruções, contexto e ajuste iterativo das respostas.`,
      tags: ["Agentes de IA", "Instruções e contexto", "Ajuste iterativo"]
    },
    {
      icon: "graduation",
      title: "Feedback com IA generativa",
      context: "UTFPR · EntendAI (InovaGrad)",
      description: "Back-end e orquestração de IA em uma plataforma de feedback formativo: o professor define a rubrica e a IA generativa devolve feedback por critério, com a nota recalculada fora do modelo. Avaliada em quatro estudos, com SUS médio de 91,4 (9 estudantes).",
      tags: ["FastAPI", "PostgreSQL", "Docker", "IA Generativa"]
    },
    {
      icon: "sparkles",
      title: "EduAI: conteúdo educacional com IA",
      context: "UTFPR · Projeto acadêmico",
      description: "Gera textos de apoio, exercícios e avaliações a partir de parâmetros pedagógicos. Estudo exploratório com 9 professores da Educação Básica.",
      tags: ["FastAPI", "IA Generativa", "CI/CD"],
      ...(eduaiDemo ? { link: { label: "Ver demo", href: eduaiDemo } } : {})
    },
    {
      icon: "cube",
      title: "Arcseed: software com IA para design de interiores",
      context: "Therion · Assessor de Projetos",
      description: "Back-end (integrações, organização de código e APIs) e prototipagem 3D em um software para design de interiores e edifícios com uso de IA.",
      tags: ["Back-end", "APIs", "Prototipagem 3D"]
    }
  ]
};

// About section highlights (derived from the data above, so they cannot drift)
export const aboutStats = [
  { label: "Agentes de IA criados", value: String(AI_AGENTS_BUILT), icon: "bot" },
  { label: "Experiências", value: String(experienceData.filter((exp) => exp.type !== "Acadêmico").length), icon: "briefcase" },
  { label: "Certificações", value: String(certificationsTotal), icon: "award" },
];

// -----------------------------------------------------------------------------
// Terminal helpers (outputs derived from the data above)
// -----------------------------------------------------------------------------
const BOX_INNER = Math.max(41, personalData.role.length + 4);
const boxLine = (text: string) => `│  ${text.padEnd(BOX_INNER - 2)}│`;

const levelOf = (name: string): number => {
  for (const skills of Object.values(skillsData)) {
    const found = skills.find((skill) => skill.name === name);
    if (found?.level !== undefined) return found.level;
  }
  return 0;
};

const barOf = (name: string): string => {
  const level = levelOf(name);
  const filled = Math.round(level / 10);
  return `${name} ${"█".repeat(filled)}${"░".repeat(10 - filled)} ${level}%`;
};

const experienceLines = experienceData.flatMap((exp) => [
  `▸ ${exp.company} (${exp.period})`,
  `  ${exp.role} | ${exp.type}`,
  `  ${exp.stack.slice(0, 4).join(", ")}`,
  ""
]);

const projectLines = projectsData.flatMap((project) => {
  const link = project.demo ?? project.github;
  return [
    `[${project.featured ? "DESTAQUE · " : ""}${project.tag}] ${project.title}`,
    `  → ${project.subtitle}`,
    `  → Stack: ${project.stack.slice(0, 4).join(" + ")}`,
    ...(link ? [`  → ${link}`] : []),
    ""
  ];
});

const iaOutput = [
  "// IA & AGENTES",
  "",
  "Em estudo agora:",
  ...aiFocusData.studying.map(
    (item) => `  → ${item.title}${item.topics ? ` (${item.topics.join(", ")})` : ""}`
  ),
  "",
  "Na prática:",
  ...aiFocusData.practice.map((item) => `  → ${item.title} (${item.context.split(" · ")[0]})`),
  "",
  "Dica: digite 'certs' para ver as certificações."
];

const iaCommand = {
  description: "IA, agentes e o que estou estudando",
  output: iaOutput
};

// Terminal commands
export const terminalCommands: Record<string, { description: string; output: string | string[] }> = {
  help: {
    description: "Lista todos os comandos disponíveis",
    output: [
      "Comandos disponíveis:",
      "",
      "  about       - Quem sou eu",
      "  ia          - IA, agentes e o que estou estudando",
      "  skills      - Minhas habilidades técnicas",
      "  projects    - Meus projetos",
      "  contact     - Como me encontrar",
      "  experience  - Minha experiência",
      "  education   - Minha formação",
      "  certs       - Certificações e cursos",
      "  hobbies     - O que faço além de codar",
      "  clear       - Limpa o terminal",
      "",
      "Dica: Digite qualquer comando para descobrir mais!"
    ]
  },
  about: {
    description: "Informações sobre mim",
    output: [
      `┌${"─".repeat(BOX_INNER)}┐`,
      boxLine(personalData.name.toUpperCase()),
      boxLine(personalData.role),
      `└${"─".repeat(BOX_INNER)}┘`,
      "",
      "Estudante concluinte de Engenharia de Computação @ UTFPR",
      "Foco em back-end, full stack e IA generativa.",
      "",
      "→ Python, FastAPI, Django, React e APIs REST",
      `→ ${AI_AGENTS_BUILT} agentes de IA para gestão de projetos (SONDA)`,
      "→ Estudando agora: IA, Claude, ChatGPT e agentes",
      "→ Sempre aprendendo algo novo"
    ]
  },
  ia: iaCommand,
  ai: iaCommand,
  skills: {
    description: "Minhas habilidades",
    output: [
      "// TECH STACK",
      "",
      `Back-end:   ${barOf("Python")}`,
      `            ${barOf("FastAPI")}`,
      `            ${barOf("Django & Django Ninja")}`,
      "",
      `Frontend:   ${barOf("React")}`,
      `            ${barOf("TypeScript")}`,
      `            ${barOf("Tailwind CSS")}`,
      "",
      `Database:   ${barOf("PostgreSQL")}`,
      "",
      `DevOps:     ${barOf("Git & GitHub")}`,
      "            Docker (básico) · CI/CD com GitHub Actions",
      "",
      "IA:         IA generativa · Agentes de IA · ML/NLP",
      "Dados:      Power BI · Power Automate · Excel"
    ]
  },
  projects: {
    description: "Lista de projetos",
    output: ["// PROJETOS", "", ...projectLines.slice(0, -1)]
  },
  contact: {
    description: "Informações de contato",
    output: [
      "// VAMOS CONVERSAR?",
      "",
      "📧 Email:    arthurpetroli@gmail.com",
      "💼 LinkedIn: linkedin.com/in/arthur-petroli-351013144",
      "🐙 GitHub:   github.com/arthurpetroli",
      `🌐 Site:     ${new URL(SITE_URL).host}`,
      "",
      "Estou aberto a oportunidades, projetos freelance",
      "e colaborações interessantes!"
    ]
  },
  experience: {
    description: "Experiência profissional",
    output: ["// EXPERIÊNCIA", "", ...experienceLines.slice(0, -1)]
  },
  education: {
    description: "Formação acadêmica",
    output: [
      "// FORMAÇÃO",
      "",
      "▸ Engenharia de Computação (Bacharelado)",
      "  UTFPR - Universidade Tecnológica Federal do Paraná",
      "  Apucarana, PR | 09/2021 - atual (concluinte)",
      "",
      `// CERTIFICAÇÕES (${certificationsTotal}) - digite 'certs' para ver a lista`,
      "  → IA: Google AI, Microsoft 365 Copilot (agentes), IA para DEVs",
      "  → Redes e segurança: Cisco Networking Academy",
      "  → Dev e processos: OneBitCode, DIO, Alura",
      "",
      "// IDIOMAS",
      ...languagesData.map((language) => `  → ${language.name}: ${language.level}`)
    ]
  },
  certs: {
    description: "Certificações e cursos",
    output: [
      `// CERTIFICAÇÕES (${certificationsTotal})`,
      ...certificationsData.flatMap((group) => [
        "",
        `${group.label}:`,
        ...group.items.map((cert) => `  → ${cert.name} - ${cert.issuer} (${cert.date})`)
      ])
    ]
  },
  hobbies: {
    description: "Interesses pessoais",
    output: [
      "// ALÉM DO CÓDIGO",
      "",
      "🎮 Gaming (principalmente RPGs e strategy)",
      "📚 Leitura técnica e sci-fi",
      "🎵 Música enquanto codifico",
      "🧪 Experimentar novas tecnologias",
      "🚀 Criar projetos side-projects malucos"
    ]
  },
  clear: {
    description: "Limpa o terminal",
    output: ""
  },
  sudo: {
    description: "Easter egg",
    output: [
      "Você tentou usar sudo? 😏",
      "",
      "Desculpe, mas aqui você não tem permissões de root.",
      "Tente 'help' para comandos válidos!"
    ]
  },
  ls: {
    description: "Lista arquivos",
    output: [
      "drwxr-xr-x  projects/",
      "drwxr-xr-x  skills/",
      "-rw-r--r--  about.txt",
      "-rw-r--r--  contact.txt",
      "-rw-r--r--  README.md"
    ]
  },
  whoami: {
    description: "Quem é você",
    output: "visitor@nexus-station ~ You are exploring Arthur's digital universe"
  },
  pwd: {
    description: "Diretório atual",
    output: "/home/visitor/arthurpetroli/portfolio"
  },
  date: {
    description: "Data atual",
    output: new Date().toLocaleString('pt-BR', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  },
  neofetch: {
    description: "System info",
    output: [
      "       ╭──────────────────────╮",
      "       │  NEXUS STATION v1.0  │",
      "       ╰──────────────────────╯",
      "",
      "  ▄▀█ █▀█   OS: NexusOS (React + Three.js)",
      `  █▀█ █▀▀   Host: ${new URL(SITE_URL).host}`,
      "             Kernel: Vite 8.x",
      "             Shell: TypeScript",
      "             DE: Tailwind CSS",
      "             Terminal: Interactive CLI",
      "",
      "  [████████████████████████] 100%",
      "  System Status: ONLINE"
    ]
  }
};

// Differentials
export const differentialsData = [
  {
    icon: "code",
    title: "Clean Architecture",
    description: "Código bem estruturado, testável e fácil de manter. Não escrevo código que funciona - escrevo código que faz sentido."
  },
  {
    icon: "zap",
    title: "Performance First",
    description: "Otimização desde o início. Lazy loading, code splitting, caching - performance não é afterthought."
  },
  {
    icon: "lightbulb",
    title: "Product Thinking",
    description: "Não apenas implemento features - entendo o problema, proponho soluções e penso no impacto para o usuário."
  },
  {
    icon: "layers",
    title: "Full Stack Mindset",
    description: "Do banco de dados à interface. Entendo como as peças se conectam e construo sistemas coesos."
  },
  {
    icon: "rocket",
    title: "IA & Aprendizado Contínuo",
    description: "Tecnologia muda rápido. Estudo IA generativa, Claude, ChatGPT e agentes de IA e já apliquei IA generativa em projetos reais na SONDA e na UTFPR."
  },
  {
    icon: "puzzle",
    title: "Problem Solver",
    description: "Amo desafios técnicos. Quanto mais complexo o problema, mais interessante fica resolvê-lo."
  }
];
