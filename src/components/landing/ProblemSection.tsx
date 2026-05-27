"use client";

import { motion } from "motion/react";
import { Reveal } from "./Reveal";

export function ProblemSection() {
  return (
    <section className="relative overflow-hidden py-18 sm:py-40">
      <div className="gv-grid-bg pointer-events-none absolute inset-0" />
      <div className="gv-container relative">
        <Reveal className="mx-auto max-w-6xl text-center">
          <p className="gv-label mb-7">El problema real</p>
          <h2 className="mx-auto max-w-[21rem] text-[clamp(2.35rem,8vw,6.8rem)] font-light leading-[0.95] tracking-[-0.065em] sm:max-w-6xl sm:text-[clamp(2.8rem,6.2vw,6.8rem)] sm:leading-[0.97]">
            Tu empresa no necesita más herramientas.{" "}
            <span className="gv-gradient-text">Necesita un sistema que las conecte.</span>
          </h2>
        </Reveal>

        <Reveal className="mx-auto mt-8 max-w-3xl space-y-5 text-base leading-relaxed text-white/62 sm:mt-11 sm:text-xl" delay={0.08}>
          <p>
            La mayoría de los equipos ya tiene CRM, WhatsApp, hojas de cálculo, calendarios, documentos y reportes.
            El problema no es falta de herramientas: el problema es que todo vive separado.
          </p>
          <div className="grid gap-3 rounded-3xl border border-white/10 bg-white/[0.025] p-5 text-left text-sm text-white/74 sm:grid-cols-2 sm:p-6 sm:text-base">
            {[
              "Los leads se enfrían.",
              "Las tareas se pierden.",
              "Los reportes llegan tarde.",
              "El equipo depende de recordatorios manuales.",
              "La dirección no ve todo con claridad.",
            ].map((item) => (
              <div className="flex items-center gap-3" key={item}>
                <span className="h-2 w-2 rounded-full bg-[#61c9ff]" />
                {item}
              </div>
            ))}
          </div>
          <p className="text-white/88">
            GVINTELL conecta todo en una <span className="text-[#61c9ff]">operación inteligente</span>.
          </p>
        </Reveal>

        <motion.div
          className="mx-auto mt-10 h-px max-w-4xl origin-left bg-gradient-to-r from-transparent via-[#61c9ff] to-transparent sm:mt-20"
          initial={{ scaleX: 0 }}
          transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
          viewport={{ once: true, amount: 0.8 }}
          whileInView={{ scaleX: 1 }}
        />
      </div>
    </section>
  );
}
