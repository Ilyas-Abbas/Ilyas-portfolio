"use client";
import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const pipeline = [
  { verb: "Detect", what: "Vehicle damage, make and colour", tools: "YOLOv8 / v11" },
  { verb: "Read", what: "Licence plates and VINs", tools: "PaddleOCR, EasyOCR" },
  { verb: "Check the footage", what: "Cut or reused footage", tools: "SIFT, ORB, LoFTR, RANSAC" },
  { verb: "Parse", what: "Damage facts pulled from French expert reports", tools: "LLM extraction" },
  { verb: "Verify", what: "Each fact checked against the claim photos: 89.3% accuracy on a human-verified test set", tools: "Vision-language models, SigLIP" },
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
  links?: { label: string; href: string }[];
};

const jobs: Job[] = [
  {
    id: "freelance",
    company: "Contract work, Canadian-Algerian client",
    role: "Full-Stack Developer",
    period: "Aug 2025 - now",
    location: "Remote",
    bullets: [
      "123 Bledna: an Algerian news portal for readers at home and abroad, with news by category, daily newspaper covers, events, videos and a directory of public services. Available in Arabic, French and English.",
      "Its AI-enhanced news feed unifies coverage from many Algerian sources into short, readable summaries, alongside events, curated videos and a community forum.",
      "SAWEM: designing and developing a modern Algerian marketplace platform centered around user-to-user negotiation, connecting people looking to buy, sell, offer, or find services and opportunities.",
    ],
    stack: ["Laravel 12", "React 19", "TypeScript", "Inertia SSR", "PostgreSQL", "Meilisearch", "Railway"],
    links: [
      { label: "123bledna.com", href: "https://123bledna.com" },
      { label: "SAWEM preview", href: "https://web-production-ea243.up.railway.app" },
    ],
  },
  {
    id: "sonatrach",
    company: "Sonatrach",
    role: "Software Engineering Intern",
    period: "Feb - May 2024",
    location: "Algiers",
    bullets: [
      "Built an internal Django + Oracle web app managing the full lifecycle of corporate bank accounts (opening, update, closure) through a multi-step validation workflow.",
      "Role-based access for five roles.",
      "Automatic PDF generation of official bank requests with ReportLab, replacing manual preparation.",
    ],
    stack: ["Django", "Oracle DB", "Python", "ReportLab"],
  },
  {
    id: "camag",
    company: "Academy Camag Sport, Canada",
    role: "Web Developer",
    period: "2023 - now",
    location: "Montréal, remote",
    bullets: [
      "Built the website of a Montréal soccer, boxing and karate academy for children, teens and adults, with a page per sport, coaches, facilities, gallery, announcements and the Saturday schedule.",
      "Online registration with email confirmation, replacing paper sign-up forms.",
    ],
    stack: ["Next.js", "Tailwind CSS", "React"],
    links: [{ label: "camagsport.com", href: "https://camagsport.com" }],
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
                {job.links?.map((l) => (
                  <a
                    key={l.href}
                    href={l.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 block text-ink underline decoration-signal underline-offset-4 hover:text-signal"
                  >
                    {l.label} ↗
                  </a>
                ))}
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
            <p className="mt-1 text-muted">AI Engineer Intern, Master&apos;s thesis</p>
          </div>
          <div className="lg:col-span-8">
            <p className="text-2xl leading-snug md:text-[1.75rem]">
              A multimodal AI system that flags suspicious automobile insurance claims by
              looking at the photos, the paperwork and the video all at once.
            </p>
            <p className="mt-5 max-w-[62ch] leading-relaxed text-muted">
              Built on 5,148 real expert assessments and 40,000+ claim photos, with a
              1,246-sample verified dataset I assembled to train and benchmark the verifier.
              Delivered as a full product: FastAPI + PostgreSQL backend, a Next.js reviewer
              dashboard with a risk-ranked queue, and a Flutter app for field experts. Here is
              what happens to a claim on its way through:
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
