// =============================================================================
// Diccionario y Manejador de Idiomas (ES / EN)
// =============================================================================
const TRANSLATIONS = {
    es: {
        page_title: "Federico Baiocco | Full Stack Developer Jr. | Product Builder",
        nav_home: "Presentación",
        nav_about: "Sobre mí",
        nav_skills: "Aptitudes",
        nav_projects: "Proyectos",
        nav_contact: "Contacto",
        status_available: "Disponible para nuevas oportunidades",
        welcome_text: "¡Bienvenido a mi portafolio!",
        hero_subtitle: "Full Stack Developer Jr. | Product Builder | Soluciones SaaS, UX de Campo y Lógica de Negocio",
        btn_view_projects: "Ver Proyectos",
        btn_download_cv: "Descargar CV",
        about_title: "Sobre mí",
        about_lead: "Hola, soy <strong>Federico Baiocco</strong>. Construyo software donde las operaciones reales demandan máxima robustez.",
        about_p1: "Como <strong>Full Stack Developer Jr. &amp; Product Builder</strong>, me especializo en la <strong>traducción de problemas complejos de industrias tradicionales a reglas de software claras, confiables y automatizadas</strong>. Conozco de cerca la brecha que suele existir entre el trabajo en el terreno y los sistemas corporativos; por eso diseño soluciones <strong>mobile-first con UX de campo</strong>, pensadas para entornos de alta fricción (como obras, plantas industriales o servicios de salud) donde los usuarios operan en movimiento, bajo presión y con tolerancia cero al error. Mi enfoque prioriza la <strong>prevención estricta de errores y la cobertura exhaustiva de edge cases</strong>, blindando cada flujo para que la lógica de negocio se cumpla con total consistencia y la información crítica nunca se degrade. Asimismo, acelero los ciclos de diseño y entrega de 0 a 1 mediante <strong>ingeniería asistida por IA y flujos agénticos</strong>, manteniendo un riguroso estándar de calidad de código y control técnico.",
        pillars_title: "Pilares de enfoque:",
        pillar1_title: "De la Operación a Reglas de Software",
        pillar1_desc: "Decodificación de flujos analógicos y problemáticas de industrias tradicionales para transformarlos en modelos de dominio limpios y arquitecturas SaaS escalables.",
        pillar2_title: "Prevención Estricta de Errores & Edge Cases",
        pillar2_desc: "Diseño defensivo de software, validaciones atómicas y contemplación sistemática de casos límite para garantizar consistencia transaccional y cero fallos operativos.",
        pillar3_title: "UX de Campo & Mobile-First",
        pillar3_desc: "Interfaces optimizadas para entornos de alta fricción (como obras, logística o guardias). Carga cognitiva mínima, botones amplios y máxima velocidad de captura.",
        pillar4_title: "Lógica de Negocio & Desarrollo Full Stack",
        pillar4_desc: "Desarrollo robusto con Next.js, TypeScript y PostgreSQL, además de C#, ASP.NET y SQL Server, asegurando transacciones atómicas y escalabilidad de producto.",
        tech_title: "Tecnologías Principales",
        edu_title: "Formación Académica",
        edu_deg1: "Tecnicatura Universitaria en Programación",
        edu_inst1: "Universidad Tecnológica Nacional (UTN)",
        edu_date1: "(2024 - presente)",
        edu_deg2: "Bachiller en Economía y Administración",
        edu_inst2: "Escuela de Educación Media N° 13 'Libertadores de América'",
        edu_date2: "(Egreso 2012)",
        obj_title: "Objetivo",
        obj_desc: "Diseñar y construir productos SaaS operacionales que eliminen cuellos de botella en industrias tradicionales. Mi objetivo es aportar visión de producto, desarrollo Full Stack sólido y experiencia de usuario a prueba de fricción en cada solución.",
        skills_title: "Aptitudes",
        skills_subtitle: "Estas son algunas de las tecnologías que manejo:",
        projects_title: "Proyectos",
        filter_all: "Todos",
        filter_saas: "SaaS & Web",
        filter_dotnet: ".NET / C#",
        filter_cpp: "C++",
        // Proyectos
        p1_pill: "B2B SaaS · Plataforma de Obras",
        p1_title: "Logistra BuildTech — Gestión Integral de Obras & Presupuestos",
        p1_desc: "Plataforma SaaS B2B multi-tenant desarrollada para constructoras, contratistas y gremios. Traduce la informalidad y los desfasajes del terreno a reglas de negocio de software: confección de presupuestos con IA multimodal (audios de WhatsApp), control de avance físico vs cobranzas (balance $0 estricto y prevención de edge cases), modo sol de alto contraste para obra y arquitectura PWA offline-first.",
        p1_btn: "Ir a la plataforma oficial",
        repo_private: "Repo privado",
        view_github: "Ver en GitHub",
        p2_pill: "PWA Hospitalaria · UX de Campo",
        p2_title: "Control de Asistencia Enfermería (SADOFE)",
        p2_desc: "PWA hospitalaria mobile-first diseñada para la supervisión de enfermería del Hospital Bonorino Udaondo. Gestiona dotación diaria, pase de asistencia de guardia, censo de camas, infectología, documentación institucional cifrada en Cloudflare R2 y emisión oficial de reportes A4 en PDF con firma y sello digital, blindada con validaciones atómicas y seguridad JWT.",
        p2_btn: "Ir al sitio web",
        p3_pill: "Plataforma Clínica · Full Stack",
        p3_title: "MediFlow - Gestión Clínica",
        p3_desc: "Plataforma de gestión adaptable para profesionales de la salud, centrada en la administración de turnos, pacientes y su historial clínico.",
        p4_pill: "Backend · RESTful API",
        p4_title: "API para Gestión de Productos",
        p4_desc: "API REST para la gestión de un catálogo de productos. Implementa endpoints para ABM, listado y búsqueda con validaciones y manejo de errores.",
        p5_pill: "Web App · Arquitectura en Capas",
        p5_title: "Gestor de Vouchers Promocionales",
        p5_desc: "Aplicación web que valida códigos de voucher contra una base de datos y registra clientes para sorteos, siguiendo una arquitectura en capas con ASP.NET.",
        p6_pill: "Game Dev · C++ / SFML",
        p6_title: "Juego Survivor",
        p6_desc: "Videojuego colaborativo desarrollado en C++ con SFML, inspirado en el género Vampire Survivor. Controla un robot que debe sobrevivir a oleadas de alienígenas, combinando acción, estrategia y trabajo en equipo.",
        p7_pill: "Desktop · Algoritmos C++",
        p7_title: "Sistema de Gestión",
        p7_desc: "Aplicación de escritorio en C++ orientada a la gestión eficiente de un kiosco, utilizando archivos binarios para el manejo de datos. Proyecto colaborativo enfocado en la organización y administración de inventario y ventas.",
        p8_pill: "Integración API · Frontend",
        p8_title: "OpenWeatherMap",
        p8_desc: "Proyecto personal realizado en JavaScript que consume la API de OpenWeatherMap para mostrar información meteorológica en tiempo real. Ideal para practicar integración de APIs y desarrollo web interactivo.",
        p9_pill: "Desktop · C# WinForms",
        p9_title: "Gestión de Artículos de Catálogo",
        p9_desc: "Sistema colaborativo desarrollado en C# WinForms y .NET para la gestión integral de artículos en un comercio. Permite agregar, modificar y eliminar productos, con integración a base de datos SQL para un manejo eficiente y visual de la información.",
        contact_title: "Contacto",
        contact_lead: "¿Tienes una idea en mente o buscas potenciar tu equipo? <br><strong>¡Hablemos!</strong> Estoy disponible para nuevas oportunidades y desafíos.",
        btn_copy: "Copiar",
        btn_copied: "¡Copiado!",
        toast_cv: "¡CV descargado correctamente! 📄",
        stats_header: "Estadísticas",
        stats_visits: "Visitas",
        stats_downloads: "Descargas CV",
        stats_hint: "Atajo: Ctrl+Shift+L o agrega #stats"
    },
    en: {
        page_title: "Federico Baiocco | Full Stack Developer Jr. | Product Builder",
        nav_home: "Home",
        nav_about: "About Me",
        nav_skills: "Skills",
        nav_projects: "Projects",
        nav_contact: "Contact",
        status_available: "Open to new opportunities",
        welcome_text: "Welcome to my portfolio!",
        hero_subtitle: "Full Stack Developer Jr. | Product Builder | SaaS Solutions, Field UX & Business Logic",
        btn_view_projects: "View Projects",
        btn_download_cv: "Download CV",
        about_title: "About Me",
        about_lead: "Hi, I'm <strong>Federico Baiocco</strong>. I build software where real-world operations demand maximum robustness.",
        about_p1: "As a <strong>Full Stack Developer Jr. &amp; Product Builder</strong>, I specialize in <strong>translating complex traditional industry problems into clear, reliable, and automated software rules</strong>. I understand firsthand the friction between messy field operations and corporate systems; that's why I design <strong>mobile-first solutions with dedicated field UX</strong>, built for high-demand environments (such as construction sites, industrial plants, or healthcare facilities) where users operate on the move, under pressure, and with zero tolerance for errors. My approach prioritizes <strong>strict error prevention and exhaustive edge-case coverage</strong>, safeguarding every workflow so business logic executes with absolute consistency and critical operational data is never compromised. Additionally, I accelerate 0-to-1 design and delivery cycles through <strong>AI-augmented engineering and agentic workflows</strong>, maintaining rigorous coding standards and technical quality.",
        pillars_title: "Core Pillars:",
        pillar1_title: "From Operations to Software Rules",
        pillar1_desc: "Decoding analog workflows and traditional industry bottlenecks into clean domain models and scalable SaaS architectures.",
        pillar2_title: "Strict Error Prevention & Edge Cases",
        pillar2_desc: "Defensive software engineering, atomic validations, and systematic edge-case coverage to guarantee transactional consistency and zero operational downtime.",
        pillar3_title: "Field UX & Mobile-First Design",
        pillar3_desc: "Interfaces engineered for high-friction environments (construction, logistics, emergency shifts). Minimal cognitive load, generous tap targets, and rapid data capture.",
        pillar4_title: "Business Logic & Full Stack Development",
        pillar4_desc: "Robust development with Next.js, TypeScript, and PostgreSQL alongside C#, ASP.NET, and SQL Server, ensuring atomic transactions and product scalability.",
        tech_title: "Core Technologies",
        edu_title: "Education",
        edu_deg1: "University Technical Degree in Programming",
        edu_inst1: "National Technological University (UTN)",
        edu_date1: "(2024 - present)",
        edu_deg2: "High School Diploma in Economics & Administration",
        edu_inst2: "Secondary School N° 13 'Libertadores de América'",
        edu_date2: "(Graduated 2012)",
        obj_title: "Objective",
        obj_desc: "Design and build operational SaaS products that eliminate bottlenecks in traditional industries. My goal is to deliver product vision, solid Full Stack engineering, and frictionless user experience across every digital solution.",
        skills_title: "Skills",
        skills_subtitle: "These are some of the technologies I work with:",
        projects_title: "Projects",
        filter_all: "All",
        filter_saas: "SaaS & Web",
        filter_dotnet: ".NET / C#",
        filter_cpp: "C++",
        // Proyectos
        p1_pill: "B2B SaaS · Construction Platform",
        p1_title: "Logistra BuildTech — Construction Management & Budget SaaS",
        p1_desc: "Comprehensive multi-tenant B2B SaaS developed for construction firms, general contractors, and trade specialists. Translates field informality and operational friction into software business rules: multimodal AI budgeting (from WhatsApp voice notes), physical vs financial progress tracking (strict $0 balance & edge-case prevention), high-contrast Sunlight Mode for job sites, and offline-first PWA architecture.",
        p1_btn: "Visit Official Platform",
        repo_private: "Private repo",
        view_github: "View on GitHub",
        p2_pill: "Hospital PWA · Field UX",
        p2_title: "Nursing Attendance Control (SADOFE)",
        p2_desc: "Mobile-first hospital PWA engineered for nursing supervision at Hospital Bonorino Udaondo. Manages daily staffing, shift attendance, bed census, infectology tracking, encrypted institutional documentation on Cloudflare R2, and official A4 PDF supervision reports with digital signature & stamp, backed by atomic validations and JWT security.",
        p2_btn: "Visit Website",
        p3_pill: "Clinical Platform · Full Stack",
        p3_title: "MediFlow - Clinical Management",
        p3_desc: "Adaptable healthcare management platform focusing on appointment scheduling, patient records, and medical histories.",
        p4_pill: "Backend · RESTful API",
        p4_title: "Product Catalog Management API",
        p4_desc: "RESTful API for product catalog management. Features CRUD endpoints, listing, and search with strict validation and error handling.",
        p5_pill: "Web App · N-Tier Architecture",
        p5_title: "Promotional Voucher Manager",
        p5_desc: "Web application validating promo voucher codes against a database and registering customer entries, following a layered architecture with ASP.NET.",
        p6_pill: "Game Dev · C++ / SFML",
        p6_title: "Survivor Game",
        p6_desc: "Collaborative action game developed in C++ and SFML inspired by the Vampire Survivor genre. Control a robot battling alien waves, combining fast-paced action and modular OOP.",
        p7_pill: "Desktop · C++ Algorithms",
        p7_title: "POS & Inventory Management",
        p7_desc: "Desktop application in C++ for retail and kiosk management, utilizing binary file storage for data persistence, inventory, and sales tracking.",
        p8_pill: "API Integration · Frontend",
        p8_title: "OpenWeatherMap",
        p8_desc: "Personal project in vanilla JavaScript consuming the OpenWeatherMap API to display real-time weather forecasts and interactive UI updates.",
        p9_pill: "Desktop · C# WinForms",
        p9_title: "Catalog Article Manager",
        p9_desc: "Collaborative desktop application in C# WinForms and .NET for comprehensive retail inventory management, featuring full SQL Server integration.",
        contact_title: "Contact",
        contact_lead: "Have an idea in mind or looking to strengthen your team? <br><strong>Let's talk!</strong> Available for new opportunities and high-impact projects.",
        btn_copy: "Copy",
        btn_copied: "Copied!",
        toast_cv: "CV downloaded successfully! 📄",
        stats_header: "Statistics",
        stats_visits: "Visits",
        stats_downloads: "CV Downloads",
        stats_hint: "Shortcut: Ctrl+Shift+L or add #stats"
    }
};

const LANG_STORAGE_KEY = 'portfolio_lang_v1';

function getPreferredLanguage() {
    const saved = localStorage.getItem(LANG_STORAGE_KEY);
    if (saved === 'en' || saved === 'es') return saved;
    return 'en';
}

function setLanguage(lang) {
    if (!TRANSLATIONS[lang]) lang = 'es';
    localStorage.setItem(LANG_STORAGE_KEY, lang);
    document.documentElement.lang = lang;

    const t = TRANSLATIONS[lang];

    // Page title
    if (t.page_title) document.title = t.page_title;

    // Translate text nodes with data-i18n
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (t[key]) {
            el.textContent = t[key];
        }
    });

    // Translate HTML nodes with data-i18n-html
    document.querySelectorAll('[data-i18n-html]').forEach(el => {
        const key = el.getAttribute('data-i18n-html');
        if (t[key]) {
            el.innerHTML = t[key];
        }
    });

    // Update CV download link based on active language
    const cvBtn = document.getElementById('btn-download-cv');
    if (cvBtn) {
        const cvFile = lang === 'en' ? 'CV_Federico_Baiocco_EN.pdf' : 'CV_Federico_Baiocco_ES.pdf';
        cvBtn.setAttribute('href', `cv/${cvFile}`);
        cvBtn.setAttribute('download', cvFile);
    }

    // Update Language toggle button indicator
    const indicator = document.getElementById('lang-indicator');
    if (indicator) {
        // Show the target language that clicking will switch to
        indicator.textContent = lang === 'es' ? 'EN' : 'ES';
    }

    // Trigger typing text update if available
    if (window.typewriterUpdate) {
        window.typewriterUpdate(t.welcome_text);
    }
}

document.addEventListener('DOMContentLoaded', function () {
    const toggleBtn = document.getElementById('toggle-lang');
    let currentLang = getPreferredLanguage();

    setLanguage(currentLang);

    if (toggleBtn) {
        toggleBtn.addEventListener('click', function () {
            currentLang = currentLang === 'es' ? 'en' : 'es';
            setLanguage(currentLang);
        });
    }
});
