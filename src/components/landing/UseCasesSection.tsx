"use client";

import { motion, useReducedMotion } from "motion/react";
import { useCases } from "./content";
import { Reveal } from "./Reveal";

export function UseCasesSection() {
  const reducedMotion = useReducedMotion();

  return (
    <section className="relative overflow-hidden py-28 sm:py-36" id="cases">
      <div className="gv-grid-bg pointer-events-none absolute inset-0" />
      <div className="gv-container relative">
        <Reveal className="mx-auto mb-14 max-w-5xl text-center">
          <p className="gv-label mb-7">Casos de uso</p>
          <h2 className="text-[clamp(2.8rem,5.8vw,6.2rem)] font-light leading-[0.98] tracking-[-0.065em]">
            Sistemas de IA para áreas donde <span className="gv-gradient-text">la ejecución importa.</span>
          </h2>
        </Reveal>

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {useCases.map(([title, text], index) => (
            <motion.article
              className="rounded-2xl border border-white/10 bg-[#071522]/75 p-6 transition hover:border-[#61c9ff]/35"
              initial={reducedMotion ? undefined : { opacity: 0, y: 22 }}
              key={title}
              transition={{ delay: index * 0.05, duration: 0.52 }}
              viewport={{ once: true, amount: 0.2 }}
              whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
            >
              <p className="font-mono text-xs text-[#61c9ff]">{`0${index + 1}`}</p>
              <h3 className="mt-8 text-2xl font-light">{title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-white/60">{text}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
