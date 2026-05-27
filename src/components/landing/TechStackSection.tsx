"use client";

import { motion, useReducedMotion } from "motion/react";
import { integrations } from "./content";
import { Reveal } from "./Reveal";

export function TechStackSection() {
  const reducedMotion = useReducedMotion();

  return (
    <section className="relative overflow-hidden py-28 sm:py-36" id="stack">
      <div className="gv-container">
        <Reveal className="mx-auto max-w-5xl text-center">
          <p className="gv-label mb-7">Tecnología que conectamos</p>
          <h2 className="text-[clamp(2.8rem,5.8vw,6.3rem)] font-light leading-[0.98] tracking-[-0.065em]">
            Una capa inteligente sobre <span className="gv-gradient-text">las herramientas que ya usas.</span>
          </h2>
          <p className="mx-auto mt-8 max-w-3xl text-lg leading-relaxed text-white/60">
            Integramos IA con las herramientas que tu empresa ya usa para evitar fricción, aprovechar contexto y
            volver cada acción medible.
          </p>
        </Reveal>

        <div className="relative mx-auto mt-16 max-w-5xl rounded-3xl border border-white/10 bg-white/[0.02] p-7 sm:p-12">
          <div className="pointer-events-none absolute left-1/2 top-1/2 h-48 w-48 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#61c9ff]/10 blur-[70px]" />
          <div className="relative flex flex-wrap items-center justify-center gap-3">
            {integrations.map((integration, index) => (
              <motion.span
                className="rounded-full border border-white/10 bg-[#071522] px-5 py-3 text-sm text-white/66 transition hover:border-[#61c9ff]/45 hover:text-white"
                initial={reducedMotion ? undefined : { opacity: 0, scale: 0.94 }}
                key={integration}
                transition={{ delay: index * 0.035, duration: 0.45 }}
                viewport={{ once: true }}
                whileInView={reducedMotion ? undefined : { opacity: 1, scale: 1 }}
              >
                {integration}
              </motion.span>
            ))}
          </div>
          <div className="relative mx-auto mt-12 flex h-28 w-28 items-center justify-center rounded-full border border-[#61c9ff]/34 bg-[#61c9ff]/8 shadow-[0_0_70px_rgba(97,201,255,0.16)]">
            <p className="text-xs font-semibold tracking-[0.12em]">GVINTELL</p>
          </div>
        </div>
      </div>
    </section>
  );
}
