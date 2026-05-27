"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion, useScroll, useTransform } from "motion/react";

export function Navbar() {
  const { scrollY } = useScroll();
  const backgroundColor = useTransform(scrollY, [0, 120], ["rgba(4,8,18,0)", "rgba(4,8,18,0.82)"]);
  const borderColor = useTransform(scrollY, [0, 120], ["rgba(255,255,255,0)", "rgba(255,255,255,0.09)"]);

  return (
    <motion.header
      className="fixed inset-x-0 top-0 z-50 border-b backdrop-blur-xl"
      style={{ backgroundColor, borderColor }}
    >
      <nav className="gv-container flex h-20 items-center justify-between gap-2 py-3 lg:h-24 lg:py-0" aria-label="Principal">
        <motion.a
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center"
          href="#top"
          initial={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="text-[0.98rem] font-semibold tracking-[0.28em] text-white/96 sm:text-xl sm:tracking-[0.52em]">
            GVINTELL
          </span>
        </motion.a>

        <div className="hidden gap-14 text-sm uppercase tracking-[0.17em] text-white/82 lg:flex">
          <a className="transition hover:text-white" href="#systems">Soluciones</a>
          <a className="transition hover:text-white" href="#iaos">IAOS</a>
          <a className="transition hover:text-white" href="#como-funciona">Método</a>
          <a className="transition hover:text-white" href="#cases">Recursos</a>
        </div>

        <div className="flex items-center gap-2">
          <Link
            className="inline-flex h-12 items-center rounded-full border border-white/10 px-3 text-[0.72rem] font-medium uppercase tracking-[0.16em] text-white/68 transition hover:border-white/20 hover:text-white sm:hidden"
            href="/app"
          >
            Login
          </Link>
          <Link className="hidden text-sm text-white/62 transition hover:text-white sm:block" href="/app">
            Iniciar sesión
          </Link>
          <a className="gv-button-glow group !w-auto !max-w-none !px-4 !py-3 sm:!px-6" href="/diagnostico">
            <span className="hidden sm:inline">Agendar diagnóstico</span>
            <span className="sm:hidden">Demo</span>
            <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
          </a>
        </div>
      </nav>
    </motion.header>
  );
}
