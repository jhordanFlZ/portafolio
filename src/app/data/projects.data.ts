export type ProjectCategory =
  | 'Todos'
  | 'Automatización & IA'
  | 'Desarrollo Web'
  | 'Datos & SQL';

export interface Project {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  category: Exclude<ProjectCategory, 'Todos'>;
  year: string;
  client: string;
  role: string;
  image: string;
  summary: string;
  challenge: string;
  solution: string;
  impact: string[];
  stack: string[];
  featured: boolean;
  repoUrl?: string;
  liveUrl?: string;
}

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  'Todos',
  'Automatización & IA',
  'Desarrollo Web',
  'Datos & SQL',
];

export const PROJECTS: Project[] = [
  {
    id: 'noyecode-ai-workflows',
    number: '01',
    title: 'Flujos Inteligentes & Agentes de IA',
    subtitle: 'Orquestación n8n, Telegram y soporte automatizado',
    category: 'Automatización & IA',
    year: '2026',
    client: 'Noyecode',
    role: 'Especialista en Automatización & IA',
    image: 'images/project-automation.jpg',
    summary:
      'Arquitectura de flujos automatizados en n8n integrados con bots de Telegram y agentes de IA para atención de soporte y generación de contenido.',
    challenge:
      'Los procesos de respuesta a solicitudes internas y publicación de contenido requerían intervención manual constante, generando cuellos de botella y demoras en notificaciones.',
    solution:
      'Se diseñaron pipelines modulares en n8n conectados a webhooks, modelos de lenguaje y canales de Telegram con enrutamiento inteligente de alertas y trazabilidad de ejecuciones.',
    impact: [
      'Notificaciones en tiempo real vía Telegram para eventos críticos de soporte',
      'Reducción significativa de tareas operativas repetitivas en generación de contenido',
      'Flujos desacoplados y fáciles de escalar ante nuevos canales o prompts',
    ],
    stack: ['n8n', 'Agentes de IA', 'Telegram Bot API', 'Webhooks', 'JSON'],
    featured: true,
  },
  {
    id: 'sst-management-platform',
    number: '02',
    title: 'Plataforma de Gestión SST',
    subtitle: 'Aplicación web modular para Seguridad y Salud en el Trabajo',
    category: 'Desarrollo Web',
    year: '2025',
    client: 'Proyecto Técnico / Open Source',
    role: 'Desarrollador Frontend & UI',
    image: 'images/project-web.jpg',
    summary:
      'Interfaz web reactiva construida con Vue y TypeScript para el seguimiento, registro y control de indicadores de Seguridad y Salud en el Trabajo.',
    challenge:
      'Centralizar formularios de inspección, reportes y estado de cumplimiento normativo en una experiencia clara, rápida y sin fricción para usuarios operativos.',
    solution:
      'Se estructuró una aplicación basada en componentes reutilizables, tipado estricto con TypeScript, validaciones en tiempo real y vistas adaptables a escritorio y móvil.',
    impact: [
      'Flujo ágil de registro y consulta de novedades SST',
      'Arquitectura limpia con separación de estado, vistas y reglas de validación',
      'Código abierto disponible para inspección y evolución continua',
    ],
    stack: ['Vue.js', 'TypeScript', 'CSS3', 'Componentes UI', 'REST API'],
    featured: true,
    repoUrl: 'https://github.com/jhordanFlZ/prueba-tecnica-sst',
  },
  {
    id: 'keralty-data-quality',
    number: '03',
    title: 'Motor de Calidad de Datos & T-SQL',
    subtitle: 'Auditoría, depuración y reportería en sector salud',
    category: 'Datos & SQL',
    year: '2023',
    client: 'Keralty',
    role: 'Analista de Datos',
    image: 'images/project-data.jpg',
    summary:
      'Sistema de consultas T-SQL, reglas de validación y generación de informes para detectar y corregir inconsistencias en bases de datos clínicas y administrativas.',
    challenge:
      'Múltiples fuentes de datos presentaban registros duplicados, formatos heterogéneos y vacíos de integridad que afectaban la confiabilidad de los reportes gerenciales.',
    solution:
      'Se implementaron scripts de auditoría en T-SQL, procedimientos almacenados de limpieza controlada e índices orientados a acelerar consultas analíticas.',
    impact: [
      'Detección temprana de inconsistencias en registros críticos de salud',
      'Optimización de tiempos de respuesta en consultas e informes periódicos',
      'Estandarización de criterios de calidad compartidos entre áreas',
    ],
    stack: ['SQL Server', 'T-SQL', 'Calidad de Datos', 'Stored Procedures', 'Reporting'],
    featured: true,
  },
  {
    id: 'health-life-backend',
    number: '04',
    title: 'Backend Clínico & Gestión de Clientes',
    subtitle: 'Servicios de negocio, pruebas y persistencia en SQL Server',
    category: 'Desarrollo Web',
    year: '2024',
    client: 'Health & Life',
    role: 'Desarrollador de Software',
    image: 'images/project-web.jpg',
    summary:
      'Desarrollo de nuevas funcionalidades backend, mantenimiento evolutivo, pruebas funcionales y actualización segura de información de clientes.',
    challenge:
      'Garantizar la estabilidad de operaciones en producción mientras se incorporaban nuevos requerimientos funcionales y actualizaciones masivas de datos.',
    solution:
      'Implementación incremental de endpoints y lógica de negocio acompañada de pruebas de regresión, triggers de auditoría y scripts transaccionales en SQL Server.',
    impact: [
      'Entregas estables con validación funcional previa a despliegue',
      'Integridad garantizada en actualizaciones de bases de datos de clientes',
      'Menor deuda técnica mediante refactorización de módulos heredados',
    ],
    stack: ['Backend', 'SQL Server', 'Triggers', 'Pruebas Funcionales', 'APIs'],
    featured: true,
  },
  {
    id: 'publicidad-bot-python',
    number: '05',
    title: 'Bot de Automatización & Debugging',
    subtitle: 'Script en Python para automatización y diagnóstico inicial',
    category: 'Automatización & IA',
    year: '2024',
    client: 'Proyecto Personal / Open Source',
    role: 'Desarrollador Python',
    image: 'images/project-automation.jpg',
    summary:
      'Bot desarrollado en Python orientado a automatizar flujos operativos y facilitar el debugging temprano mediante registros estructurados de ejecución.',
    challenge:
      'Identificar fallos silenciosos durante ejecuciones automatizadas y agilizar la depuración sin depender de revisiones manuales extensas.',
    solution:
      'Diseño de un bot modular en Python con manejo explícito de excepciones, logs claros por etapa y estructura preparada para iteración rápida.',
    impact: [
      'Trazabilidad inmediata de errores durante el ciclo de ejecución',
      'Base extensible para nuevas reglas de automatización',
    ],
    stack: ['Python', 'Automatización', 'Logging', 'Debugging', 'Git'],
    featured: false,
    repoUrl: 'https://github.com/jhordanFlZ/publicidad',
  },
  {
    id: 'universitaria-academic-apis',
    number: '06',
    title: 'Integraciones Académicas & SQL',
    subtitle: 'Servicios web institucionales y optimización de consultas',
    category: 'Datos & SQL',
    year: '2023',
    client: 'Universitaria de Colombia',
    role: 'Desarrollador',
    image: 'images/project-data.jpg',
    summary:
      'Desarrollo e integración de aplicaciones y servicios institucionales para procesos académicos, respaldado por optimización de índices y consultas.',
    challenge:
      'Conectar procesos académicos aislados y mejorar el rendimiento de consultas frecuentes sobre tablas con alto volumen histórico.',
    solution:
      'Creación de integraciones vía API y ajuste de planes de ejecución mediante índices y procedimientos almacenados en SQL Server.',
    impact: [
      'Mayor fluidez en procesos académicos conectados entre módulos',
      'Consultas críticas optimizadas para reducir latencia en picos de uso',
    ],
    stack: ['APIs', 'SQL Server', 'Índices', 'Desarrollo Web', 'Integraciones'],
    featured: false,
  },
  {
    id: 'portfolio-3d-angular',
    number: '07',
    title: 'Portafolio Interactivo 3D',
    subtitle: 'Angular 19, Three.js, SSR y diseño editorial',
    category: 'Desarrollo Web',
    year: '2026',
    client: 'Jhordan Flórez',
    role: 'Diseño & Desarrollo Full Stack',
    image: 'images/project-web.jpg',
    summary:
      'Portafolio profesional construido con Angular 19, renderizado híbrido SSR, escena 3D interactiva en Three.js, sistema de temas y catálogo filtrable.',
    challenge:
      'Presentar trayectoria, habilidades y proyectos reales en una interfaz rápida, accesible, con personalidad visual propia y sin plantillas genéricas.',
    solution:
      'Arquitectura standalone en Angular con Three.js reactivo al cursor, modo claro/oscuro persistente, galería con filtros en vivo y modal de casos de estudio.',
    impact: [
      'Despliegue continuo automatizado en GitHub Pages',
      'Experiencia fluida en escritorio y móvil con soporte de accesibilidad',
    ],
    stack: ['Angular 19', 'TypeScript', 'Three.js', 'SSR', 'CSS3'],
    featured: false,
    repoUrl: 'https://github.com/jhordanFlZ/portafolio',
  },
];
