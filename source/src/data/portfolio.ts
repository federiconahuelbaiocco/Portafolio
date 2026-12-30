export type Lang = 'es' | 'en';
export type FilterKey = 'all' | 'dotnet' | 'cpp' | 'saas';

export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? '';

export function assetPath(path: string): string {
  if (!path || path.startsWith('http://') || path.startsWith('https://')) {
    return path;
  }
  return `${BASE_PATH}${path.startsWith('/') ? path : `/${path}`}`;
}

export const STATS_ENDPOINT =
  'https://script.google.com/macros/s/AKfycbyKFIdli6qiVJ8N2PiMmzehb3WWDKDEWz0vThc1LzJBd820l3Zmox_N9e2yzpFzIIMh/exec';
export const STATS_NAMESPACE = 'federico-baiocco-portfolio';
export const STATS_KEYS = {
  visits: 'page-views',
  downloads: 'cv-downloads',
} as const;

export const EMAIL_ADDRESS = 'federicobaiocco.nahuel@gmail.com';

export interface SkillItem {
  name: string;
  src: string;
  invertDark?: boolean;
}

export const SKILLS: SkillItem[] = [
  { name: 'HTML5', src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg' },
  { name: 'CSS3', src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg' },
  { name: 'JavaScript', src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg' },
  { name: 'C++', src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/cplusplus/cplusplus-original.svg' },
  { name: 'C#', src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/csharp/csharp-original.svg' },
  { name: '.NET', src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/dot-net/dot-net-original.svg' },
  { name: 'SQL Server', src: 'https://img.icons8.com/color/480/microsoft-sql-server.png' },
  { name: 'Next.js', src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg', invertDark: true },
  { name: 'React', src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg' },
  { name: 'TypeScript', src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg' },
  { name: 'Tailwind CSS', src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg' },
  { name: 'PostgreSQL', src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg' },
  { name: 'Prisma ORM', src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/prisma/prisma-original.svg', invertDark: true },
  { name: 'Vitest', src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vitest/vitest-original.svg' },
  { name: 'IA', src: '/img/gemini-ai.svg' },
];

export interface TechGroup {
  label: Record<Lang, string>;
  tone: 'emerald' | 'blue' | 'cyan' | 'slate';
  items: string[];
}

export const TECH_GROUPS: TechGroup[] = [
  {
    label: { es: 'Frontend & Full Stack', en: 'Frontend & Full Stack' },
    tone: 'emerald',
    items: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'JavaScript', 'HTML5', 'CSS3'],
  },
  {
    label: { es: 'Backend', en: 'Backend' },
    tone: 'blue',
    items: ['C#', '.NET Framework', 'ASP.NET MVC', 'ASP.NET Web API', 'Prisma ORM'],
  },
  {
    label: { es: 'Bases de Datos', en: 'Databases' },
    tone: 'cyan',
    items: ['PostgreSQL', 'SQL Server'],
  },
  {
    label: { es: 'IA, Testing & Otros', en: 'AI, Testing & Others' },
    tone: 'slate',
    items: ['IA', 'Vitest', 'C++'],
  },
];

export interface ProjectItem {
  id: string;
  featured?: boolean;
  flagshipTone?: 'amber' | 'blue';
  categories: FilterKey[];
  pill: Record<Lang, string>;
  title: Record<Lang, string>;
  description: Record<Lang, string>;
  img: string;
  imgAlt: string;
  logo?: string;
  techs: string[];
  liveUrl?: string;
  liveLabel?: Record<Lang, string>;
  githubUrl?: string;
  privateRepo?: boolean;
  isCover?: boolean;
}

export const PROJECTS: ProjectItem[] = [
  {
    id: 'logistra',
    featured: true,
    flagshipTone: 'amber',
    categories: ['saas'],
    pill: {
      es: 'B2B SaaS · Plataforma de Obras',
      en: 'B2B SaaS · Construction Platform',
    },
    title: {
      es: 'Logistra BuildTech — Gestión Integral de Obras & Presupuestos',
      en: 'Logistra BuildTech — Construction Management & Budget SaaS',
    },
    description: {
      es: 'Plataforma SaaS B2B multi-tenant desarrollada para constructoras, contratistas y gremios. Traduce la informalidad y los desfasajes del terreno a reglas de negocio de software: confección de presupuestos con IA multimodal (audios de WhatsApp), control de avance físico vs cobranzas (balance $0 estricto y prevención de edge cases), modo sol de alto contraste para obra y arquitectura PWA offline-first.',
      en: 'Comprehensive multi-tenant B2B SaaS developed for construction firms, general contractors, and trade specialists. Translates field informality and operational friction into software business rules: multimodal AI budgeting (from WhatsApp voice notes), physical vs financial progress tracking (strict $0 balance & edge-case prevention), high-contrast Sunlight Mode for job sites, and offline-first PWA architecture.',
    },
    img: '/img/logistra-buildtech.jpeg',
    imgAlt: 'Logistra BuildTech SaaS',
    logo: '/img/logistra-logo.jpg',
    isCover: true,
    techs: [
      'Next.js 16',
      'TypeScript',
      'React 19',
      'PostgreSQL',
      'Prisma ORM',
      'IA Multimodal',
      'Tailwind v4',
      'PWA Offline',
      'Cloudflare R2',
      'MercadoPago SDK',
    ],
    liveUrl: 'https://logistrabuildtech.com.ar',
    liveLabel: { es: 'Ir a la plataforma oficial', en: 'Visit Official Platform' },
    privateRepo: true,
  },
  {
    id: 'sadofe',
    featured: true,
    flagshipTone: 'blue',
    categories: ['saas'],
    pill: {
      es: 'PWA Hospitalaria · UX de Campo',
      en: 'Hospital PWA · Field UX',
    },
    title: {
      es: 'Control de Asistencia Enfermería (SADOFE)',
      en: 'Nursing Attendance Control (SADOFE)',
    },
    description: {
      es: 'PWA hospitalaria mobile-first diseñada para la supervisión de enfermería del Hospital Bonorino Udaondo. Gestiona dotación diaria, pase de asistencia de guardia, censo de camas, infectología, documentación institucional cifrada en Cloudflare R2 y emisión oficial de reportes A4 en PDF con firma y sello digital, blindada con validaciones atómicas y seguridad JWT.',
      en: 'Mobile-first hospital PWA engineered for nursing supervision at Hospital Bonorino Udaondo. Manages daily staffing, shift attendance, bed census, infectology tracking, encrypted institutional documentation on Cloudflare R2, and official A4 PDF supervision reports with digital signature & stamp, backed by atomic validations and JWT security.',
    },
    img: '/img/default-DEMO.png',
    imgAlt: 'Control de Asistencia Enfermería SADOFE',
    techs: [
      'Next.js 16',
      'React 19',
      'TypeScript',
      'PostgreSQL (Neon)',
      'Prisma ORM',
      'Tailwind v4',
      'PWA',
      'React-PDF',
      'Cloudflare R2',
      'JWT Auth',
      'Vitest',
    ],
    liveUrl: 'https://control-asistencia-enfermeria.vercel.app/',
    liveLabel: { es: 'Ir al sitio web', en: 'Visit Website' },
    privateRepo: true,
  },
  {
    id: 'mediflow',
    categories: ['dotnet'],
    pill: { es: 'Plataforma Clínica · Full Stack', en: 'Clinical Platform · Full Stack' },
    title: { es: 'MediFlow - Gestión Clínica', en: 'MediFlow - Clinical Management' },
    description: {
      es: 'Plataforma de gestión adaptable para profesionales de la salud, centrada en la administración de turnos, pacientes y su historial clínico.',
      en: 'Adaptable healthcare management platform focusing on appointment scheduling, patient records, and medical histories.',
    },
    img: 'https://img.icons8.com/color/96/health-book.png',
    imgAlt: 'Gestión Clínica',
    techs: ['C#', 'ASP.NET', 'SQL Server', 'JavaScript', 'CSS3'],
    githubUrl: 'https://github.com/federiconahuelbaiocco/TPCuatrimestral-equipo-23A',
  },
  {
    id: 'api-productos',
    categories: ['dotnet'],
    pill: { es: 'Backend · RESTful API', en: 'Backend · RESTful API' },
    title: { es: 'API para Gestión de Productos', en: 'Product Catalog Management API' },
    description: {
      es: 'API REST para la gestión de un catálogo de productos. Implementa endpoints para ABM, listado y búsqueda con validaciones y manejo de errores.',
      en: 'RESTful API for product catalog management. Features CRUD endpoints, listing, and search with strict validation and error handling.',
    },
    img: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postman/postman-original.svg',
    imgAlt: 'Postman API',
    techs: ['ASP.NET Web API', 'C#', 'RESTful', 'Postman', 'SQL Server'],
    githubUrl: 'https://github.com/federiconahuelbaiocco/tp-api-equipo-23A',
  },
  {
    id: 'vouchers',
    categories: ['dotnet'],
    pill: { es: 'Web App · Arquitectura en Capas', en: 'Web App · N-Tier Architecture' },
    title: { es: 'Gestor de Vouchers Promocionales', en: 'Promotional Voucher Manager' },
    description: {
      es: 'Aplicación web que valida códigos de voucher contra una base de datos y registra clientes para sorteos, siguiendo una arquitectura en capas con ASP.NET.',
      en: 'Web application validating promo voucher codes against a database and registering customer entries, following a layered architecture with ASP.NET.',
    },
    img: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/dot-net/dot-net-original.svg',
    imgAlt: 'ASP.NET / .NET',
    techs: ['ASP.NET', 'C#', 'Arquitectura en Capas', 'SQL Server'],
    githubUrl: 'https://github.com/federiconahuelbaiocco/tp-web-equipo-23A',
  },
  {
    id: 'survivor',
    categories: ['cpp'],
    pill: { es: 'Game Dev · C++ / SFML', en: 'Game Dev · C++ / SFML' },
    title: { es: 'Juego Survivor', en: 'Survivor Game' },
    description: {
      es: 'Videojuego colaborativo desarrollado en C++ con SFML, inspirado en el género Vampire Survivor. Controla un robot que debe sobrevivir a oleadas de alienígenas, combinando acción, estrategia y trabajo en equipo.',
      en: 'Collaborative action game developed in C++ and SFML inspired by the Vampire Survivor genre. Control a robot battling alien waves, combining fast-paced action and modular OOP.',
    },
    img: 'https://img.icons8.com/color/96/controller.png',
    imgAlt: 'Videojuego SFML',
    techs: ['C++', 'SFML', 'POO', 'Game Dev'],
    githubUrl: 'https://github.com/federiconahuelbaiocco/No-te-mueras-Survivor',
  },
  {
    id: 'sistema-gestion',
    categories: ['cpp'],
    pill: { es: 'Desktop · Algoritmos C++', en: 'Desktop · C++ Algorithms' },
    title: { es: 'Sistema de Gestión', en: 'POS & Inventory Management' },
    description: {
      es: 'Aplicación de escritorio en C++ orientada a la gestión eficiente de un kiosco, utilizando archivos binarios para el manejo de datos. Proyecto colaborativo enfocado en la organización y administración de inventario y ventas.',
      en: 'Desktop application in C++ for retail and kiosk management, utilizing binary file storage for data persistence, inventory, and sales tracking.',
    },
    img: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/cplusplus/cplusplus-original.svg',
    imgAlt: 'Sistema de Gestión',
    techs: ['C++', 'Archivos Binarios', 'Algoritmos', 'CLI / Consola'],
    githubUrl: 'https://github.com/federiconahuelbaiocco/sistemaGestion',
  },
  {
    id: 'openweather',
    categories: ['saas'],
    pill: { es: 'Integración API · Frontend', en: 'API Integration · Frontend' },
    title: { es: 'OpenWeatherMap', en: 'OpenWeatherMap' },
    description: {
      es: 'Proyecto personal realizado en JavaScript que consume la API de OpenWeatherMap para mostrar información meteorológica en tiempo real. Ideal para practicar integración de APIs y desarrollo web interactivo.',
      en: 'Personal project in vanilla JavaScript consuming the OpenWeatherMap API to display real-time weather forecasts and interactive UI updates.',
    },
    img: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg',
    imgAlt: 'JavaScript',
    techs: ['JavaScript', 'Fetch API', 'Async / Await', 'CSS3'],
    githubUrl: 'https://github.com/federiconahuelbaiocco/proyecto-OpenWeatherMap',
  },
  {
    id: 'catalogo-winforms',
    categories: ['dotnet'],
    pill: { es: 'Desktop · C# WinForms', en: 'Desktop · C# WinForms' },
    title: { es: 'Gestión de Artículos de Catálogo', en: 'Catalog Article Manager' },
    description: {
      es: 'Sistema colaborativo desarrollado en C# WinForms y .NET para la gestión integral de artículos en un comercio. Permite agregar, modificar y eliminar productos, con integración a base de datos SQL para un manejo eficiente y visual de la información.',
      en: 'Collaborative desktop application in C# WinForms and .NET for comprehensive retail inventory management, featuring full SQL Server integration.',
    },
    img: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/csharp/csharp-original.svg',
    imgAlt: 'Gestión de Artículos',
    techs: ['C#', 'WinForms', '.NET', 'SQL Server'],
    githubUrl: 'https://github.com/federiconahuelbaiocco/TPWinForm_Equipo22A',
  },
];

export const COPY = {
  es: {
    nav: {
      home: 'Presentación',
      about: 'Sobre mí',
      skills: 'Aptitudes',
      projects: 'Proyectos',
      contact: 'Contacto',
    },
    statusAvailable: 'Disponible para nuevas oportunidades',
    welcome: '¡Bienvenido a mi portafolio!',
    heroRole: 'Full Stack Developer Jr. | Product Builder',
    heroSpec: 'Soluciones SaaS, UX de Campo y Lógica de Negocio',
    viewProjects: 'Ver Proyectos',
    downloadCv: 'Descargar CV',
    aboutTitle: 'Sobre mí',
    aboutLeadPrefix: 'Hola, soy ',
    aboutLeadSuffix: '. Construyo software donde las operaciones reales demandan máxima robustez.',
    aboutBody:
      'Como Full Stack Developer Jr. & Product Builder, me especializo en la traducción de problemas complejos de industrias tradicionales a reglas de software claras, confiables y automatizadas. Conozco de cerca la brecha que suele existir entre el trabajo en el terreno y los sistemas corporativos; por eso diseño soluciones mobile-first con UX de campo, pensadas para entornos de alta fricción (como obras, plantas industriales o servicios de salud) donde los usuarios operan en movimiento, bajo presión y con tolerancia cero al error. Mi enfoque prioriza la prevención estricta de errores y la cobertura exhaustiva de edge cases, blindando cada flujo para que la lógica de negocio se cumpla con total consistencia y la información crítica nunca se degrade. Asimismo, acelero los ciclos de diseño y entrega de 0 a 1 mediante ingeniería asistida por IA y flujos agénticos, manteniendo un riguroso estándar de calidad de código y control técnico.',
    pillarsTitle: 'Pilares de enfoque',
    pillars: [
      {
        title: 'De la Operación a Reglas de Software',
        desc: 'Decodificación de flujos analógicos y problemáticas de industrias tradicionales para transformarlos en modelos de dominio limpios y arquitecturas SaaS escalables.',
      },
      {
        title: 'Prevención Estricta de Errores & Edge Cases',
        desc: 'Diseño defensivo de software, validaciones atómicas y contemplación sistemática de casos límite para garantizar consistencia transaccional y cero fallos operativos.',
      },
      {
        title: 'UX de Campo & Mobile-First',
        desc: 'Interfaces optimizadas para entornos de alta fricción (como obras, logística o guardias). Carga cognitiva mínima, botones amplios y máxima velocidad de captura.',
      },
      {
        title: 'Lógica de Negocio & Desarrollo Full Stack',
        desc: 'Desarrollo robusto con Next.js, TypeScript y PostgreSQL, además de C#, ASP.NET y SQL Server, asegurando transacciones atómicas y escalabilidad de producto.',
      },
    ],
    techTitle: 'Tecnologías Principales',
    eduTitle: 'Formación Académica',
    edu: [
      {
        deg: 'Tecnicatura Universitaria en Programación',
        inst: 'Universidad Tecnológica Nacional (UTN)',
        date: '(2024 - presente)',
      },
      {
        deg: 'Bachiller en Economía y Administración',
        inst: "Escuela de Educación Media N° 13 'Libertadores de América'",
        date: '(Egreso 2012)',
      },
    ],
    objTitle: 'Objetivo',
    objDesc:
      'Diseñar y construir productos SaaS operacionales que eliminen cuellos de botella en industrias tradicionales. Mi objetivo es aportar visión de producto, desarrollo Full Stack sólido y experiencia de usuario a prueba de fricción en cada solución.',
    skillsTitle: 'Aptitudes',
    skillsSubtitle: 'Estas son algunas de las tecnologías que manejo:',
    viewMarquee: 'Marquee',
    viewGrid: 'Grilla 5×3',
    projectsTitle: 'Proyectos',
    filters: {
      all: 'Todos',
      dotnet: '.NET / C#',
      cpp: 'C++',
      saas: 'SaaS & Web',
    },
    privateRepo: 'Repo privado',
    viewGithub: 'Ver en GitHub',
    featuredLabel: 'Destacados',
    moreLabel: 'Más proyectos y repositorios',
    contactTitle: 'Contacto',
    contactLead1: '¿Tienes una idea en mente o buscas potenciar tu equipo?',
    contactLead2: '¡Hablemos!',
    contactLead3: 'Estoy disponible para nuevas oportunidades y desafíos.',
    copy: 'Copiar',
    copied: '¡Copiado!',
    toastCv: '¡CV descargado correctamente! 📄',
    statsHeader: 'Estadísticas',
    statsVisits: 'Visitas',
    statsDownloads: 'Descargas CV',
    statsHint: 'Atajo: Ctrl+Shift+L o agrega #stats',
  },
  en: {
    nav: {
      home: 'Home',
      about: 'About Me',
      skills: 'Skills',
      projects: 'Projects',
      contact: 'Contact',
    },
    statusAvailable: 'Open to new opportunities',
    welcome: 'Welcome to my portfolio!',
    heroRole: 'Full Stack Developer Jr. | Product Builder',
    heroSpec: 'SaaS Solutions, Field UX & Business Logic',
    viewProjects: 'View Projects',
    downloadCv: 'Download CV',
    aboutTitle: 'About Me',
    aboutLeadPrefix: "Hi, I'm ",
    aboutLeadSuffix: '. I build software where real-world operations demand maximum robustness.',
    aboutBody:
      "As a Full Stack Developer Jr. & Product Builder, I specialize in translating complex traditional industry problems into clear, reliable, and automated software rules. I understand firsthand the friction between messy field operations and corporate systems; that's why I design mobile-first solutions with dedicated field UX, built for high-demand environments (such as construction sites, industrial plants, or healthcare facilities) where users operate on the move, under pressure, and with zero tolerance for errors. My approach prioritizes strict error prevention and exhaustive edge-case coverage, safeguarding every workflow so business logic executes with absolute consistency and critical operational data is never compromised. Additionally, I accelerate 0-to-1 design and delivery cycles through AI-augmented engineering and agentic workflows, maintaining rigorous coding standards and technical quality.",
    pillarsTitle: 'Core Pillars',
    pillars: [
      {
        title: 'From Operations to Software Rules',
        desc: 'Decoding analog workflows and traditional industry bottlenecks into clean domain models and scalable SaaS architectures.',
      },
      {
        title: 'Strict Error Prevention & Edge Cases',
        desc: 'Defensive software engineering, atomic validations, and systematic edge-case coverage to guarantee transactional consistency and zero operational downtime.',
      },
      {
        title: 'Field UX & Mobile-First Design',
        desc: 'Interfaces engineered for high-friction environments (construction, logistics, emergency shifts). Minimal cognitive load, generous tap targets, and rapid data capture.',
      },
      {
        title: 'Business Logic & Full Stack Development',
        desc: 'Robust development with Next.js, TypeScript, and PostgreSQL alongside C#, ASP.NET, and SQL Server, ensuring atomic transactions and product scalability.',
      },
    ],
    techTitle: 'Core Technologies',
    eduTitle: 'Education',
    edu: [
      {
        deg: 'University Technical Degree in Programming',
        inst: 'National Technological University (UTN)',
        date: '(2024 - present)',
      },
      {
        deg: 'High School Diploma in Economics & Administration',
        inst: "Secondary School N° 13 'Libertadores de América'",
        date: '(Graduated 2012)',
      },
    ],
    objTitle: 'Objective',
    objDesc:
      'Design and build operational SaaS products that eliminate bottlenecks in traditional industries. My goal is to deliver product vision, solid Full Stack engineering, and frictionless user experience across every digital solution.',
    skillsTitle: 'Skills',
    skillsSubtitle: 'These are some of the technologies I work with:',
    viewMarquee: 'Marquee',
    viewGrid: '5×3 Grid',
    projectsTitle: 'Projects',
    filters: {
      all: 'All',
      dotnet: '.NET / C#',
      cpp: 'C++',
      saas: 'SaaS & Web',
    },
    privateRepo: 'Private repo',
    viewGithub: 'View on GitHub',
    featuredLabel: 'Featured',
    moreLabel: 'More projects & repositories',
    contactTitle: 'Contact',
    contactLead1: 'Have an idea in mind or looking to strengthen your team?',
    contactLead2: "Let's talk!",
    contactLead3: 'Available for new opportunities and high-impact projects.',
    copy: 'Copy',
    copied: 'Copied!',
    toastCv: 'CV downloaded successfully! 📄',
    statsHeader: 'Statistics',
    statsVisits: 'Visits',
    statsDownloads: 'CV Downloads',
    statsHint: 'Shortcut: Ctrl+Shift+L or add #stats',
  },
} as const;
