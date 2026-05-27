"use client";

import { motion, useReducedMotion } from "motion/react";
import { Reveal } from "./Reveal";

const columns = [
  {
    title: "Sales OS",
    metric: "$4.3M",
    items: ["Leads priorizados", "SLA de seguimiento", "Pipeline por etapa", "Citas confirmadas", "Alertas de oportunidad"],
  },
  {
    title: "Productivity OS",
    metric: "94%",
    items: ["Prioridades del día", "Tareas críticas", "Responsables", "Bloqueos detectados", "Brief ejecutivo"],
  },
  {
    title: "Learning OS",
    metric: "27",
    items: ["Rutas adaptativas", "Playbooks activos", "SOPs consultados", "Adopción por rol", "Knowledge Copilot"],
  },
];

export function LiveSystemPreview() {
  const reducedMotion = useReducedMotion();

  return (
    <section className="relative overflow-hidden py-28 sm:py-36">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_20%,rgba(97,201,255,0.12),transparent_33rem)]" />
      <div className="gv-container relative">
        <Reveal className="mx-auto mb-14 max-w-5xl text-center">
          <p className="gv-label mb-7">GVINTELL Workspace</p>
          <h2 className="text-[clamp(2.8rem,6vw,6.5rem)] font-light leading-[0.97] tracking-[-0.065em]">
            El centro de control donde tu equipo opera con <span className="gv-gradient-text">agentes, dashboards y conocimiento.</span>
          </h2>
          <p className="mx-auto mt-8 max-w-3xl text-lg leading-relaxed text-white/60">
            Clientes, equipo y dirección pueden ver prioridades, seguimiento, ejecución y adopción desde una sola vista.
          </p>
        </Reveal>

        <motion.div
          className="gv-card relative overflow-hidden rounded-3xl p-5 sm:p-8"
          initial={reducedMotion ? undefined : { opacity: 0, y: 56, filter: "blur(12px)" }}
          transition={{ duration: 0.95, ease: [0.16, 1, 0.3, 1] }}
          viewport={{ once: true, amount: 0.2 }}
          whileInView={reducedMotion ? undefined : { opacity: 1, y: 0, filter: "blur(0px)" }}
        >
          <div className="mb-7 flex flex-col justify-between gap-5 border-b border-white/10 pb-6 sm:flex-row sm:items-center">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.26em] text-white/38">Command Center</p>
              <h3 className="mt-2 text-3xl font-light">GVINTELL IAOS</h3>
            </div>
            <span className="inline-flex w-fit items-center gap-2 rounded-full border border-[#61c9ff]/30 bg-[#61c9ff]/10 px-4 py-2 text-sm text-[#61c9ff]">
              <span className="h-2 w-2 animate-pulse rounded-full bg-[#61c9ff]" />
              Orchestration online
            </span>
          </div>

          <div className="grid gap-4 lg:grid-cols-3">
            {columns.map((column, columnIndex) => (
              <motion.article
                className="rounded-2xl border border-white/10 bg-white/[0.025] p-5 sm:p-6"
                initial={reducedMotion ? undefined : { opacity: 0, y: 28 }}
                key={column.title}
                transition={{ delay: columnIndex * 0.12, duration: 0.65 }}
                viewport={{ once: true }}
                whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
              >
                <div className="flex items-end justify-between">
                  <h4 className="text-xl font-light">{column.title}</h4>
                  <p className="font-mono text-lg text-[#61c9ff]">{column.metric}</p>
                </div>
                <div className="mt-6 space-y-2">
                  {column.items.map((item, index) => (
                    <motion.div
                      className="flex items-center justify-between rounded-lg border border-white/[0.07] bg-black/20 px-3 py-2.5 text-sm text-white/62"
                      initial={reducedMotion ? undefined : { opacity: 0, x: -10 }}
                      key={item}
                      transition={{ delay: columnIndex * 0.1 + index * 0.06, duration: 0.4 }}
                      viewport={{ once: true }}
                      whileInView={reducedMotion ? undefined : { opacity: 1, x: 0 }}
                    >
                      {item}
                      <span className="h-1.5 w-1.5 rounded-full bg-[#61c9ff]" />
                    </motion.div>
                  ))}
                </div>
              </motion.article>
            ))}
          </div>

          <motion.div
            className="mt-5 max-w-lg rounded-2xl border border-[#61c9ff]/25 bg-[#071522]/95 p-5 text-sm leading-relaxed text-white/72 shadow-2xl lg:absolute lg:bottom-7 lg:right-7 lg:mt-0"
            initial={reducedMotion ? undefined : { opacity: 0, x: 60 }}
            transition={{ delay: 0.55, duration: 0.75 }}
            viewport={{ once: true }}
            whileInView={reducedMotion ? undefined : { opacity: 1, x: 0 }}
          >
            <p className="mb-2 font-mono text-xs uppercase tracking-[0.2em] text-[#61c9ff]">Agent execution log</p>
            Lead actualizado, etapa sincronizada, tarea creada y briefing ejecutivo generado con registro de
            auditoría.
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
