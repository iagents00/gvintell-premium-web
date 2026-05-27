"use client";

import type { FormEvent } from "react";
import { useEffect, useState } from "react";
import { ArrowUpRight, CalendarDays, MessageSquareText, Plus, Sparkles, Target, Users, X } from "lucide-react";
import { AtomMark } from "@/components/brand/AtomMark";
import { getSupabaseBrowserClient } from "@/lib/supabase/client";
import { pipelineStages, type CrmLead } from "./workspace-data";

function money(value: number) {
  return new Intl.NumberFormat("es-MX", { currency: "MXN", notation: "compact", style: "currency", maximumFractionDigits: 1 }).format(value);
}

export function CrmDashboard() {
  const [leads, setLeads] = useState<CrmLead[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [addingLead, setAddingLead] = useState(false);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const supabase = getSupabaseBrowserClient();
    if (!supabase) return;

    void supabase
      .from("gv_crm_leads")
      .select("id,name,company,stage,estimated_value,score,advisor,next_action,created_at")
      .order("score", { ascending: false })
      .then(({ data, error: queryError }) => {
        if (queryError) setError("No fue posible cargar tus clientes.");
        setLeads((data as CrmLead[] | null) ?? []);
        setLoading(false);
      });
  }, []);

  const totalValue = leads.reduce((sum, lead) => sum + Number(lead.estimated_value), 0);
  const averageScore = leads.length ? Math.round(leads.reduce((sum, lead) => sum + lead.score, 0) / leads.length) : 0;
  const zooms = leads.filter((lead) => lead.stage === "Zoom agendado").length;
  const needsAction = leads.filter((lead) => lead.stage !== "Cierre").length;
  const stageCounts = pipelineStages.map((stage) => ({
    ...stage,
    value: leads.filter((lead) => lead.stage === stage.label).length,
  }));

  const stats = [
    { label: "Clientes en pipeline", value: String(leads.length), detail: `${needsAction} requieren acción`, icon: Users },
    { label: "Score promedio", value: String(averageScore), detail: "prioridad comercial", icon: Target },
    { label: "Zooms agendados", value: String(zooms), detail: "por confirmar", icon: CalendarDays },
    { label: "Pipeline total", value: money(totalValue), detail: "valor registrado", icon: ArrowUpRight },
  ];

  async function addLead(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const supabase = getSupabaseBrowserClient();
    if (!supabase) return;

    const form = new FormData(event.currentTarget);
    setSaving(true);
    setError(null);
    const { data, error: insertError } = await supabase
      .from("gv_crm_leads")
      .insert({
        name: String(form.get("name")),
        company: String(form.get("company") || "") || null,
        estimated_value: Number(form.get("estimatedValue")),
        stage: String(form.get("stage")),
        score: Number(form.get("score")),
        next_action: String(form.get("nextAction")),
        advisor: "Admin",
      })
      .select("id,name,company,stage,estimated_value,score,advisor,next_action,created_at")
      .single();

    setSaving(false);
    if (insertError) {
      setError("No fue posible guardar el cliente. Intenta de nuevo.");
      return;
    }
    setLeads((currentLeads) => [data as CrmLead, ...currentLeads].sort((first, second) => second.score - first.score));
    setAddingLead(false);
  }

  return (
    <div className="space-y-7">
      <section className="gv-card gv-card-active overflow-hidden rounded-3xl p-6 md:p-8">
        <div className="flex flex-col justify-between gap-6 xl:flex-row xl:items-end">
          <div>
            <div className="flex items-center gap-3">
              <AtomMark animated className="h-12 w-12" />
              <p className="gv-label">Sales OS / CRM IA</p>
            </div>
            <h2 className="mt-7 max-w-4xl text-[clamp(2.4rem,5vw,5.4rem)] font-light leading-[0.96] tracking-[-0.075em]">
              Pipeline que dice qué hacer después.
            </h2>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/58">
              Leads reales, próximos pasos claros y control visual para que ningún cliente se pierda entre conversaciones y notas sueltas.
            </p>
          </div>
          <button className="inline-flex w-fit items-center gap-2 rounded-2xl bg-[#f5f8fc] px-5 py-4 font-semibold text-[#04111d] transition hover:bg-[#61c9ff]" onClick={() => setAddingLead(true)} type="button">
            <Plus className="h-5 w-5" /> Nuevo cliente
          </button>
        </div>
      </section>

      {error && <p className="rounded-2xl border border-red-400/20 bg-red-400/10 p-4 text-sm text-red-100">{error}</p>}

      <section className="grid gap-4 xl:grid-cols-4">
        {stats.map(({ label, value, detail, icon: Icon }) => (
          <article className="gv-card rounded-3xl p-6" key={label}>
            <div className="flex items-center justify-between text-[#61c9ff]">
              <p className="font-mono text-[0.65rem] uppercase tracking-[0.22em] text-white/42">{label}</p>
              <Icon className="h-5 w-5" />
            </div>
            <p className="mt-8 text-5xl font-light tracking-[-0.08em]">{loading ? "—" : value}</p>
            <p className="mt-3 text-sm text-white/45">{detail}</p>
          </article>
        ))}
      </section>

      <section className="grid gap-5 2xl:grid-cols-[1fr_420px]">
        <div className="gv-card rounded-3xl p-5 md:p-6">
          <div className="mb-6 flex flex-col justify-between gap-4 md:flex-row md:items-center">
            <div>
              <p className="gv-label">Clientes en prioridad</p>
              <h3 className="mt-2 text-2xl font-light">Acciones recomendadas por IA</h3>
            </div>
            <div className="rounded-full border border-[#61c9ff]/25 bg-[#61c9ff]/10 px-4 py-2 text-sm text-[#bdeaff]">{needsAction} esperando acción</div>
          </div>
          <div className="grid gap-4 xl:grid-cols-2 2xl:grid-cols-4">
            {leads.slice(0, 4).map((lead, index) => (
              <article className="rounded-3xl border border-white/10 bg-white/[0.035] p-5 transition hover:border-[#61c9ff]/45 hover:bg-[#61c9ff]/[0.055]" key={lead.id}>
                <div className="flex items-center justify-between">
                  <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs text-white/64">Prioridad {index + 1}</span>
                  <span className="h-2.5 w-2.5 rounded-full bg-[#61c9ff] shadow-[0_0_18px_rgba(97,201,255,0.75)]" />
                </div>
                <h4 className="mt-5 text-2xl font-semibold tracking-[-0.055em]">{lead.name}</h4>
                <p className="mt-2 text-sm text-[#8bdcff]">{lead.stage}</p>
                <div className="mt-5 flex items-end justify-between border-t border-white/10 pt-4">
                  <div>
                    <p className="text-xs uppercase tracking-[0.18em] text-white/36">Valor</p>
                    <p className="mt-1 text-xl">{money(Number(lead.estimated_value))}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs uppercase tracking-[0.18em] text-white/36">Score</p>
                    <p className="mt-1 text-xl text-[#61c9ff]">{lead.score}</p>
                  </div>
                </div>
                <div className="mt-5 rounded-2xl border border-white/10 bg-black/20 p-4">
                  <p className="mb-2 flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-white/38">
                    <Sparkles className="h-3.5 w-3.5 text-[#61c9ff]" /> Próxima acción
                  </p>
                  <p className="text-sm leading-relaxed text-white/68">{lead.next_action}</p>
                </div>
                <button className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-white px-4 py-3 font-semibold text-[#04111d] transition hover:bg-[#61c9ff]" type="button">
                  Tomar acción <MessageSquareText className="h-4 w-4" />
                </button>
              </article>
            ))}
            {!loading && leads.length === 0 && (
              <div className="col-span-full rounded-3xl border border-dashed border-[#61c9ff]/25 p-10 text-center text-white/55">
                Agrega tu primer cliente para iniciar el pipeline inteligente.
              </div>
            )}
          </div>
        </div>

        <aside className="gv-card rounded-3xl p-6">
          <p className="gv-label">Pipeline por etapa</p>
          <div className="mt-7 space-y-5">
            {stageCounts.map((stage) => (
              <div key={stage.label}>
                <div className="mb-2 flex items-center justify-between text-sm">
                  <span className="text-white/68">{stage.label}</span>
                  <span className="font-mono text-white">{stage.value}</span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-white/8">
                  <div className="h-full rounded-full" style={{ width: `${leads.length ? Math.max((stage.value / leads.length) * 100, stage.value ? 6 : 0) : 0}%`, backgroundColor: stage.color }} />
                </div>
              </div>
            ))}
          </div>
          <div className="mt-8 rounded-3xl border border-[#61c9ff]/20 bg-[#61c9ff]/10 p-5">
            <p className="text-sm font-semibold text-[#d8f3ff]">Brief del agente</p>
            <p className="mt-3 text-sm leading-relaxed text-white/62">
              Prioriza clientes sin siguiente acción, confirma Zooms y recupera oportunidades con presupuesto validado.
            </p>
          </div>
        </aside>
      </section>

      {addingLead && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-[#02050d]/80 p-4 backdrop-blur-xl">
          <form className="gv-card gv-card-active w-full max-w-xl rounded-3xl p-6 md:p-8" onSubmit={addLead}>
            <div className="flex items-start justify-between">
              <div>
                <p className="gv-label">CRM IA</p>
                <h3 className="mt-3 text-3xl font-light">Nuevo cliente</h3>
              </div>
              <button className="rounded-full border border-white/10 p-2 text-white/60 hover:text-white" onClick={() => setAddingLead(false)} type="button">
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="mt-7 grid gap-4 sm:grid-cols-2">
              <input className="rounded-xl border border-white/12 bg-white/[0.04] px-4 py-3 outline-none focus:border-[#61c9ff]" name="name" placeholder="Nombre del cliente" required />
              <input className="rounded-xl border border-white/12 bg-white/[0.04] px-4 py-3 outline-none focus:border-[#61c9ff]" name="company" placeholder="Empresa / desarrollo" />
              <input className="rounded-xl border border-white/12 bg-white/[0.04] px-4 py-3 outline-none focus:border-[#61c9ff]" min="0" name="estimatedValue" placeholder="Valor estimado" required type="number" />
              <input className="rounded-xl border border-white/12 bg-white/[0.04] px-4 py-3 outline-none focus:border-[#61c9ff]" defaultValue="70" max="100" min="0" name="score" placeholder="Score" required type="number" />
              <select className="rounded-xl border border-white/12 bg-[#091322] px-4 py-3 outline-none focus:border-[#61c9ff] sm:col-span-2" defaultValue="Contáctame ya" name="stage">
                {pipelineStages.map((stage) => <option key={stage.label}>{stage.label}</option>)}
              </select>
              <textarea className="min-h-24 rounded-xl border border-white/12 bg-white/[0.04] px-4 py-3 outline-none focus:border-[#61c9ff] sm:col-span-2" name="nextAction" placeholder="Próxima acción" required />
            </div>
            <button className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#f5f8fc] px-5 py-4 font-semibold text-[#04111d] hover:bg-[#61c9ff] disabled:opacity-50" disabled={saving} type="submit">
              {saving ? "Guardando..." : "Guardar cliente"} <ArrowUpRight className="h-4 w-4" />
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
