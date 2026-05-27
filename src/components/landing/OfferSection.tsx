"use client";

import { ArrowRight, Check } from "lucide-react";
import { Reveal } from "./Reveal";

const sprintDeliverables = [
  ["01", "Diagnóstico ejecutivo", "Detectamos dónde se fugan ventas, tiempo y visibilidad operativa."],
  ["02", "Blueprint IAOS", "Definimos el mecanismo: datos, agentes, workflows y scorecard de resultado."],
  ["03", "Piloto operativo", "Activamos un flujo crítico para reducir esfuerzo manual y tiempo de respuesta."],
  ["04", "Scorecard de valor", "Medimos adopción, rendimiento y ROI con indicadores trazables."],
];

export function OfferSection() {
  return (
    <section className="relative overflow-hidden py-14 sm:py-32" id="offer">
      <div className="gv-container">
        <div className="gv-card gv-card-active grid overflow-hidden rounded-3xl lg:grid-cols-[0.86fr_1fr]">
          <Reveal className="border-b border-white/10 p-6 sm:p-12 lg:border-b-0 lg:border-r">
            <p className="gv-label mb-6">Oferta principal GVINTELL</p>
            <h2 className="text-[clamp(2.5rem,4.5vw,4.5rem)] font-light leading-[1.02] tracking-[-0.06em]">
              Instala un sistema IAOS.{" "}
              <span className="gv-gradient-text">Mejora resultados sin añadir complejidad.</span>
            </h2>
            <p className="mt-7 max-w-xl text-base leading-relaxed text-white/64">
              Comenzamos por una prioridad de negocio: aumentar cierres, acelerar ejecución o entrenar mejor al
              equipo. Diseñamos el mecanismo y lo convertimos en operación real.
            </p>
            <div className="mt-9 rounded-2xl border border-[#61c9ff]/18 bg-[#61c9ff]/[0.06] p-5">
              <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#61c9ff]">Ecuación de valor</p>
              <p className="mt-3 text-sm leading-relaxed text-white/74">
                Más resultado deseado, mayor probabilidad de logro, en menos tiempo y con menos esfuerzo operativo.
              </p>
            </div>
            <a className="gv-button-primary group mt-9" href="/diagnostico">
              Agendar diagnóstico
              <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
            </a>
          </Reveal>

          <div className="grid gap-px bg-white/10 sm:grid-cols-2">
            {sprintDeliverables.map(([number, title, body], index) => (
              <Reveal className="bg-[#071321] p-5 sm:p-8" delay={index * 0.06} key={title}>
                <p className="font-mono text-xs text-[#61c9ff]">{number}</p>
                <h3 className="mt-8 text-2xl font-light tracking-[-0.04em]">{title}</h3>
                <p className="mt-4 text-sm leading-relaxed text-white/60">{body}</p>
                <Check className="mt-7 h-4 w-4 text-[#61c9ff]" />
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
