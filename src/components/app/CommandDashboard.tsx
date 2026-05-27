"use client";

import { useEffect, useState } from "react";
import { AlertTriangle, ArrowUpRight, CalendarDays, CheckCircle2, CircleDollarSign, Sparkles, Target, Users } from "lucide-react";
import { getSupabaseBrowserClient } from "@/lib/supabase/client";
import { commandLayers, commandSignals, type CrmLead } from "./workspace-data";

function money(value: number) {
  return new Intl.NumberFormat("es-MX", { currency: "MXN", notation: "compact", style: "currency", maximumFractionDigits: 1 }).format(value);
}

export function CommandDashboard() {
  const [leads, setLeads] = useState<CrmLead[]>([]);

  useEffect(() => {
    const supabase = getSupabaseBrowserClient();
    if (!supabase) return;
    void supabase
      .from("gv_crm_leads")
      .select("id,name,company,stage,estimated_value,score,advisor,next_action,created_at")
      .then(({ data }) => setLeads((data as CrmLead[] | null) ?? []));
  }, []);

  const totalValue = leads.reduce((sum, lead) => sum + Number(lead.estimated_value), 0);
  const averageScore = leads.length ? Math.round(leads.reduce((sum, lead) => sum + lead.score, 0) / leads.length) : 0;
  const zooms = leads.filter((lead) => lead.stage === "Zoom agendado").length;
  const highPriority = leads.filter((lead) => lead.score >= 80).length;
  const metrics = [
    { label: "Pipeline activo", value: money(totalValue), delta: `${leads.length} clientes`, icon: CircleDollarSign },
    { label: "Leads priorizados", value: String(highPriority), delta: "score ≥ 80", icon: Users },
    { label: "Zooms agendados", value: String(zooms), delta: "en seguimiento", icon: CalendarDays },
    { label: "Score promedio", value: String(averageScore), delta: "base activa", icon: Target },
  ];

  return (
    <div className="space-y-7">
      <section className="gv-card gv-card-active rounded-3xl p-6 md:p-8">
        <div className="grid gap-7 xl:grid-cols-[1fr_420px] xl:items-end">
          <div>
            <p className="gv-label">Executive Command / IAOS</p>
            <h2 className="mt-6 max-w-5xl text-[clamp(2.4rem,5vw,5.4rem)] font-light leading-[0.96] tracking-[-0.075em]">
              Dirección con señales, no reportes atrasados.
            </h2>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/58">
              El Comando Directivo traduce datos del CRM en decisiones: qué recuperar, qué priorizar y dónde se está atorando el crecimiento.
            </p>
          </div>
          <div className="rounded-3xl border border-[#61c9ff]/24 bg-[#61c9ff]/10 p-5">
            <p className="flex items-center gap-2 text-sm font-semibold text-[#d8f3ff]">
              <Sparkles className="h-4 w-4" /> Resumen IA de hoy
            </p>
            <p className="mt-3 text-sm leading-relaxed text-white/64">
              {leads.length
                ? `El pipeline registra ${leads.length} oportunidades por ${money(totalValue)}. Prioriza los ${highPriority} leads con score alto.`
                : "Registra clientes en CRM IA para activar métricas y recomendaciones directivas."}
            </p>
          </div>
        </div>
      </section>

      <section className="grid gap-4 xl:grid-cols-4">
        {metrics.map(({ label, value, delta, icon: Icon }) => (
          <article className="gv-card rounded-3xl p-6" key={label}>
            <div className="flex items-center justify-between text-[#61c9ff]">
              <p className="font-mono text-[0.65rem] uppercase tracking-[0.22em] text-white/42">{label}</p>
              <Icon className="h-5 w-5" />
            </div>
            <p className="mt-8 text-5xl font-light tracking-[-0.08em]">{value}</p>
            <p className="mt-3 text-sm text-[#8bdcff]">{delta}</p>
          </article>
        ))}
      </section>

      <section className="grid gap-5 xl:grid-cols-[1fr_0.82fr]">
        <div className="gv-card rounded-3xl p-6">
          <div className="mb-7 flex items-center justify-between">
            <div>
              <p className="gv-label">Señales directivas</p>
              <h3 className="mt-2 text-2xl font-light">Prioridades para mover resultado</h3>
            </div>
            <AlertTriangle className="h-6 w-6 text-[#61c9ff]" />
          </div>
          <div className="space-y-4">
            {commandSignals.map((signal, index) => (
              <article className="rounded-3xl border border-white/10 bg-white/[0.03] p-5" key={signal.title}>
                <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                  <div>
                    <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#61c9ff]">Signal 0{index + 1}</p>
                    <h4 className="mt-3 text-xl font-semibold tracking-[-0.04em]">{signal.title}</h4>
                    <p className="mt-2 max-w-2xl text-sm leading-relaxed text-white/58">{signal.detail}</p>
                  </div>
                  <span className="inline-flex shrink-0 items-center gap-2 rounded-2xl border border-[#61c9ff]/25 bg-[#61c9ff]/10 px-4 py-3 text-sm font-semibold text-[#d8f3ff]">
                    {signal.action} <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className="gv-card rounded-3xl p-6" id="learning">
          <p className="gv-label">Tres capas de ejecución</p>
          <div className="mt-7 space-y-4">
            {commandLayers.map(({ label, text, icon: Icon }) => (
              <article className="rounded-3xl border border-white/10 bg-black/20 p-5" key={label}>
                <div className="flex items-center gap-3">
                  <div className="grid h-11 w-11 place-items-center rounded-2xl bg-[#61c9ff]/12 text-[#61c9ff]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h4 className="text-xl font-semibold tracking-[-0.04em]">{label}</h4>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-white/58">{text}</p>
              </article>
            ))}
          </div>
          <div className="mt-6 rounded-3xl border border-white/10 bg-white/[0.025] p-5">
            <p className="flex items-center gap-2 text-sm text-white/72">
              <CheckCircle2 className="h-4 w-4 text-[#61c9ff]" /> CRM y Comando leen el mismo pipeline seguro.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
