"use client";
import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const pipeline = [
  { verb: "Detect", what: "Vehicle damage and claim documents", tools: "YOLOv8 / v11" },
  { verb: "Read", what: "Text pulled from scanned claim paperwork", tools: "PaddleOCR, EasyOCR" },
  { verb: "Check the footage", what: "Cuts, reused frames and manipulated video", tools: "SIFT, ORB, RANSAC, LoFTR" },
  { verb: "Compare", what: "Does the written description match the photos?", tools: "CLIP, SigLIP" },
  { verb: "Parse", what: "Structure from French expert reports", tools: "LLM extraction" },
  { verb: "Decide", what: "Every signal fused into one risk severity score", tools: "Evidence Fusion Engine" },
];

type Job = {
  id: string;
  company: string;
  role: string;
  period: string;
  location?: string;
  bullets: string[];
  stack: string[];
};

const jobs: Job[] = [
  {
    id: "freelance",
    company: "Contract work, Canadian-Algerian client",
    role: "Software Developer",
    period: "2025 - now",
    bullets: [
      "Designing and developing a modern Algerian marketplace platform centered around user-to-user negotiation, connecting people looking to buy, sell, offer, or find services and opportunities.",
      "Designing and developing an AI-enhanced Algerian news platform that unifies coverage from diverse sources into a streamlined and engaging reading experience.",
    ],
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "FastAPI / Node.js", "PostgreSQL"],
  },
  {
    id: "sonatrach",
    company: "Sonatrach",
    role: "Software Engineering Intern",
    period: "Feb - May 2024",
    location: "Algiers",
    bullets: [
      "Built a full-stack internal web application with Django and Oracle DB to manage the lifecycle of corporate bank accounts.",
      "Implemented role-based access control (RBAC) and full CRUD functionality for secure and efficient data management.",
      "Automated generation of official bank documentation, reducing manual document preparation and streamlining financial processing.",
    ],
    stack: ["Django", "Oracle DB", "Python", "RBAC"],
  },
  {
    id: "camag",
    company: "Academy Camag Sport, Canada",
    role: "Web Developer",
    period: "2023",
    bullets: [
      "Built a responsive sports-club website using Next.js and TailwindCSS, including member registration, schedules, club information, and contact functionality.",
      "Integrated a digital registration system, replacing manual paperwork for member sign-ups.",
      "Centralized club news, schedules, and registrations in a single platform to improve access to information for members.",
    ],
    stack: ["Next.js", "Tailwind CSS", "React"],
  },
];

function JobRow({ job, open, onToggle }: { job: Job; open: boolean; onToggle: () => void }) {
  return (
    <li className="border-b border-ink/15">
      <button
        onClick={onToggle}
        aria-expanded={open}
        className="group grid w-full grid-cols-[1fr_auto] items-baseline gap-x-6 gap-y-1 py-6 text-left md:grid-cols-[9rem_1fr_14rem_auto]"
      >
        <span className="order-2 col-span-2 font-mono text-xs text-muted md:order-none md:col-span-1">
          {job.period}
        </span>
        <span className="text-2xl font-semibold tracking-tight transition-colors group-hover:text-signal md:text-3xl">
          {job.company}
        </span>
        <span className="order-3 col-span-2 text-sm text-muted md:order-none md:col-span-1">
          {job.role}
        </span>
        <span
          aria-hidden
          className={`font-mono text-xl transition-transform duration-300 ${open ? "rotate-45 text-signal" : ""}`}
        >
          +
        </span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.2, 0.8, 0.2, 1] }}
            className="overflow-hidden"
          >
            <div className="grid gap-6 pb-8 md:grid-cols-[9rem_1fr_14rem] md:gap-x-6">
              <div className="hidden md:block" />
              <ul className="max-w-[62ch] space-y-3 text-[15px] leading-relaxed">
                {job.bullets.map((b) => (
                  <li key={b} className="pl-5 -indent-5">
                    <span className="inline-block w-5 indent-0 text-signal">/</span>
                    {b}
                  </li>
                ))}
              </ul>
              <p className="font-mono text-xs leading-relaxed text-muted">
                {job.stack.join(", ")}
                {job.location && <span className="mt-2 block">{job.location}</span>}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </li>
  );
}

export default function ExperienceSection() {
  const [openId, setOpenId] = useState<string | null>("freelance");

  return (
    <section id="experience" className="border-t border-ink/15">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 lg:py-28">
        <h2 className="text-5xl font-bold tracking-[-0.03em] md:text-7xl">Work</h2>

        {/* Thesis: the headline project */}
        <article className="mt-14 grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="font-mono text-xs text-muted">Feb - Jun 2026</p>
            <h3 className="mt-3 text-3xl font-semibold leading-tight tracking-tight">
              Alliance Assurances
            </h3>
            <p className="mt-1 text-muted">Final Year Project Intern, Master&apos;s thesis</p>
          </div>
          <div className="lg:col-span-8">
            <p className="text-2xl leading-snug md:text-[1.75rem]">
              A multimodal AI system that flags suspicious automobile insurance claims by
              looking at the photos, the paperwork and the video all at once.
            </p>
            <p className="mt-5 max-w-[62ch] leading-relaxed text-muted">
              Designed and built end to end, from detection models to the scoring engine, and
              presented to an academic jury. Here is what happens to a claim on its way through:
            </p>
          </div>
        </article>

        <ol className="mt-12 grid grid-cols-1 border-l border-t border-ink/15 sm:grid-cols-2 lg:grid-cols-3">
          {pipeline.map((step, i) => (
            <motion.li
              key={step.verb}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.4, delay: (i % 3) * 0.08 }}
              className={`relative border-b border-r border-ink/15 p-6 ${
                i === pipeline.length - 1 ? "bg-ink text-paper" : ""
              }`}
            >
              <span className="font-mono text-xs text-signal">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h4 className="mt-6 text-2xl font-semibold tracking-tight">{step.verb}</h4>
              <p className={`mt-2 text-[15px] leading-snug ${i === pipeline.length - 1 ? "text-paper/75" : "text-muted"}`}>
                {step.what}
              </p>
              <p className="mt-6 font-mono text-xs">{step.tools}</p>
            </motion.li>
          ))}
        </ol>

        {/* Everything else */}
        <h3 className="mt-24 text-sm font-medium text-muted">Before and alongside the thesis</h3>
        <ul className="mt-2 border-t border-ink/15">
          {jobs.map((job) => (
            <JobRow
              key={job.id}
              job={job}
              open={openId === job.id}
              onToggle={() => setOpenId(openId === job.id ? null : job.id)}
            />
          ))}
        </ul>
      </div>
    </section>
  );
}
