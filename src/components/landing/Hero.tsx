"use client";

import { ArrowRight } from "lucide-react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import Image from "next/image";
import { TypewriterText } from "./TypewriterText";

export function Hero() {
  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const opacity = useTransform(scrollYProgress, [0, 0.16], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.16], [1, 0.96]);
  const y = useTransform(scrollYProgress, [0, 0.16], [0, -80]);
  const linkedStyles = reducedMotion ? undefined : { opacity, scale, y };

  return (
    <section className="relative flex min-h-screen items-center overflow-hidden pb-14 pt-24 sm:pb-16 sm:pt-28" id="top">
      <motion.div className="pointer-events-none absolute inset-0" style={linkedStyles}>
        {/* Elemento LCP: next/image con priority (antes background-image de un PNG de 1.7MB sin optimizar) */}
        <div className="absolute inset-0 opacity-[0.96]">
          <Image
            alt=""
            className="object-cover object-center"
            fill
            priority
            sizes="100vw"
            src="/hero-gvintell-orbit.png"
          />
        </div>
        <div className="absolute left-1/2 top-[12%] h-[28rem] w-[52rem] max-w-[135vw] -translate-x-1/2 rounded-[50%] border border-[#9cddff]/30 blur-[0.4px] sm:h-[34rem] sm:w-[68rem]" />
        <div className="absolute left-1/2 top-[12%] h-[28rem] w-[52rem] max-w-[135vw] -translate-x-1/2 rotate-[62deg] rounded-[50%] border border-[#7fcfff]/18 blur-[0.5px] sm:h-[34rem] sm:w-[68rem]" />
        <div className="absolute left-1/2 top-[12%] h-[28rem] w-[52rem] max-w-[135vw] -translate-x-1/2 -rotate-[62deg] rounded-[50%] border border-[#7fcfff]/18 blur-[0.5px] sm:h-[34rem] sm:w-[68rem]" />
        <div className="absolute left-1/2 top-[19%] h-[16rem] w-px -translate-x-1/2 bg-gradient-to-b from-[#9edfff]/85 via-[#9edfff]/20 to-transparent sm:h-[21rem]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_72%,rgba(132,214,255,0.12)_0%,rgba(24,70,120,0.04)_34%,transparent_62%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(3,8,18,0.12)_0%,rgba(4,8,18,0.32)_32%,rgba(4,8,18,0.78)_100%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(2,8,18,0.46)_0%,rgba(2,8,18,0.12)_32%,rgba(2,8,18,0.18)_68%,rgba(2,8,18,0.44)_100%)]" />
        <div className="absolute inset-x-0 bottom-0 h-52 bg-gradient-to-t from-[#040812] via-[#040812]/72 to-transparent" />
      </motion.div>

      <motion.div className="gv-container relative z-10 text-center" style={linkedStyles}>
        <motion.p
          animate={{ opacity: 1, y: 0 }}
          className="mx-auto mb-6 mt-4 inline-flex max-w-max items-center gap-2 rounded-full border border-white/10 bg-[#06111f]/42 px-3.5 py-2.5 font-mono text-[0.64rem] uppercase leading-none tracking-[0.18em] text-[#9dd9ff] shadow-[0_12px_50px_rgba(0,0,0,0.22)] backdrop-blur-md sm:mb-7 sm:mt-6 sm:gap-3 sm:px-5 sm:py-2 sm:text-[0.7rem] sm:tracking-[0.3em]"
          initial={reducedMotion ? false : { opacity: 0, y: 14 }}
          transition={{ delay: 0.06, duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="relative flex h-1.5 w-1.5 items-center justify-center sm:h-2 sm:w-2">
            <span className="absolute h-1.5 w-1.5 rounded-full bg-[#6af1a0]/90 sm:h-2 sm:w-2" />
            <span className="absolute h-3 w-3 rounded-full bg-[#6af1a0]/18 animate-ping sm:h-3.5 sm:w-3.5" />
          </span>
          <span className="whitespace-nowrap">AI Operating Systems</span>
        </motion.p>

        <motion.h1
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          className="mx-auto max-w-[88rem] text-[clamp(4.1rem,19vw,11rem)] font-semibold uppercase leading-[0.88] tracking-[-0.08em] sm:text-[clamp(4.3rem,12vw,11rem)]"
          initial={reducedMotion ? false : { opacity: 0, y: 44, filter: "blur(14px)" }}
          transition={{ delay: 0.08, duration: 1.05, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="bg-[linear-gradient(180deg,#ffffff_0%,#9adfff_54%,#55c8ff_100%)] bg-clip-text text-transparent">
            I
          </span>
          AOS
        </motion.h1>

        <TypewriterText />

        <motion.p
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          className="mx-auto mt-5 max-w-[20rem] text-[0.98rem] leading-relaxed text-white/76 sm:mt-4 sm:max-w-[40rem] sm:text-[1.08rem]"
          initial={reducedMotion ? false : { opacity: 0, y: 28, filter: "blur(10px)" }}
          transition={{ delay: 0.34, duration: 0.88, ease: [0.16, 1, 0.3, 1] }}
        >
          Implementamos sistemas con IA para vender más, operar con claridad y ejecutar sin fricción.
        </motion.p>

        <motion.div
          animate={{ opacity: 1, y: 0 }}
          className="mt-10 flex flex-col items-center justify-center gap-3 sm:mt-11 sm:flex-row"
          initial={reducedMotion ? false : { opacity: 0, y: 22 }}
          transition={{ delay: 0.48, duration: 0.75 }}
        >
          <a className="gv-button-glow group !px-5 !py-4 sm:!px-[1.7rem] sm:!py-[0.95rem]" href="/diagnostico">
            Agendar diagnóstico
            <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
          </a>
          <a className="gv-button-secondary !px-5 !py-4 sm:!px-7 sm:!py-[0.95rem]" href="#como-funciona">
            Ver cómo funciona
          </a>
        </motion.div>

        <motion.p
          animate={{ opacity: 1 }}
          className="mx-auto mt-4 max-w-[18rem] text-[0.72rem] leading-relaxed text-white/58 sm:max-w-none sm:text-xs"
          initial={{ opacity: 0 }}
          transition={{ delay: 0.65, duration: 0.7 }}
        >
          Para empresas que quieren pasar de probar IA a operar con IA.
        </motion.p>

        <motion.div
          animate={{ opacity: 1, y: 0 }}
          className="mx-auto mt-12 w-full max-w-[23rem] sm:mt-16 sm:max-w-6xl"
          initial={reducedMotion ? false : { opacity: 0, y: 12 }}
          transition={{ delay: 0.9, duration: 0.7 }}
        >
          <div className="mx-auto flex items-center gap-4 px-1 sm:max-w-6xl sm:gap-6">
            <div className="h-px flex-1 bg-gradient-to-r from-transparent to-white/18" />
            <span className="font-mono text-[0.68rem] uppercase tracking-[0.28em] text-white/42 sm:text-[0.72rem]">
              Tecnología que usamos
            </span>
            <div className="h-px flex-1 bg-gradient-to-l from-transparent to-white/18" />
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-center gap-x-0 gap-y-3 text-[0.98rem] text-white/88 sm:mt-6 sm:grid sm:grid-cols-6 sm:gap-y-0 sm:text-[1.05rem]">
            {["OpenAI", "Anthropic", "Google Cloud", "AWS", "Microsoft Azure", "Cloudflare"].map((item, index) => (
              <div className="flex min-w-[46%] items-center justify-center sm:min-w-0" key={item}>
                <span className="whitespace-nowrap px-3 py-1.5 font-medium tracking-[-0.02em]">{item}</span>
                {index < 5 ? <span className="hidden h-7 w-px bg-white/12 sm:block" /> : null}
              </div>
            ))}
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
