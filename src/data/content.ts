// Personal Data
export const personalData = {
  name: "Arthur Petroli",
  role: "Full Stack Developer & Creative Engineer",
  tagline: "Transformando ideias em experiências digitais extraordinárias",
  bio: [
    "Estudante de Engenharia de Computação na UTFPR, movido pela curiosidade de entender como sistemas funcionam em sua essência.",
    "Especializado em Back-end e Full Stack com Python, React e APIs REST. Construo arquiteturas sólidas, escaláveis e interfaces que fazem sentido.",
    "Não apenas codifico - eu projeto soluções que resolvem problemas reais."
  ],
  email: "arthurpetroli@gmail.com",
  github: "https://github.com/arthurpetroli",
  linkedin: "https://www.linkedin.com/in/arthur-petroli-351013144/",
  location: "Brasil"
};

// Skills organized by category
export const skillsData = {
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
    { name: "Django", level: 80 },
    { name: "Node.js", level: 70 },
    { name: "Celery", level: 75 },
  ],
  database: [
    { name: "PostgreSQL", level: 80 },
    { name: "MongoDB", level: 65 },
    { name: "Redis", level: 70 },
  ],
  devops: [
    { name: "Docker", level: 75 },
    { name: "Git", level: 90 },
    { name: "Linux", level: 80 },
    { name: "CI/CD", level: 80 },
  ],
  ai: [
    { name: "TensorFlow", level: 70 },
    { name: "Pandas", level: 80 },
    { name: "LSTM/RNN", level: 65 },
  ],
  other: [
    { name: "VHDL", level: 75 },
    { name: "C/C++", level: 70 },
    { name: "Scrum", level: 85 },
  ]
};

// Projects
export const projectsData = [
  {
    id: "eduai",
    title: "EduAI",
    subtitle: "Plataforma Educacional com IA",
    description: "API REST desenvolvida em FastAPI com arquitetura em camadas. Sistema de geração de conteúdo educacional personalizado com integração de IA generativa.",
    problem: "Professores gastam horas criando materiais didáticos personalizados",
    solution: "Automação inteligente de geração de planos de aula e exercícios",
    impact: "Redução de 70% no tempo de preparação de aulas",
    stack: ["FastAPI", "Python", "PostgreSQL", "OpenAI", "React", "CI/CD"],
    github: null,
    demo: "https://edu-ai-drab.vercel.app/",
    featured: true,
    metrics: {
      requests: "10k+",
      uptime: "99.9%",
      users: "100+"
    }
  },
  {
    id: "pixeldex",
    title: "PixelDex Pro",
    subtitle: "Pokedex Interativa",
    description: "Aplicação completa de exploração de Pokémons com interface moderna e funcionalidades avançadas de busca e filtro.",
    problem: "Pokedexes existentes são genéricas e sem personalidade",
    solution: "UI/UX imersiva com animações fluidas e dados completos",
    impact: "Experiência de descoberta gamificada",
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
    stack: ["React", "TypeScript", "Zustand", "Tailwind"],
    github: "https://github.com/arthurpetroli/solo-leveling",
    demo: null,
    featured: false,
    metrics: null
  },
  {
    id: "iabolsa",
    title: "IA Bolsa - Previsão LSTM",
    subtitle: "Machine Learning para Finanças",
    description: "Modelo de deep learning para previsão de preços de ações utilizando redes LSTM. Pipeline completo de dados e avaliação de métricas.",
    problem: "Tomada de decisão em investimentos sem base analítica",
    solution: "Previsões baseadas em padrões históricos com IA",
    impact: "Análise preditiva de séries temporais financeiras",
    stack: ["Python", "TensorFlow", "Pandas", "NumPy", "Matplotlib"],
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
    stack: ["VHDL", "Quartus Prime", "FPGA", "ModelSim"],
    github: "https://github.com/arthurpetroli/Processador",
    demo: null,
    featured: false,
    metrics: null
  }
];

// Experience
export const experienceData = [
  {
    company: "NEES",
    role: "Desenvolvedor Back-end",
    period: "Jan 2026 - Atual",
    type: "Remoto",
    description: [
      "Desenvolvimento back-end de sistema de gestão escolar com Django e FastAPI",
      "Implementação de regras de negócio consistentes e modelagem de endpoints REST",
      "Gerenciamento de tarefas assíncronas e filas complexas utilizando Celery"
    ],
    current: true
  },
  {
    company: "Therion (Empresa Júnior)",
    role: "Membro de Projetos",
    period: "2025 - Atual",
    type: "Presencial",
    description: [
      "Desenvolvimento de integrações e APIs para projetos de software inovadores",
      "Cultura de metodologias ágeis (Scrum/Kanban) e versionamento colaborativo",
      "Criação de esteiras CI/CD via GitHub Actions e revisão de código"
    ],
    current: true
  }
];

// Terminal commands
export const terminalCommands: Record<string, { description: string; output: string | string[] }> = {
  help: {
    description: "Lista todos os comandos disponíveis",
    output: [
      "Comandos disponíveis:",
      "",
      "  about       - Quem sou eu",
      "  skills      - Minhas habilidades técnicas",
      "  projects    - Meus projetos",
      "  contact     - Como me encontrar",
      "  experience  - Minha experiência",
      "  education   - Minha formação",
      "  hobbies     - O que faço além de codar",
      "  clear       - Limpa o terminal",
      "",
      "Dica: Digite qualquer comando para descobrir mais!"
    ]
  },
  about: {
    description: "Informações sobre mim",
    output: [
      "┌─────────────────────────────────────────┐",
      "│  ARTHUR PETROLI                         │",
      "│  Full Stack Developer & Creative Eng.   │",
      "└─────────────────────────────────────────┘",
      "",
      "Estudante de Engenharia de Computação @ UTFPR",
      "Apaixonado por criar soluções que fazem diferença.",
      "",
      "→ Especialista em Python, React e arquiteturas escaláveis",
      "→ Foco em clean code, performance e UX",
      "→ Sempre aprendendo algo novo"
    ]
  },
  skills: {
    description: "Minhas habilidades",
    output: [
      "// TECH STACK",
      "",
      "Languages:    Python ██████████░ 90%",
      "              TypeScript ████████░░ 80%",
      "              JavaScript ████████░░ 80%",
      "",
      "Frontend:     React █████████░░ 85%",
      "              Tailwind ██████████░ 90%",
      "",
      "Backend:      FastAPI █████████░░ 85%",
      "              Django ████████░░░ 80%",
      "",
      "Database:     PostgreSQL ████████░░░ 80%",
      "",
      "DevOps:       Docker ███████░░░░ 75%",
      "              Git ██████████░ 90%"
    ]
  },
  projects: {
    description: "Lista de projetos",
    output: [
      "// PROJETOS PRINCIPAIS",
      "",
      "[FEATURED] EduAI",
      "  → Plataforma educacional com IA generativa",
      "  → Stack: FastAPI + React + PostgreSQL",
      "  → https://edu-ai-drab.vercel.app/",
      "",
      "[AI/ML] IA Bolsa",
      "  → Previsão de ações com LSTM",
      "  → Stack: Python + TensorFlow + Pandas",
      "",
      "[HARDWARE] Processador VHDL",
      "  → Arquitetura digital 10-bit",
      "  → Stack: VHDL + Quartus + FPGA",
      "",
      "Digite 'projects --all' para ver mais..."
    ]
  },
  contact: {
    description: "Informações de contato",
    output: [
      "// VAMOS CONVERSAR?",
      "",
      "📧 Email:    arthurpetroli@gmail.com",
      "💼 LinkedIn: linkedin.com/in/arthur-petroli-351013144",
      "🐙 GitHub:   github.com/arthurpetroli",
      "",
      "Estou aberto a oportunidades, projetos freelance",
      "e colaborações interessantes!"
    ]
  },
  experience: {
    description: "Experiência profissional",
    output: [
      "// EXPERIÊNCIA",
      "",
      "▸ NEES (Jan 2026 - Atual)",
      "  Desenvolvedor Back-end | Remoto",
      "  Django, FastAPI, Celery, PostgreSQL",
      "",
      "▸ Therion - Empresa Júnior (2025 - Atual)",
      "  Membro de Projetos",
      "  APIs, CI/CD, Scrum, Code Review"
    ]
  },
  education: {
    description: "Formação acadêmica",
    output: [
      "// FORMAÇÃO",
      "",
      "▸ Engenharia de Computação",
      "  UTFPR - Universidade Tecnológica Federal do PR",
      "  Em andamento",
      "",
      "// CERTIFICAÇÕES",
      "  → Cisco CCNA / Cybersecurity",
      "  → Docker & React (OneBitCode)",
      "  → Metodologias Ágeis (Scrum)"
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
      "  █▀█ █▀▀   Host: arthurpetroli.dev",
      "             Kernel: Vite 5.x",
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
    title: "Aprendizado Contínuo",
    description: "Tecnologia muda rápido. Mantenho-me atualizado e não tenho medo de aprender coisas novas."
  },
  {
    icon: "puzzle",
    title: "Problem Solver",
    description: "Amo desafios técnicos. Quanto mais complexo o problema, mais interessante fica resolvê-lo."
  }
];
