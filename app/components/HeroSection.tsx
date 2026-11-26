"use client";
import React, { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import Detection from "./Detection";

// Things the thesis system actually looks for inside an insurance claim.
const objects = [
  { text: "dented bumper", label: "damage", score: 0.91, x: "8%", y: "10%", size: "text-2xl" },
  { text: "constat amiable", label: "document", score: 0.88, x: "42%", y: "27%", size: "text-xl" },
  { text: "04127 119 16", label: "plate", score: 0.94, x: "12%", y: "44%", size: "text-lg font-mono" },
  { text: "frame 214 = frame 87", label: "reused_footage", score: 0.63, x: "30%", y: "60%", size: "text-base font-mono" },
  { text: "“rear impact”", label: "clip_mismatch", score: 0.41, x: "50%", y: "76%", size: "text-xl italic" },
];

function ScanFrame() {
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (reduce) return;
    const id = setInterval(() => setActive((a) => (a + 1) % objects.length), 2200);
    return () => clearInterval(id);
  }, [reduce]);

  return (
    <figure className="w-full">
      <div className="relative aspect-[4/5] w-full overflow-hidden bg-ink text-paper sm:aspect-[5/4] lg:aspect-[4/5]">
        {objects.map((o, i) => {
          const isActive = i === active;
          return (
            <span
              key={o.text}
              className={`absolute whitespace-nowrap transition-colors duration-300 ${o.size} ${
                isActive ? "text-paper" : "text-paper/35"
              }`}
              style={{ left: o.x, top: o.y }}
            >
              {o.text}
              {isActive && (
                <motion.span
                  layoutId="scan-box"
                  aria-hidden
                  className="pointer-events-none absolute -inset-x-3 -inset-y-2 border-2 border-signal"
                  transition={{ type: "spring", stiffness: 260, damping: 28 }}
                >
                  <span className="absolute -left-[2px] -top-[1.3rem] bg-signal px-1.5 py-0.5 font-mono text-[11px] not-italic leading-none text-paper">
                    {o.label} {o.score.toFixed(2)}
                  </span>
                </motion.span>
              )}
            </span>
          );
        })}
        <div className="absolute inset-x-0 bottom-0 flex justify-between px-4 py-3 font-mono text-[11px] text-paper/50">
          <span>claim_0412.jpg</span>
          <span>
            {active + 1}/{objects.length} detections
          </span>
        </div>
      </div>
      <figcaption className="mt-3 max-w-sm text-sm text-muted">
        A few of the things my thesis system looks for when it reads a car insurance claim.
      </figcaption>
    </figure>
  );
}

export default function HeroSection() {
  return (
    <section className="mx-auto max-w-6xl px-5 pb-20 pt-28 sm:px-8 lg:pb-28 lg:pt-32">
      <div className="grid grid-cols-1 items-end gap-14 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-7">
          <h1 className="pt-8 text-[clamp(3.5rem,10vw,7.5rem)] font-bold leading-[0.9] tracking-[-0.04em] [font-stretch:85%]">
            <Detection label="person" score={0.97} delay={0.3} immediate>
              <span className="block">Ilyas</span>
              <span className="block">Abbas</span>
            </Detection>
          </h1>

          <p className="mt-10 max-w-[30ch] text-xl leading-snug sm:text-2xl">
            I teach machines to read photos, documents and video, then build the
            software that puts them to work.
          </p>

          <p className="mt-4 max-w-[52ch] text-base leading-relaxed text-muted">
            AI engineer in Algiers with a Master&apos;s in Computer Vision from USTHB.
            Equally at home in PyTorch and in Next.js.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
            <a
              href="#experience"
              className="bg-ink px-6 py-3.5 text-sm font-medium text-paper transition-transform hover:bg-signal active:translate-y-px"
            >
              See the work
            </a>
            <a
              href="mailto:ilyas.abbas.dev@gmail.com"
              className="text-sm font-medium underline decoration-signal decoration-2 underline-offset-[6px] hover:text-signal"
            >
              Write to me
            </a>
          </div>
        </div>

        <div className="lg:col-span-5">
          <ScanFrame />
        </div>
      </div>
    </section>
  );
}
