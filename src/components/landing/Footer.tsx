import Link from "next/link";

const systems = ["Sales OS", "Productivity OS", "Learning OS", "IAOS", "Agentes IA"];
const company = ["Método", "Casos", "Recursos", "Contacto"];
const access = ["Iniciar sesión", "App", "Demo privada", "Agendar diagnóstico"];

export function Footer() {
  return (
    <footer className="border-t border-white/10 py-12 sm:py-16">
      <div className="gv-container grid gap-12 lg:grid-cols-[1.3fr_repeat(3,0.7fr)]">
        <div>
          <div className="flex items-center">
            <p className="text-xl font-semibold tracking-[0.32em]">GVINTELL</p>
          </div>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/48">
            AI Operating Systems para empresas que quieren vender más, operar mejor y crecer con claridad.
          </p>
          <p className="mt-6 text-sm uppercase tracking-[0.18em] text-white/34">De probar IA a operar con IA.</p>
        </div>
        {[
          ["Soluciones", systems],
          ["Empresa", company],
          ["Acceso", access],
        ].map(([heading, links]) => (
          <div key={heading as string}>
            <p className="mb-5 font-mono text-xs uppercase tracking-[0.24em] text-white/40">{heading}</p>
            <div className="space-y-3 text-sm text-white/58">
              {(links as string[]).map((link) => {
                const destination =
                  link === "Iniciar sesión"
                    ? "/app"
                    : link === "App"
                      ? "/app"
                      : link === "Demo privada"
                        ? "/demo"
                        : link === "Agendar diagnóstico"
                          ? "/diagnostico"
                          : link === "Método"
                            ? "/#como-funciona"
                            : link === "Casos"
                              ? "/#cases"
                              : link === "Recursos"
                                ? "/#stack"
                                : link === "Contacto"
                                  ? "/contacto"
                                  : "/#systems";

                return (
                  <Link className="block transition hover:text-[#61c9ff]" href={destination} key={link}>
                    {link}
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </footer>
  );
}
