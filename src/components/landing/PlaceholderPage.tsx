import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function PlaceholderPage({
  eyebrow,
  title,
  description,
  primaryHref,
  primaryLabel,
  secondaryHref,
  secondaryLabel,
}: {
  eyebrow: string;
  title: string;
  description: string;
  primaryHref: string;
  primaryLabel: string;
  secondaryHref: string;
  secondaryLabel: string;
}) {
  return (
    <main className="relative min-h-screen overflow-hidden bg-[#040812] text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(97,201,255,0.16),transparent_34rem)]" />
      <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-[#0c1f33] to-transparent" />
      <div className="gv-container relative flex min-h-screen items-center py-24">
        <div className="gv-card mx-auto max-w-4xl rounded-[2rem] p-8 text-center sm:p-12">
          <p className="gv-label mb-7">{eyebrow}</p>
          <h1 className="text-[clamp(2.8rem,7vw,6rem)] font-light leading-[0.95] tracking-[-0.07em]">{title}</h1>
          <p className="mx-auto mt-8 max-w-2xl text-base leading-relaxed text-white/64 sm:text-xl">{description}</p>
          <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link className="gv-button-primary group" href={primaryHref}>
              {primaryLabel}
              <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
            </Link>
            <Link className="gv-button-secondary" href={secondaryHref}>
              {secondaryLabel}
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
