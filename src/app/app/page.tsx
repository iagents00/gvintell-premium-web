import Link from "next/link";
import { AtomMark } from "@/components/brand/AtomMark";
import { AuthPortal } from "@/components/auth/AuthPortal";

export default function AppEntryPage() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-[#040812] text-white">
      <div className="pointer-events-none absolute inset-0 opacity-[0.12] [background-image:linear-gradient(rgba(97,201,255,0.2)_1px,transparent_1px),linear-gradient(90deg,rgba(97,201,255,0.2)_1px,transparent_1px)] [background-size:80px_80px]" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_25%_18%,rgba(97,201,255,0.16),transparent_48%),radial-gradient(ellipse_at_bottom_right,rgba(97,201,255,0.09),transparent_55%)]" />

      <div className="relative mx-auto flex min-h-screen w-full max-w-7xl flex-col justify-center px-6 py-10 lg:py-16">
        <Link className="mb-8 inline-flex w-fit text-sm text-white/60 transition hover:text-white" href="/">
          ← Volver al sitio
        </Link>
        <div className="grid items-stretch gap-7 lg:grid-cols-[0.92fr_1fr]">
          <section className="gv-card flex flex-col justify-between rounded-3xl p-8 sm:p-11">
            <div>
              <div className="flex items-center gap-4">
                <AtomMark animated className="h-16 w-16" />
                <div>
                  <p className="text-lg font-semibold tracking-[-0.04em]">GVINTELL</p>
                  <p className="font-mono text-[0.66rem] uppercase tracking-[0.19em] text-[#61c9ff]">IAOS Workspace</p>
                </div>
              </div>
              <h1 className="mt-12 text-balance text-[clamp(2.8rem,5vw,4.6rem)] font-light leading-[1.03] tracking-[-0.065em]">
                CRM y dirección con inteligencia operativa.
              </h1>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-white/62">
                Accede a una capa segura donde tus datos, agentes y workflows se convierten en seguimiento comercial y
                control ejecutivo.
              </p>
            </div>
            <div className="mt-12 grid gap-3 text-sm text-white/62 sm:grid-cols-2">
              {["CRM IA conectado", "Comando Directivo", "Sesión segura", "Registro trazable"].map((item) => (
                <div className="rounded-xl border border-white/10 bg-white/[0.025] px-4 py-3" key={item}>
                  {item}
                </div>
              ))}
            </div>
          </section>

          <AuthPortal />
        </div>
      </div>
    </main>
  );
}
