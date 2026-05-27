"use client";

import { useEffect, useMemo, useState } from "react";

const phrases = [
  "Capacitamos equipos con IA.",
  "Automatizamos ventas.",
  "Organizamos la operación.",
];

export function TypewriterText() {
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  const currentPhrase = useMemo(() => phrases[phraseIndex], [phraseIndex]);

  useEffect(() => {
    const finishedTyping = charIndex === currentPhrase.length;
    const finishedDeleting = charIndex === 0;

    let timeout = 90;

    if (!isDeleting && finishedTyping) {
      timeout = 1700;
    } else if (isDeleting) {
      timeout = 42;
    }

    const timer = window.setTimeout(() => {
      if (!isDeleting && finishedTyping) {
        setIsDeleting(true);
        return;
      }

      if (isDeleting && finishedDeleting) {
        setIsDeleting(false);
        setPhraseIndex((previous) => (previous + 1) % phrases.length);
        return;
      }

      setCharIndex((previous) => previous + (isDeleting ? -1 : 1));
    }, timeout);

    return () => window.clearTimeout(timer);
  }, [charIndex, currentPhrase, isDeleting]);

  return (
    <div className="mx-auto mt-7 min-h-[2.4rem] max-w-[22rem] sm:min-h-[4rem] sm:max-w-4xl">
      <p className="text-[1.05rem] font-medium tracking-[-0.03em] text-[#c8ebff] sm:hidden">
        Organizamos la operación.
      </p>
      <p className="hidden text-[1.8rem] font-medium tracking-[-0.03em] text-[#c8ebff] sm:block">
        {currentPhrase.slice(0, charIndex)}
        <span className="ml-1 inline-block h-[1em] w-[0.08em] animate-pulse bg-[#8fddff] align-[-0.08em]" />
      </p>
    </div>
  );
}
