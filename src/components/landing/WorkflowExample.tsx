"use client";

import { motion, useReducedMotion } from "motion/react";
import { Reveal } from "./Reveal";

const outputs = [
  "Actualizar el CRM",
  "Mover etapa del pipeline",
  "Crear tarea de seguimiento",
  "Guardar resumen",
  "Sugerir próximo mensaje",
  "Alertar a dirección comercial",
  "Preparar siguiente llamada",
  "Registrar avance en dashboard",
];

export function WorkflowExample() {
  const reducedMotion = useReducedMotion();

  return (
    <section className="relative py-28 sm:py-36">
      <div className="gv-container">
        <Reveal className="mx-auto mb-14 max-w-5xl text-center">
          <p className="gv-label mb-7">Workflow example</p>
          <h2 className="text-[clamp(2.8rem,6vw,6.4rem)] font-light leading-[0.98] tracking-[-0.065em]">
            Una señal operativa. <span className="gv-gradient-text">Acciones sincronizadas y trazables.</span>
          </h2>
        </Reveal>

        <div className="grid gap-5 lg:grid-cols-[0.8fr_1fr]">
          <motion.div
            className="gv-card flex flex-col justify-center rounded-3xl p-7 sm:p-9"
            initial={reducedMotion ? undefined : { opacity: 0, y: 38 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true, amount: 0.4 }}
            whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
          >
            <p className="gv-label mb-5">WhatsApp / Telegram</p>
            <div className="rounded-2xl rounded-bl-md bg-[#10304a] p-5 text-sm leading-relaxed text-white/82 sm:text-base">
              Actualiza a Mariana. Ya tuvo llamada. Está interesada en Tulum, presupuesto 5 millones, quiere algo
              frente al mar y pidió seguimiento mañana.
            </div>
          </motion.div>

          <div className="gv-card rounded-3xl p-6 sm:p-8">
            <div className="grid gap-3 sm:grid-cols-2">
              {outputs.map((output, index) => (
                <motion.div
                  className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.025] px-4 py-3 text-sm text-white/68"
                  initial={reducedMotion ? undefined : { opacity: 0, x: -12 }}
                  key={output}
                  transition={{ delay: index * 0.08, duration: 0.4 }}
                  viewport={{ once: true }}
                  whileInView={reducedMotion ? undefined : { opacity: 1, x: 0 }}
                >
                  <span className="h-2 w-2 shrink-0 rounded-full bg-[#61c9ff] shadow-[0_0_10px_#61c9ff]" />
                  {output}
                </motion.div>
              ))}
            </div>
            <motion.p
              className="mt-7 font-mono text-xs uppercase tracking-[0.26em] text-[#61c9ff]"
              initial={reducedMotion ? undefined : { opacity: 0 }}
              transition={{ delay: 0.8, duration: 0.5 }}
              viewport={{ once: true }}
              whileInView={reducedMotion ? undefined : { opacity: 1 }}
            >
              System sync complete
            </motion.p>
          </div>
        </div>
      </div>
    </section>
  );
}
