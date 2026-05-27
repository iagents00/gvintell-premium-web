"use client";

import { useLayoutEffect, useRef } from "react";
import { ArrowRight } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { pillars } from "./content";
import { GeometricIcon } from "./GeometricIcons";
import { Reveal } from "./Reveal";

gsap.registerPlugin(ScrollTrigger);

export function ThreePillars() {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLElement[]>([]);
  const numbersRef = useRef<HTMLDivElement[]>([]);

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
        const numbers = numbersRef.current;

        gsap.set(cards.slice(1), { yPercent: 112, scale: 0.95, opacity: 0 });
        gsap.set(numbers.slice(1), { opacity: 0.16 });

        const timeline = gsap.timeline({
          scrollTrigger: {
            trigger: stage,
            start: "top top+=110",
            end: "+=2200",
            pin: true,
            scrub: 1,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });

        pillars.forEach((_, index) => {
          if (index === 0) {
            return;
          }

          timeline
            .to(cards[index - 1], { yPercent: -8, scale: 0.92, opacity: 0.24, duration: 1, ease: "none" }, index)
            .to(numbers[index - 1], { opacity: 0.14, duration: 0.5, ease: "none" }, index)
            .to(cards[index], { yPercent: 0, scale: 1, opacity: 1, duration: 1, ease: "none" }, index)
            .to(numbers[index], { opacity: 1, duration: 0.5, ease: "none" }, index);
        });
      });
    }, section);

    return () => {
      media.revert();
      context.revert();
    };
  }, []);

  return (
    <section className="relative overflow-hidden py-24 sm:py-32" id="systems" ref={sectionRef}>
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_48%_40%,rgba(97,201,255,0.11),transparent_35rem)]" />
      <div className="gv-container relative">
        <Reveal className="mx-auto mb-14 max-w-5xl text-center sm:mb-20">
          <p className="gv-label mb-7">Tres sistemas operativos</p>
          <h2 className="text-[clamp(2.9rem,6vw,6.7rem)] font-light leading-[0.98] tracking-[-0.065em]">
            Tres motores.{" "}
            <span className="gv-gradient-text">Una misma capa de inteligencia.</span>
          </h2>
          <p className="mx-auto mt-7 max-w-3xl text-lg text-white/60">
            Ventas, operación y conocimiento conectados mediante datos, agentes y flujos automatizados que se pueden
            medir, gobernar y mejorar.
          </p>
        </Reveal>

        <div className="relative lg:grid lg:grid-cols-[12rem_minmax(0,1fr)] lg:gap-10" ref={stageRef}>
          <aside className="hidden flex-col justify-center gap-2 lg:flex" aria-hidden="true">
            {pillars.map((pillar, index) => (
              <div
                className="text-[10.5rem] font-light leading-[0.88] tracking-[-0.09em] text-[#61c9ff]"
                key={pillar.number}
                ref={(element) => {
                  if (element) numbersRef.current[index] = element;
                }}
              >
                {pillar.number}
              </div>
            ))}
          </aside>

          <div className="relative space-y-5 lg:h-[39rem] lg:space-y-0">
            {pillars.map((pillar, index) => (
              <article
                className="gv-card gv-card-active rounded-3xl p-6 sm:p-9 lg:absolute lg:inset-0 lg:grid lg:grid-cols-[0.37fr_0.63fr] lg:p-12"
                key={pillar.title}
                ref={(element) => {
                  if (element) cardsRef.current[index] = element;
                }}
              >
                <div className="flex items-center justify-center py-4 lg:py-0">
                  <GeometricIcon className="h-40 w-40 sm:h-48 sm:w-48" type={pillar.shape} />
                </div>
                <div className="flex flex-col justify-center">
                  <p className="gv-label mb-4">{pillar.eyebrow}</p>
                  <h3 className="flex items-center gap-4 text-[clamp(2.1rem,4.2vw,4.35rem)] font-light leading-none tracking-[-0.06em]">
                    {pillar.title}
                    <ArrowRight className="h-7 w-7 shrink-0 text-[#61c9ff]" />
                  </h3>
                  <p className="mt-5 text-sm leading-relaxed text-white/64 sm:text-base">{pillar.description}</p>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {pillar.automation.map((item) => (
                      <span className="rounded-full border border-white/10 px-3 py-1.5 text-xs text-white/62" key={item}>
                        {item}
                      </span>
                    ))}
                  </div>
                  <p className="mt-5 text-xs text-white/48">
                    <span className="text-[#61c9ff]">Agentes:</span> {pillar.agents}
                  </p>
                  <p className="mt-3 text-sm text-white/82">{pillar.result}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
