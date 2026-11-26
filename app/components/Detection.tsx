"use client";
import React from "react";
import { motion, useReducedMotion } from "framer-motion";

type DetectionProps = {
  label: string;
  score: number;
  children: React.ReactNode;
  className?: string;
  delay?: number;
  tone?: "signal" | "ink" | "paper";
  /** Animate on mount instead of when scrolled into view (use above the fold). */
  immediate?: boolean;
};

const toneMap = {
  signal: { stroke: "border-signal", tag: "bg-signal text-paper" },
  ink: { stroke: "border-ink", tag: "bg-ink text-paper" },
  paper: { stroke: "border-paper", tag: "bg-paper text-ink" },
};

/**
 * Wraps content in an object-detection style bounding box:
 * four corner brackets plus a class label and confidence score.
 */
export default function Detection({
  label,
  score,
  children,
  className = "",
  delay = 0,
  tone = "signal",
  immediate = false,
}: DetectionProps) {
  const reduce = useReducedMotion();
  const t = toneMap[tone];
  const corner = `absolute w-3 h-3 ${t.stroke}`;

  return (
    <span className={`relative inline-block ${className}`}>
      {children}
      <motion.span
        aria-hidden
        className={`pointer-events-none absolute -inset-x-2 -inset-y-1 ${immediate ? "animate-detect" : ""}`}
        style={immediate ? { animationDelay: `${delay}s` } : undefined}
        {...(!immediate && {
          initial: reduce ? false : { opacity: 0, scale: 1.15 },
          whileInView: { opacity: 1, scale: 1 },
          viewport: { once: true },
          transition: { duration: 0.45, delay, ease: [0.2, 0.8, 0.2, 1] },
        })}
      >
        <span className={`${corner} left-0 top-0 border-l-2 border-t-2`} />
        <span className={`${corner} right-0 top-0 border-r-2 border-t-2`} />
        <span className={`${corner} left-0 bottom-0 border-l-2 border-b-2`} />
        <span className={`${corner} right-0 bottom-0 border-r-2 border-b-2`} />
        <span
          className={`absolute left-0 -top-[1.35rem] whitespace-nowrap px-1.5 py-0.5 font-mono text-[11px] leading-none tracking-normal font-normal ${t.tag}`}
        >
          {label} {score.toFixed(2)}
        </span>
      </motion.span>
    </span>
  );
}
