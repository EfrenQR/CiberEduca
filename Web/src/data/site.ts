export interface NavItem {
  label: string;
  href: string;
}

export interface ModuleSummary {
  number: number;
  slug: string;
  title: string;
  category: string;
  topics: string[];
  icon: 'shield' | 'key-round' | 'fish' | 'lock' | 'bot' | 'monitor-check';
  status: 'pendiente' | 'disponible';
}

export const SITE_INFO = {
  name: 'CiberEduca',
  slogan: 'Aprende, previene y protege.',
  description:
    'Recurso Educativo Abierto (REA) multiformato sobre ciberseguridad para docentes y estudiantes de educación superior.',
  authors: [
    'Efrén Antonio Quijano Rodríguez',
    'Sandy Corely Quijano Rodríguez',
  ],
  institution: 'Universidad James Gosling',
  program: 'Maestría en Inteligencia Artificial y Educación Digital',
  subject: 'Derechos Digitales y Ética en la Educación',
  targetAudience: 'Docentes y estudiantes de educación superior',
  level: 'Introductorio e intermedio',
  language: 'es',
  version: '1.0',
  creationYear: 2026,
  projectUrl: 'https://efrenqr.github.io/CiberEduca/',
  license: {
    name: 'CC BY-SA 4.0',
    fullName: 'Creative Commons Atribución-CompartirIgual 4.0 Internacional',
    url: 'https://creativecommons.org/licenses/by-sa/4.0/',
    scope:
      'Aportaciones originales licenciables; se excluyen referencias, materiales de terceros, signos distintivos de CiberEduca, software, tipografías y trabajos estudiantiles.',
  },
} as const;

export const MAIN_NAV: NavItem[] = [
  { label: 'Inicio', href: '/' },
  { label: 'Módulos', href: '/modulos' },
  { label: 'Recursos', href: '/recursos' },
  { label: 'Evaluaciones', href: '/evaluaciones' },
  { label: 'Acerca de', href: '/acerca' },
];

export const FOOTER_NAV: NavItem[] = [
  { label: 'Política de uso, autoría y protección de datos', href: '/politica-gobernanza' },
  { label: 'Licenciamiento y atribución', href: '/licenciamiento' },
  { label: 'Ficha de metadatos', href: '/metadatos' },
  { label: 'Referencias', href: '/referencias' },
];

export const MODULES_CATALOG: ModuleSummary[] = [
  {
    number: 1,
    slug: 'fundamentos-ciberseguridad',
    title: 'Fundamentos de ciberseguridad',
    category: 'Fundamentos',
    topics: [
      'Conceptos básicos',
      'Confidencialidad, integridad y disponibilidad',
      'Amenazas, vulnerabilidades y riesgos',
      'Ciberseguridad en la educación',
    ],
    icon: 'shield',
    status: 'disponible',
  },
  {
    number: 2,
    slug: 'contrasenas-autenticacion',
    title: 'Contraseñas y autenticación',
    category: 'Control de acceso',
    topics: [
      'Gestión segura de contraseñas',
      'Frases de contraseña',
      'Gestores de contraseñas',
      'Autenticación multifactor',
      'Protección de cuentas educativas',
    ],
    icon: 'key-round',
    status: 'disponible',
  },
  {
    number: 3,
    slug: 'phishing-ingenieria-social',
    title: 'Phishing e ingeniería social',
    category: 'Prevención de fraudes',
    topics: [
      'Identificación de mensajes fraudulentos',
      'Suplantación de identidad',
      'Manipulación psicológica',
      'Correo electrónico y mensajería',
      'Prevención y respuesta ante fraudes',
    ],
    icon: 'fish',
    status: 'disponible',
  },
  {
    number: 4,
    slug: 'privacidad-proteccion-datos',
    title: 'Privacidad y protección de datos',
    category: 'Derechos digitales',
    topics: [
      'Datos personales y sensibles',
      'Huella digital',
      'Consentimiento informado',
      'Privacidad en plataformas educativas',
      'Tratamiento responsable de información',
    ],
    icon: 'lock',
    status: 'disponible',
  },
  {
    number: 5,
    slug: 'ia-ciberseguridad',
    title: 'Inteligencia artificial y ciberseguridad',
    category: 'IA responsable',
    topics: [
      'Uso responsable de herramientas de IA',
      'Protección de información en modelos generativos',
      'Contenidos fraudulentos generados con IA',
      'Riesgos de suplantación y desinformación',
      'Buenas prácticas educativas',
    ],
    icon: 'bot',
    status: 'disponible',
  },
  {
    number: 6,
    slug: 'seguridad-aula-virtual',
    title: 'Seguridad en el aula virtual',
    category: 'Entornos educativos',
    topics: [
      'Configuración segura de plataformas',
      'Protección de documentos compartidos',
      'Videoconferencias seguras',
      'Gestión de permisos',
      'Protección de información docente y estudiantil',
    ],
    icon: 'monitor-check',
    status: 'disponible',
  },
];
