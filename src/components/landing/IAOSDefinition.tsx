"use client";

import { motion, useReducedMotion } from "motion/react";
import { Reveal } from "./Reveal";

const nodes = [
  ["Contexto", "left-[7%] top-[18%]"],
  ["Datos", "right-[11%] top-[17%]"],
  ["Personas", "left-[4%] bottom-[21%]"],
  ["Agentes", "right-[8%] bottom-[23%]"],
  ["Automatización", "left-1/2 top-[7%] -translate-x-1/2"],
];

export function IAOSDefinition() {
  const reducedMotion = useReducedMotion();

  return (
    <section className="relative py-28 sm:py-40" id="iaos">
      <div className="gv-container">
        <Reveal className="mx-auto max-w-5xl text-center">
          <p className="gv-label mb-7">Solución IAOS</p>
          <h2 className="text-[clamp(2.8rem,6vw,6.5rem)] font-light leading-[0.98] tracking-[-0.065em]">
            Un IAOS convierte procesos dispersos en{" "}
            <span className="gv-gradient-text">operación inteligente.</span>
          </h2>
          <p className="mx-auto mt-9 max-w-3xl text-base leading-relaxed text-white/62 sm:text-xl">
            Un IAOS es una capa de inteligencia artificial sobre tu empresa. Conecta datos, personas, tareas,
            agentes y dashboards para que cada area trabaje con mas claridad y menos fricción.
          </p>
        </Reveal>

        <div className="relative mx-auto mt-16 hidden h-[25rem] max-w-4xl md:block">
          <svg className="absolute inset-0 h-full w-full text-[#61c9ff]/25" viewBox="0 0 900 400">
            {[["155", "102"], ["745", "100"], ["150", "310"], ["750", "300"], ["450", "58"]].map(([x, y]) => (
              <motion.line
                initial={reducedMotion ? undefined : { pathLength: 0, opacity: 0 }}
                key={`${x}-${y}`}
                stroke="currentColor"
                strokeWidth="1"
                transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
                viewport={{ once: true, amount: 0.6 }}
                whileInView={reducedMotion ? undefined : { pathLength: 1, opacity: 1 }}
                x1="450"
                x2={x}
                y1="205"
                y2={y}
              />
            ))}
          </svg>
          <div className="absolute left-1/2 top-1/2 flex h-44 w-44 -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full border border-[#61c9ff]/35 bg-[#61c9ff]/10 shadow-[0_0_80px_rgba(97,201,255,0.14)]">
            <span className="bg-[linear-gradient(180deg,#ffffff_0%,#9adfff_54%,#55c8ff_100%)] bg-clip-text text-[4rem] font-semibold tracking-[-0.08em] text-transparent">
              I
            </span>
            <span className="-mt-2 text-[2.1rem] font-light tracking-[-0.08em] text-white/88">AOS</span>
          </div>
          {nodes.map(([label, position], index) => (
            <motion.div
              className={`absolute rounded-full border border-white/10 bg-white/[0.035] px-5 py-3 text-sm text-white/72 ${position}`}
              initial={reducedMotion ? undefined : { opacity: 0, scale: 0.9 }}
              key={label}
              transition={{ delay: index * 0.08, duration: 0.55 }}
              viewport={{ once: true }}
              whileInView={reducedMotion ? undefined : { opacity: 1, scale: 1 }}
            >
              {label}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
