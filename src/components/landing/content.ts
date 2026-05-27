export type ShapeName = "pipeline" | "layers" | "learning";

export const pillars = [
  {
    number: "1",
    eyebrow: "Sales OS",
    title: "Ventas con IA",
    description:
      "Diseñamos sistemas comerciales inteligentes para que ningún prospecto se pierda, ningún cliente quede sin seguimiento y cada asesor sepa exactamente cuál es la siguiente acción.",
    automation: [
      "CRM inteligente",
      "Seguimiento automático",
      "Scoring de oportunidades",
      "Brief para llamadas",
      "Mensajes sugeridos por IA",
      "Alertas de clientes abandonados",
    ],
    agents: "Sales Copilot / Agente Setter / Agente Follow-Up / Agente Director Comercial",
    result: "Más seguimiento, más citas y más cierres con visibilidad total del pipeline.",
    shape: "pipeline" as ShapeName,
  },
  {
    number: "2",
    eyebrow: "Productivity OS",
    title: "Productividad con IA",
    description:
      "Creamos sistemas para que los equipos ejecuten con claridad, prioridades visibles, tareas bien asignadas y seguimiento automático sin caos operativo.",
    automation: [
      "Gestión de tareas IA",
      "Project management",
      "Alertas de bloqueos",
      "Prioridad por impacto",
      "Reportes semanales automáticos",
      "Comando Directivo",
    ],
    agents: "Agente de Productividad / Agente Project Manager / Agente de Accountability",
    result: "Menos tareas repetitivas. Más velocidad. Más ejecución real por equipo.",
    shape: "layers" as ShapeName,
  },
  {
    number: "3",
    eyebrow: "Learning OS",
    title: "Capacitación con IA",
    description:
      "Convertimos el conocimiento de tu empresa en playbooks, rutas por rol y asistentes internos para que cada equipo aprenda más rápido y ejecute mejor.",
    automation: [
      "Onboarding IA",
      "Playbooks inteligentes",
      "SOPs interactivos",
      "Rutas por rol",
      "Evaluaciones rápidas",
      "Knowledge Hub empresarial",
    ],
    agents: "Agente Educativo / Agente Onboarding / Agente Coach Interno / MetaBrain",
    result: "Equipos mejor entrenados, menos dependencia de líderes y adopción más rápida.",
    shape: "learning" as ShapeName,
  },
];

export const layers = [
  {
    number: "01",
    title: "Contexto",
    text: "Entendemos cómo funciona tu empresa: objetivos, roles, procesos, clientes y estilo operativo.",
  },
  {
    number: "02",
    title: "Datos",
    text: "Conectamos leads, conversaciones, tareas, documentos, reuniones y KPIs en una fuente confiable.",
  },
  {
    number: "03",
    title: "Inteligencia",
    text: "La IA analiza patrones, detecta bloqueos, prioriza acciones y recomienda decisiones ejecutables.",
  },
  {
    number: "04",
    title: "Automatización",
    text: "Creamos flujos que registran, notifican, asignan, resumen y dan seguimiento automáticamente.",
  },
  {
    number: "05",
    title: "Adopción",
    text: "Entrenamos al equipo para que el sistema se convierta en la nueva forma de operar.",
  },
];

export const methodSteps = [
  {
    number: "1",
    title: "Diagnóstico",
    subtitle: "Detectamos dónde mover valor primero.",
    text: "Encontramos en qué parte se pierden ventas, seguimiento, velocidad operativa o claridad directiva para decidir qué sistema conviene construir primero.",
    deliverables: [
      "Alineación ejecutiva",
      "Diagnóstico operativo",
      "Mapa de oportunidades",
      "Matriz impacto / esfuerzo",
    ],
    shape: "pipeline" as ShapeName,
  },
  {
    number: "2",
    title: "Blueprint IAOS",
    subtitle: "Diseñamos el sistema completo.",
    text: "Definimos datos, agentes, automatizaciones, dashboards, puntos de decisión y KPIs para convertir una necesidad operativa en una arquitectura clara.",
    deliverables: ["Datos", "Agentes IA", "Automatizaciones", "Dashboards", "KPIs"],
    shape: "layers" as ShapeName,
  },
  {
    number: "3",
    title: "Implementación",
    subtitle: "Activamos flujos reales de trabajo.",
    text: "Conectamos las herramientas actuales y desplegamos workflows, copilotos y tableros dentro de la operación real del equipo.",
    deliverables: ["Integraciones", "Copilotos", "Workflows", "Dashboard ejecutivo", "Registro de acciones"],
    shape: "pipeline" as ShapeName,
  },
  {
    number: "4",
    title: "Adopción",
    subtitle: "Entrenamos, medimos y refinamos.",
    text: "Acompañamos al equipo para que el sistema se use todos los días, medimos adopción y ajustamos hasta que la IA se vuelva operación normal.",
    deliverables: ["Capacitación", "Playbooks", "KPIs de adopción", "Optimización continua", "Scorecard de valor"],
    shape: "learning" as ShapeName,
  },
];

export const services = [
  ["Ventas", "Seguimiento automático, CRM inteligente, mensajes sugeridos, scoring, citas y reportes comerciales."],
  ["Productividad", "Tareas, responsables, reuniones, prioridades, bloqueos y reportes automáticos con IA."],
  ["Capacitación", "Onboarding, playbooks, SOPs, rutas por rol y asistentes internos para tu equipo."],
  ["Agentes IA", "Copilotos conectados a contexto real para ejecutar acciones, no solo responder preguntas."],
  ["Dashboards", "Visibilidad ejecutiva de pipeline, tareas críticas, adopción y avance operativo."],
  ["Integraciones", "Conectamos la IA con las herramientas que tu empresa ya usa para evitar fricción."],
];

export const useCases = [
  ["Real Estate", "Leads, asesores, desarrollos, citas y cierres con seguimiento automático."],
  ["Agencias", "Clientes, campañas, entregables, reportes y automatización operativa."],
  ["Clínicas", "Agenda, seguimiento de pacientes, atención y procesos comerciales."],
  ["Equipos comerciales", "Prospección, scoring, seguimiento, objeciones y dirección comercial."],
  ["Equipos operativos", "Tareas, proyectos, responsables, bloqueos y mejora continua."],
  ["Educación empresarial", "Onboarding, playbooks y capacitación personalizada continua."],
];

export const integrations = [
  "OpenAI",
  "Anthropic",
  "Google Cloud",
  "AWS",
  "Microsoft Azure",
  "n8n",
  "Supabase",
  "Postgres",
  "WhatsApp",
  "Telegram",
  "Notion",
  "GoHighLevel",
  "Twilio",
  "Google Workspace",
  "Cloudflare",
];
