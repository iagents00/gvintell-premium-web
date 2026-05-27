"use client";

import { ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { services } from "./content";
import { Reveal } from "./Reveal";

export function ServicesSection() {
  const reducedMotion = useReducedMotion();

  return (
    <section className="relative py-28 sm:py-36">
      <div className="gv-container">
        <Reveal className="mb-14 max-w-5xl">
          <p className="gv-label mb-7">Qué hacemos</p>
          <h2 className="text-[clamp(2.8rem,5.7vw,6.2rem)] font-light leading-[0.98] tracking-[-0.065em]">
            Implementamos IA donde realmente <span className="gv-gradient-text">mueve resultados.</span>
          </h2>
          <p className="mt-7 max-w-3xl text-lg leading-relaxed text-white/60">
            No vendemos IA genérica. Diseñamos sistemas aplicados a tu operación real para mejorar ventas,
            productividad y capacitación.
          </p>
        </Reveal>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {services.map(([title, text], index) => (
            <motion.article
              className="gv-card group min-h-[16rem] rounded-2xl p-6 sm:p-7"
              initial={reducedMotion ? undefined : { opacity: 0, y: 24 }}
              key={title}
              transition={{ delay: index * 0.05, duration: 0.55 }}
              viewport={{ once: true, amount: 0.2 }}
              whileHover={reducedMotion ? undefined : { y: -5 }}
              whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs text-[#61c9ff]">0{index + 1}</span>
                <ArrowUpRight className="h-4 w-4 text-white/28 transition group-hover:text-[#61c9ff]" />
              </div>
              <h3 className="mt-12 text-2xl font-light tracking-[-0.04em]">{title}</h3>
              <p className="mt-4 text-sm leading-relaxed text-white/60">{text}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
