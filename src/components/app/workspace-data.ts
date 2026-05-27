import { BarChart3, BrainCircuit, Layers3, MessageSquareText, Users } from "lucide-react";

export const pipelineStages = [
  { label: "Contáctame ya", color: "#61c9ff" },
  { label: "Segundo intento", color: "#8bdcff" },
  { label: "Zoom agendado", color: "#b4eaff" },
  { label: "Seguimiento", color: "#5ba9dc" },
  { label: "Cierre", color: "#f5f8fc" },
];

export type CrmLead = {
  id: string;
  name: string;
  company: string | null;
  stage: string;
  estimated_value: number;
  score: number;
  advisor: string;
  next_action: string;
  created_at: string;
};

export const commandSignals = [
  {
    title: "Recuperar leads sin siguiente acción",
    detail: "Identifica oportunidades abiertas sin tarea futura y activa seguimiento antes de perder intención.",
    action: "Asignar follow-up automático",
  },
  {
    title: "Pipeline concentrado en dos asesores",
    detail: "Supervisa concentración por responsable para reducir riesgo operativo y acelerar respuesta.",
    action: "Rebalancear cartera",
  },
  {
    title: "Educación pendiente por objeciones",
    detail: "Convierte objeciones recurrentes de ventas en entrenamiento aplicado para el equipo.",
    action: "Activar playbook de financiamiento",
  },
];

export const workspaceModules = [
  { title: "CRM IA", description: "Pipeline, leads priorizados y seguimiento", href: "/app/crm", icon: Users },
  { title: "Comando Directivo", description: "Alertas, KPIs y briefs ejecutivos", href: "/app/comando", icon: BarChart3 },
  { title: "Knowledge OS", description: "Playbooks y aprendizaje por rol", href: "/app/comando#learning", icon: BrainCircuit },
] as const;

export const commandLayers = [
  { label: "Ventas", icon: MessageSquareText, text: "Seguimiento, pipeline, objeciones y próximas acciones." },
  { label: "Productividad", icon: Layers3, text: "Responsables, bloqueos, prioridades y ejecución semanal." },
  { label: "Educación", icon: BrainCircuit, text: "Brechas del equipo convertidas en playbooks accionables." },
];
