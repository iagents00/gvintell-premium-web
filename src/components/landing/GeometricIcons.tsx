"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ShapeName } from "./content";

const draw = {
  hidden: { pathLength: 0, opacity: 0 },
  visible: {
    pathLength: 1,
    opacity: 1,
    transition: { duration: 1.25, ease: [0.16, 1, 0.3, 1] as const },
  },
};

export function GeometricIcon({
  type,
  className = "h-40 w-40",
}: {
  type: ShapeName;
  className?: string;
}) {
  const reducedMotion = useReducedMotion();
  const motionProps = reducedMotion
    ? {}
    : {
        initial: "hidden",
        whileInView: "visible",
        viewport: { once: true, amount: 0.35 },
      };

  return (
    <motion.svg
      aria-hidden="true"
      className={`${className} text-white/90`}
      viewBox="0 0 240 240"
      {...motionProps}
    >
      {type === "pipeline" && (
        <>
          <motion.circle cx="91" cy="94" fill="none" r="47" stroke="currentColor" strokeWidth="2.5" variants={draw} />
          <motion.circle cx="149" cy="94" fill="none" r="47" stroke="currentColor" strokeWidth="2.5" variants={draw} />
          <motion.circle cx="120" cy="145" fill="none" r="47" stroke="currentColor" strokeWidth="2.5" variants={draw} />
          <motion.circle cx="120" cy="119" fill="none" r="22" stroke="#61c9ff" strokeWidth="2.5" variants={draw} />
        </>
      )}
      {type === "layers" &&
        [0, 27, 54].map((offset) => (
          <motion.polygon
            fill="none"
            key={offset}
            points="120 43 209 86 120 129 31 86"
            stroke={offset === 54 ? "#61c9ff" : "currentColor"}
            strokeWidth="2.5"
            transform={`translate(0 ${offset})`}
            variants={draw}
          />
        ))}
      {type === "learning" && (
        <>
          <motion.path d="M120 34 212 192H28Z" fill="none" stroke="currentColor" strokeWidth="2.5" variants={draw} />
          <motion.path d="M120 77 174 169H66Z" fill="none" stroke="currentColor" strokeWidth="2.5" variants={draw} />
          <motion.path d="M120 119 146 164H94Z" fill="none" stroke="#61c9ff" strokeWidth="2.5" variants={draw} />
        </>
      )}
    </motion.svg>
  );
}
