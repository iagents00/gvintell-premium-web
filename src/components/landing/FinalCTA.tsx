"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion } from "motion/react";
import { Reveal } from "./Reveal";

export function FinalCTA() {
  return (
    <section className="relative overflow-hidden pb-28 pt-32 sm:pb-36 sm:pt-44" id="contact">
      <div className="pointer-events-none absolute left-1/2 top-0 h-96 w-[46rem] max-w-full -translate-x-1/2 rounded-full bg-[#61c9ff]/10 blur-[130px]" />
      <div className="gv-container relative text-center">
        <Reveal className="mx-auto max-w-6xl">
          <p className="gv-label mb-8">Diagnóstico GVINTELL</p>
          <h2 className="text-[clamp(3rem,6.6vw,7.4rem)] font-light leading-[0.95] tracking-[-0.07em]">
            Descubre dónde la IA puede generar más impacto <span className="gv-gradient-text">en tu empresa.</span>
          </h2>
          <p className="mx-auto mt-9 max-w-3xl text-base leading-relaxed text-white/62 sm:text-xl">
            En un diagnóstico identificamos qué sistema conviene construir primero: ventas, productividad,
            capacitación o dirección operativa.
          </p>
          <p className="mx-auto mt-4 max-w-2xl text-sm uppercase tracking-[0.2em] text-white/46">
            Claro. Medible. Aplicado a tu empresa.
          </p>
          <div className="mt-12 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a className="gv-button-primary group" href="/diagnostico">
              Agendar diagnóstico
              <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
            </a>
            <Link className="gv-button-secondary" href="/app">Ingresar al App</Link>
          </div>
          <p className="mx-auto mt-5 max-w-3xl text-sm leading-relaxed text-white/46">
            Ideal para empresas con operación activa, equipo comercial u operativo y deseo real de implementar IA con estructura.
          </p>
        </Reveal>
        <motion.div
          className="mt-24 h-px origin-center bg-gradient-to-r from-transparent via-[#61c9ff]/70 to-transparent"
          initial={{ scaleX: 0 }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          viewport={{ once: true, amount: 0.8 }}
          whileInView={{ scaleX: 1 }}
        />
      </div>
    </section>
  );
}
