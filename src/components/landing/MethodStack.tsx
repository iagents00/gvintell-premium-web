"use client";

import { useLayoutEffect, useRef } from "react";
import { ArrowRight } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { methodSteps } from "./content";
import { GeometricIcon } from "./GeometricIcons";
import { Reveal } from "./Reveal";

gsap.registerPlugin(ScrollTrigger);

export function MethodStack() {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLElement[]>([]);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const stage = stageRef.current;

    if (!section || !stage) {
      return;
    }

    const media = gsap.matchMedia();
    const context = gsap.context(() => {
      media.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
        const cards = cardsRef.current;
        gsap.set(cards.slice(1), { yPercent: 110, opacity: 0, scale: 0.95 });

        const timeline = gsap.timeline({
          scrollTrigger: {
            trigger: stage,
            start: "top top+=108",
            end: "+=2300",
            pin: true,
            scrub: 1,
            anticipatePin: 1,
          },
        });

        methodSteps.forEach((_, index) => {
          if (index === 0) {
            return;
          }
          timeline
            .to(cards[index - 1], { opacity: 0.25, scale: 0.92, yPercent: -6, ease: "none" }, index)
            .to(cards[index], { opacity: 1, scale: 1, yPercent: 0, ease: "none" }, index);
        });
      });
    }, section);

    return () => {
      media.revert();
      context.revert();
    };
  }, []);

  return (
    <section className="relative overflow-hidden py-28 sm:py-36" id="como-funciona" ref={sectionRef}>
      <div className="gv-grid-bg pointer-events-none absolute inset-0" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-72 bg-gradient-to-b from-[#0b2c45]/40 to-transparent" />
      <div className="gv-container relative">
        <Reveal className="mb-14 max-w-6xl sm:mb-20">
          <p className="gv-label mb-7">Método GVINTELL</p>
          <h2 className="text-[clamp(3rem,6.4vw,7rem)] font-light leading-[0.95] tracking-[-0.07em]">
            De diagnóstico a operación en <span className="gv-gradient-text">4 pasos.</span>
          </h2>
          <p className="mt-8 max-w-3xl text-lg leading-relaxed text-white/62">
            Detectamos el sistema correcto, diseñamos la arquitectura, activamos flujos reales y acompañamos la
            adopción hasta que la IA se vuelva operación diaria.
          </p>
        </Reveal>

        <div className="relative space-y-5 lg:h-[36rem] lg:space-y-0" ref={stageRef}>
          {methodSteps.map((step, index) => (
            <article
              className="gv-card gv-card-active rounded-3xl p-7 sm:p-10 lg:absolute lg:inset-0 lg:grid lg:grid-cols-[0.15fr_0.28fr_0.57fr] lg:items-center lg:p-12"
              key={step.title}
              ref={(element) => {
                if (element) cardsRef.current[index] = element;
              }}
            >
              <p className="text-7xl font-light leading-none tracking-[-0.08em] text-[#61c9ff] lg:text-[9rem]">{step.number}</p>
              <div className="my-5 flex justify-center lg:my-0">
                <GeometricIcon className="h-36 w-36 lg:h-44 lg:w-44" type={step.shape} />
              </div>
              <div>
                <h3 className="flex items-center gap-3 text-[clamp(2.5rem,4.5vw,4.7rem)] font-light tracking-[-0.065em]">
                  {step.title} <ArrowRight className="h-7 w-7 text-[#61c9ff]" />
                </h3>
                <p className="mt-2 text-sm font-medium text-[#61c9ff]">{step.subtitle}</p>
                <p className="mt-5 max-w-xl text-base leading-relaxed text-white/62">{step.text}</p>
                <div className="mt-7 flex flex-wrap gap-2">
                  {step.deliverables.map((item) => (
                    <span className="rounded-full border border-white/10 px-3 py-2 text-xs text-white/62" key={item}>
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
