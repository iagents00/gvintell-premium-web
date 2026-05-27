"use client";

import { Reveal } from "./Reveal";

const principles = [
  ["Modelo operativo primero", "Sin reglas, fuentes y métricas claras, automatizar solo escala el desorden."],
  ["Arquitectura conectada", "Definimos datos, agentes, permisos, workflows y tableros necesarios."],
  ["Ejecución auditable", "Cada acción automática actualiza sistemas y conserva evidencia verificable."],
  ["Adopción medible", "Capacitamos, gobernamos y optimizamos con indicadores de uso y resultado."],
];

export function DifferentiationSection() {
  return (
    <section className="relative overflow-hidden py-28 sm:py-40">
      <div className="gv-noise pointer-events-none absolute inset-0" />
      <div className="gv-container relative">
        <Reveal className="mx-auto max-w-6xl text-center">
          <h2 className="text-[clamp(2.9rem,6vw,6.7rem)] font-light leading-[0.97] tracking-[-0.07em]">
            No vendemos prompts ni automatizaciones aisladas.{" "}
            <span className="gv-gradient-text">Diseñamos operación inteligente.</span>
          </h2>
        </Reveal>
        <div className="mx-auto mt-16 grid max-w-6xl gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 md:grid-cols-4">
          {principles.map(([title, text], index) => (
            <Reveal className="bg-[#050d17] p-6 sm:p-8" delay={index * 0.06} key={title}>
              <p className="font-mono text-xs text-[#61c9ff]">{`0${index + 1}`}</p>
              <h3 className="mt-8 text-xl font-light">{title}</h3>
              <p className="mt-4 text-sm leading-relaxed text-white/58">{text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
