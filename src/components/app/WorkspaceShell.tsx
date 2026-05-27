"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import type { Session } from "@supabase/supabase-js";
import { ArrowLeft, BarChart3, LogOut, Search, ShieldCheck, Users } from "lucide-react";
import { useEffect, useState } from "react";
import { AtomMark } from "@/components/brand/AtomMark";
import { getSupabaseBrowserClient, isSupabaseConfigured } from "@/lib/supabase/client";

const navItems = [
  { href: "/app/crm", label: "CRM", icon: Users },
  { href: "/app/comando", label: "Comando", icon: BarChart3 },
];

export function WorkspaceShell({ children, title, eyebrow }: { children: React.ReactNode; title: string; eyebrow: string }) {
  const router = useRouter();
  const pathname = usePathname();
  const [session, setSession] = useState<Session | null>(null);
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    const supabase = getSupabaseBrowserClient();

    if (!supabase) {
      router.replace("/app");
      return;
    }

    void supabase.auth.getSession().then(({ data }) => {
      if (!data.session) {
        router.replace("/app");
        return;
      }
      setSession(data.session);
      setChecking(false);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      if (!nextSession) {
        router.replace("/app");
        return;
      }
      setSession(nextSession);
      setChecking(false);
    });

    return () => subscription.unsubscribe();
  }, [router]);

  async function signOut() {
    const supabase = getSupabaseBrowserClient();
    if (!supabase) return;
    await supabase.auth.signOut();
    router.replace("/app");
  }

  if (checking) {
    return (
      <main className="grid min-h-screen place-items-center bg-[#040812] text-white">
        <div className="gv-card rounded-3xl p-8 text-center">
          <AtomMark animated className="mx-auto h-16 w-16" />
          <p className="gv-label mt-5">Validando sesión</p>
        </div>
      </main>
    );
  }

  if (!session || !isSupabaseConfigured()) {
    return null;
  }

  return (
    <main className="min-h-screen bg-[#040812] text-white">
      <div className="pointer-events-none fixed inset-0 opacity-[0.10] [background-image:linear-gradient(rgba(97,201,255,0.22)_1px,transparent_1px),linear-gradient(90deg,rgba(97,201,255,0.22)_1px,transparent_1px)] [background-size:88px_88px]" />
      <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(ellipse_at_18%_10%,rgba(97,201,255,0.18),transparent_38%),radial-gradient(ellipse_at_80%_20%,rgba(97,201,255,0.09),transparent_44%)]" />
      <div className="relative grid min-h-screen lg:grid-cols-[96px_1fr]">
        <aside className="hidden border-r border-white/10 bg-[#030711]/82 backdrop-blur-2xl lg:flex lg:flex-col lg:items-center lg:justify-between lg:py-6">
          <div className="flex flex-col items-center gap-8">
            <Link aria-label="GVINTELL workspace" href="/app">
              <AtomMark animated className="h-14 w-14" />
            </Link>
            <nav className="flex flex-col gap-3">
              {navItems.map(({ href, label, icon: Icon }) => {
                const active = pathname === href;
                return (
                  <Link
                    className={`group flex h-14 w-14 items-center justify-center rounded-2xl border transition ${
                      active
                        ? "border-[#61c9ff]/45 bg-[#61c9ff]/16 text-[#61c9ff]"
                        : "border-white/8 bg-white/[0.025] text-white/42 hover:border-[#61c9ff]/32 hover:text-white"
                    }`}
                    href={href}
                    key={href}
                    title={label}
                  >
                    <Icon className="h-5 w-5" />
                  </Link>
                );
              })}
            </nav>
          </div>
          <button className="rounded-2xl border border-white/10 bg-white/[0.025] p-4 text-white/45 transition hover:text-white" onClick={signOut} type="button">
            <LogOut className="h-5 w-5" />
          </button>
        </aside>

        <section className="relative min-w-0">
          <header className="sticky top-0 z-30 border-b border-white/10 bg-[#040812]/78 px-5 py-4 backdrop-blur-2xl lg:px-8">
            <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
              <div className="flex items-center gap-4">
                <Link className="hidden rounded-full border border-white/10 px-3 py-2 text-sm text-white/55 transition hover:text-white sm:inline-flex" href="/app">
                  <ArrowLeft className="mr-2 h-4 w-4" /> Workspace
                </Link>
                <div>
                  <p className="gv-label">{eyebrow}</p>
                  <h1 className="mt-1 text-3xl font-light tracking-[-0.055em] md:text-4xl">{title}</h1>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <div className="hidden items-center rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-white/42 md:flex">
                  <Search className="mr-2 h-4 w-4" /> Buscar cliente, alerta o tarea
                </div>
                <div className="inline-flex items-center gap-2 rounded-full border border-[#61c9ff]/25 bg-[#61c9ff]/10 px-4 py-2 text-sm text-[#bdeaff]">
                  <ShieldCheck className="h-4 w-4" /> {session.user.email}
                </div>
              </div>
            </div>
          </header>
          <div className="px-5 py-6 lg:px-8 lg:py-8">{children}</div>
        </section>
      </div>
    </main>
  );
}
