"use client";

import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { layers } from "./content";
import { Reveal } from "./Reveal";

gsap.registerPlugin(ScrollTrigger);

export function IAOSLayers() {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const stage = stageRef.current;
    const track = trackRef.current;

    if (!section || !stage || !track) {
      return;
    }

    const media = gsap.matchMedia();
    const context = gsap.context(() => {
      media.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
        gsap.to(track, {
          x: () => -(track.scrollWidth - stage.clientWidth),
          ease: "none",
          scrollTrigger: {
            trigger: stage,
            start: "top top+=130",
            end: () => `+=${track.scrollWidth - stage.clientWidth + 700}`,
            pin: true,
            scrub: 1,
            invalidateOnRefresh: true,
          },
        });
      });
    }, section);

    return () => {
      media.revert();
      context.revert();
    };
  }, []);

  return (
    <section className="relative overflow-hidden py-24 sm:py-32" ref={sectionRef}>
      <div className="gv-container">
        <Reveal className="mb-12 max-w-5xl sm:mb-16">
          <p className="gv-label mb-7">Arquitectura IAOS</p>
          <h2 className="text-[clamp(2.8rem,5.7vw,6.2rem)] font-light leading-[0.98] tracking-[-0.065em]">
            Las 5 capas del sistema <span className="gv-gradient-text">GVINTELL</span>
          </h2>
          <p className="mt-7 max-w-3xl text-lg leading-relaxed text-white/60">
            Una arquitectura modular: cada capa añade contexto, control y capacidad de ejecución sin reemplazar la
            infraestructura que ya funciona.
          </p>
        </Reveal>

        <div className="overflow-hidden lg:h-[27rem]" ref={stageRef}>
          <div className="flex flex-col gap-4 lg:w-max lg:flex-row" ref={trackRef}>
            {layers.map((layer) => (
              <article className="gv-card rounded-3xl p-7 lg:h-[24rem] lg:w-[33rem] lg:p-9" key={layer.number}>
                <p className="font-mono text-sm text-[#61c9ff]">{layer.number}</p>
                <h3 className="mt-12 text-4xl font-light tracking-[-0.045em]">{layer.title}</h3>
                <p className="mt-6 max-w-md text-base leading-relaxed text-white/62">{layer.text}</p>
                <div className="mt-10 h-px bg-gradient-to-r from-[#61c9ff]/50 to-transparent" />
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
