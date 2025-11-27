import { Project, ServiceItem, Testimonial, AboutData } from './types';

export const aboutData: AboutData = {
  bio: [
    "Soy Fanny, especialista en automatización e IA aplicada. Diseño flujos low-code que conectan herramientas, reducen tareas manuales y mejoran la experiencia del cliente.",
    "Más que conectar aplicaciones, diseño ecosistemas digitales que trabajan solos."
  ],
  projectTypes: [
    "Captación y clasificación de leads",
    "Automatizaciones operativas y de soporte",
    "Dashboards automatizados en Power BI",
    "Bots internos conectados a Google Calendar"
  ],
  skills: [
    { category: "Automatización", items: "n8n, Make, Airtable Automations", iconKey: "workflow" },
    { category: "Integraciones", items: "APIs REST, Webhooks, Meta API", iconKey: "code" },
    { category: "IA aplicada", items: "GPT, asistentes, clasificadores simples", iconKey: "bot" },
    { category: "Bases de datos", items: "Airtable, Supabase, Google Sheets", iconKey: "database" }
  ]
};

export const servicesData: ServiceItem[] = [
  {
    category: "Automatización y flujos inteligentes",
    items: ["Integración de CRMs", "Lead scoring", "Onboarding automatizado"],
    iconKey: "workflow"
  },
  {
    category: "n8n / Make / APIs",
    items: ["Diseño de workflows", "Integración entre herramientas", "Webhooks personalizados"],
    iconKey: "cpu"
  },
  {
    category: "IA aplicada",
    items: ["Asistentes internos", "Bots para soporte", "Clasificación de textos"],
    iconKey: "bot"
  },
  {
    category: "Dashboards & Data",
    items: ["Integración con Power BI", "Limpieza y estructura de datos", "Reportes en tiempo real"],
    iconKey: "chart"
  }
];

export const projects: Project[] = [
  {
    id: '1',
    title: 'Bot inteligente de agendamiento interno',
    problem: 'El equipo perdía 2 horas diarias coordinando reuniones manualmente.',
    solution: 'Bot interno conectado a Google Calendar que verifica disponibilidad y agenda automáticamente.',
    impact: '90% ahorro de tiempo operativo.',
    tags: ['Google Calendar', 'Bot', 'Automation'],
    imageUrl: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: '2',
    title: 'Captura y gestión multicanal de leads',
    problem: 'Leads dispersos entre correos, formularios y chats sin seguimiento centralizado.',
    solution: 'Flujo Meta → Pabbly → n8n → CRM/Airtable para unificación automática.',
    impact: 'Centralización del 100% de datos.',
    tags: ['Meta API', 'n8n', 'Airtable'],
    imageUrl: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: '3',
    title: 'Onboarding automatizado de estudiantes',
    problem: 'Proceso manual de bienvenida causaba retrasos en el acceso a cursos.',
    solution: 'Segmentación automática + secuencia de emails personalizados al inscribirse.',
    impact: 'Cero retrasos en accesos.',
    tags: ['Email Marketing', 'Segmentación', 'CRM'],
    imageUrl: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: '4',
    title: 'Dashboard conectado automáticamente',
    problem: 'Reportes manuales en Excel propensos a errores humanos.',
    solution: 'Integración de fuentes de datos vía API hacia Power BI procesado con n8n.',
    impact: 'Decisiones con datos 100% fiables.',
    tags: ['Power BI', 'APIs', 'Data'],
    imageUrl: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: '5',
    title: 'Agente simple de IA para FAQs',
    problem: 'Soporte saturado respondiendo las mismas preguntas repetitivas.',
    solution: 'Clasificador de tickets y agente IA que responde preguntas frecuentes.',
    impact: 'Reducción del 40% en tickets.',
    tags: ['OpenAI', 'Support Bot', 'NLP'],
    imageUrl: 'https://images.unsplash.com/photo-1531746790731-6c087fecd65a?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: '6',
    title: 'Automatizaciones para PyMEs',
    problem: 'Falta de visibilidad en ventas diarias y atención al cliente lenta.',
    solution: 'Reportes automáticos a WhatsApp y autorespuestas inteligentes.',
    impact: 'Mayor control y reactividad.',
    tags: ['WhatsApp API', 'Reporting', 'PyME'],
    imageUrl: 'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&q=80&w=800'
  }
];

export const testimonials: Testimonial[] = [
  {
    name: "Ana M.",
    role: "CEO Startup",
    content: "Increíble cómo optimizó nuestros procesos. Ahora todo fluye sin que tengamos que estar pendientes.",
    isScreenshot: true
  },
  {
    name: "Carlos R.",
    role: "Director de Operaciones",
    content: "Fanny entendió perfectamente el problema de nuestros leads. La integración con Airtable nos salvó la vida.",
    isScreenshot: false
  },
  {
    name: "Marketing Team",
    role: "Agencia Digital",
    content: "El dashboard automatizado nos ahorra horas de reporte cada semana. Muy recomendado.",
    isScreenshot: true
  }
];