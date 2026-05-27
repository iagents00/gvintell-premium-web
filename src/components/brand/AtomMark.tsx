"use client";

import { motion, useReducedMotion } from "motion/react";

type AtomMarkProps = {
  animated?: boolean;
  className?: string;
};

export function AtomMark({ animated = false, className = "h-10 w-10" }: AtomMarkProps) {
  const reducedMotion = useReducedMotion();
  const shouldAnimate = animated && !reducedMotion;

  return (
    <svg
      aria-label="GVINTELL"
      className={className}
      fill="none"
      role="img"
      viewBox="0 0 100 100"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <radialGradient id="atomCore" cx="50%" cy="45%" r="60%">
          <stop offset="0%" stopColor="#eaf7ff" />
          <stop offset="36%" stopColor="#61c9ff" />
          <stop offset="100%" stopColor="#1675a6" />
        </radialGradient>
      </defs>
      <circle className="fill-[#61c9ff]/10" cx="50" cy="50" r="45" />
      <motion.g
        animate={shouldAnimate ? { rotate: 360 } : undefined}
        style={{ transformOrigin: "50px 50px" }}
        transition={shouldAnimate ? { duration: 24, ease: "linear", repeat: Infinity } : undefined}
      >
        <ellipse cx="50" cy="50" rx="39" ry="16" stroke="#61c9ff" strokeOpacity="0.7" strokeWidth="1.5" />
        <ellipse
          cx="50"
          cy="50"
          rx="39"
          ry="16"
          stroke="#61c9ff"
          strokeOpacity="0.7"
          strokeWidth="1.5"
          transform="rotate(60 50 50)"
        />
        <ellipse
          cx="50"
          cy="50"
          rx="39"
          ry="16"
          stroke="#61c9ff"
          strokeOpacity="0.7"
          strokeWidth="1.5"
          transform="rotate(-60 50 50)"
        />
        <circle cx="87" cy="49" fill="#bce9ff" r="2.8" />
        <circle cx="30" cy="17" fill="#61c9ff" r="2.8" />
        <circle cx="31" cy="82" fill="#61c9ff" r="2.8" />
      </motion.g>
      <circle cx="50" cy="50" fill="url(#atomCore)" r="7" />
    </svg>
  );
}
