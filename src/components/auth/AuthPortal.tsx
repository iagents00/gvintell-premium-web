"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import type { FormEvent } from "react";
import { useEffect, useState } from "react";
import { ArrowRight, LogOut, ShieldCheck } from "lucide-react";
import type { Session } from "@supabase/supabase-js";
import { workspaceModules } from "@/components/app/workspace-data";
import { getSupabaseBrowserClient, isSupabaseConfigured } from "@/lib/supabase/client";

type AuthMode = "signin" | "signup" | "recovery" | "update";

function presentAuthError(authError: unknown) {
  if (!(authError instanceof Error)) {
    return "No fue posible completar el acceso. Revisa tus datos e intenta de nuevo.";
  }

  const normalizedMessage = authError.message.toLowerCase();
  if (normalizedMessage.includes("invalid login credentials")) {
    return "Correo o contraseña incorrectos.";
  }
  if (normalizedMessage.includes("email not confirmed")) {
    return "Confirma tu correo antes de iniciar sesión.";
  }
  if (normalizedMessage.includes("already registered")) {
    return "Esta cuenta ya existe. Inicia sesión o recupera tu contraseña.";
  }

  return authError.message;
}

export function AuthPortal() {
  const router = useRouter();
  const [mode, setMode] = useState<AuthMode>("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [session, setSession] = useState<Session | null>(null);
  const [checkingSession, setCheckingSession] = useState(isSupabaseConfigured());
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const supabase = getSupabaseBrowserClient();

    if (!supabase) {
      return;
    }

    void supabase.auth.getSession().then(({ data }) => {
      setSession(data.session);
      setCheckingSession(false);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event, nextSession) => {
      setSession(nextSession);
      setCheckingSession(false);
      if (event === "PASSWORD_RECOVERY") {
        setMode("update");
      }
    });

    return () => subscription.unsubscribe();
  }, []);

  async function submitAuth(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setMessage(null);

    const supabase = getSupabaseBrowserClient();
    if (!supabase) {
      setError("El acceso aún no está configurado. Contacta al administrador de GVINTELL.");
      return;
    }

    setBusy(true);

    try {
      if (mode === "recovery") {
        const { error: resetError } = await supabase.auth.resetPasswordForEmail(email, {
          redirectTo: `${window.location.origin}/app`,
        });
        if (resetError) throw resetError;
        setMessage("Revisa tu correo. Te enviamos el enlace para crear una nueva contraseña.");
        return;
      }

      if (mode === "update") {
        if (newPassword.length < 8) {
          throw new Error("La nueva contraseña debe tener al menos 8 caracteres.");
        }
        const { error: updateError } = await supabase.auth.updateUser({ password: newPassword });
        if (updateError) throw updateError;
        setMessage("Contraseña actualizada. Tu sesión ya está protegida.");
        return;
      }

      if (password.length < 8) {
        throw new Error("La contraseña debe tener al menos 8 caracteres.");
      }

      if (mode === "signup") {
        const { data, error: signupError } = await supabase.auth.signUp({
          email,
          password,
          options: {
            emailRedirectTo: `${window.location.origin}/app`,
          },
        });
        if (signupError) throw signupError;
        if (!data.session) {
          setMessage("Cuenta creada. Confirma tu correo y después inicia sesión.");
        }
        return;
      }

      const { error: signinError } = await supabase.auth.signInWithPassword({ email, password });
      if (signinError) throw signinError;
      router.push("/app/crm");
    } catch (authError) {
      setError(presentAuthError(authError));
    } finally {
      setBusy(false);
    }
  }

  async function signOut() {
    const supabase = getSupabaseBrowserClient();
    if (!supabase) return;
    await supabase.auth.signOut();
    setMessage(null);
    setMode("signin");
  }

  if (checkingSession) {
    return <div className="h-64 animate-pulse rounded-3xl border border-white/10 bg-white/[0.035]" />;
  }

  if (session && mode !== "update") {
    return (
      <section className="gv-card gv-card-active rounded-3xl p-7 sm:p-9">
        <div className="flex flex-col justify-between gap-5 border-b border-white/10 pb-6 sm:flex-row sm:items-center">
          <div>
            <p className="gv-label">Workspace autenticado</p>
            <h2 className="mt-3 text-3xl font-light">Bienvenido a GVINTELL</h2>
            <p className="mt-2 text-sm text-white/55">{session.user.email}</p>
          </div>
          <button className="gv-button-secondary !px-5 !py-3" onClick={signOut} type="button">
            <LogOut className="h-4 w-4" /> Salir
          </button>
        </div>
        <Link className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#f5f8fc] px-5 py-4 font-semibold text-[#04111d] transition hover:bg-[#61c9ff]" href="/app/crm">
          Entrar al CRM IA <ArrowRight className="h-4 w-4" />
        </Link>
        <div className="mt-5 grid gap-4 md:grid-cols-3">
          {workspaceModules.map(({ title, description, href, icon: Icon }) => (
            <Link
              className="group rounded-2xl border border-white/10 bg-white/[0.03] p-5 transition hover:border-[#61c9ff]/45 hover:bg-[#61c9ff]/[0.06]"
              href={href}
              key={title}
            >
              <Icon className="h-5 w-5 text-[#61c9ff]" />
              <h3 className="mt-8 flex items-center justify-between text-xl font-light">
                {title} <ArrowRight className="h-4 w-4 text-white/35 transition group-hover:translate-x-1 group-hover:text-[#61c9ff]" />
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-white/56">{description}</p>
            </Link>
          ))}
        </div>
        <p className="mt-7 inline-flex items-center gap-2 text-sm text-[#61c9ff]">
          <ShieldCheck className="h-4 w-4" />
          Sesión validada con Supabase Auth.
        </p>
      </section>
    );
  }

  const isPasswordUpdate = mode === "update";
  const submitLabel =
    mode === "signup" ? "Crear cuenta" : mode === "recovery" ? "Enviar enlace" : isPasswordUpdate ? "Actualizar contraseña" : "Iniciar sesión";

  return (
    <section className="gv-card gv-card-active rounded-3xl p-7 sm:p-9">
      <div className="mb-8 flex rounded-xl border border-white/10 bg-white/[0.03] p-1">
        {(["signin", "signup"] as AuthMode[]).map((tabMode) => (
          <button
            className={`flex-1 rounded-lg px-4 py-3 text-sm transition ${
              mode === tabMode ? "bg-[#61c9ff] text-[#04111d]" : "text-white/55 hover:text-white"
            }`}
            key={tabMode}
            onClick={() => {
              setMode(tabMode);
              setError(null);
              setMessage(null);
            }}
            type="button"
          >
            {tabMode === "signin" ? "Iniciar sesión" : "Crear cuenta"}
          </button>
        ))}
      </div>
      <h2 className="text-3xl font-light">
        {mode === "signup"
          ? "Activa tu acceso"
          : mode === "recovery"
            ? "Recupera tu contraseña"
            : isPasswordUpdate
              ? "Define nueva contraseña"
              : "Acceso seguro"}
      </h2>
      <p className="mt-3 text-sm leading-relaxed text-white/58">
        {mode === "signup"
          ? "Crea una cuenta para ingresar al workspace IAOS."
          : "Ingresa al CRM IA y al comando directivo de GVINTELL."}
      </p>
      {!isSupabaseConfigured() && (
        <p className="mt-6 rounded-xl border border-amber-400/20 bg-amber-400/10 p-4 text-sm text-amber-100">
          La conexión de acceso se está configurando.
        </p>
      )}
      <form className="mt-8 space-y-4" onSubmit={submitAuth}>
        {!isPasswordUpdate && (
          <div className="space-y-2">
            <label className="text-xs uppercase tracking-[0.14em] text-white/55" htmlFor="email">
              Correo electrónico
            </label>
            <input
              autoComplete="email"
              className="h-12 w-full rounded-xl border border-white/15 bg-white/5 px-4 text-base text-white placeholder:text-white/35 outline-none transition focus:border-[#61c9ff]"
              id="email"
              onChange={(event) => setEmail(event.target.value)}
              placeholder="tu@empresa.com"
              required
              type="email"
              value={email}
            />
          </div>
        )}
        {mode !== "recovery" && (
          <div className="space-y-2">
            <label className="text-xs uppercase tracking-[0.14em] text-white/55" htmlFor={isPasswordUpdate ? "new-password" : "password"}>
              {isPasswordUpdate ? "Nueva contraseña" : "Contraseña"}
            </label>
            <input
              autoComplete={isPasswordUpdate ? "new-password" : mode === "signup" ? "new-password" : "current-password"}
              className="h-12 w-full rounded-xl border border-white/15 bg-white/5 px-4 text-base text-white placeholder:text-white/35 outline-none transition focus:border-[#61c9ff]"
              id={isPasswordUpdate ? "new-password" : "password"}
              minLength={8}
              onChange={(event) => (isPasswordUpdate ? setNewPassword(event.target.value) : setPassword(event.target.value))}
              placeholder="Mínimo 8 caracteres"
              required
              type="password"
              value={isPasswordUpdate ? newPassword : password}
            />
          </div>
        )}
        {error && <p className="rounded-xl border border-red-400/20 bg-red-400/10 p-4 text-sm text-red-200">{error}</p>}
        {message && <p className="rounded-xl border border-[#61c9ff]/20 bg-[#61c9ff]/10 p-4 text-sm text-blue-100">{message}</p>}
        <button
          className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#f5f8fc] text-base font-semibold text-[#04111d] transition hover:bg-[#61c9ff] disabled:cursor-wait disabled:opacity-55"
          disabled={busy || !isSupabaseConfigured()}
          type="submit"
        >
          {busy ? "Procesando..." : submitLabel} {!busy && <ArrowRight className="h-4 w-4" />}
        </button>
      </form>
      {mode === "signin" && (
        <button className="mt-5 text-sm text-[#61c9ff] transition hover:text-white" onClick={() => setMode("recovery")} type="button">
          ¿Olvidaste tu contraseña?
        </button>
      )}
      {(mode === "recovery" || isPasswordUpdate) && (
        <button className="mt-5 text-sm text-[#61c9ff] transition hover:text-white" onClick={() => setMode("signin")} type="button">
          Volver a iniciar sesión
        </button>
      )}
    </section>
  );
}
