"use client";
import React from "react";
import { Briefcase, Calendar, MapPin, ExternalLink, CheckCircle2, ChevronRight, Layers } from "lucide-react";

type ExperienceItem = {
  id: string;
  company: string;
  role: string;
  period: string;
  location?: string;
  subtitle?: string;
  bullets: string[];
  skills: string[];
  highlightBadge?: string;
};

const experiences: ExperienceItem[] = [
  {
    id: "alliance",
    company: "Alliance Assurances",
    role: "Final Year Project Intern",
    period: "Feb 2026 – Jun 2026",
    subtitle: "Master's thesis: Multimodal AI System for Automobile Insurance Fraud Detection",
    highlightBadge: "Master's Thesis",
    bullets: [
      "Designed and built an end-to-end fraud detection pipeline for automobile insurance claims, combining object detection, OCR, and vision-language models.",
      "Applied YOLOv8/v11 for vehicle damage and document detection, and PaddleOCR/EasyOCR for text extraction from claim documents.",
      "Developed video continuity checks using SIFT, ORB, RANSAC, and LoFTR to identify potential manipulation and reused footage.",
      "Developed vision-language consistency checks using CLIP/SigLIP to compare claim descriptions against submitted images.",
      "Built an LLM-based extraction module to structure information from French-language expert reports.",
      "Developed an Evidence Fusion Engine to combine multiple fraud indicators into a unified risk severity score, and presented the system to an academic jury."
    ],
    skills: ["YOLOv8/v11", "CLIP / SigLIP", "PaddleOCR / EasyOCR", "SIFT / ORB / LoFTR", "LLM Extraction", "Evidence Fusion Engine", "PyTorch", "Python"]
  },
  {
    id: "sonatrach",
    company: "Sonatrach",
    role: "Software Engineering Intern",
    period: "Feb 2024 – May 2024",
    location: "Algiers, Algeria",
    bullets: [
      "Built a full-stack internal web application with Django and Oracle DB to manage the lifecycle of corporate bank accounts.",
      "Implemented role-based access control (RBAC) and full CRUD functionality for secure and efficient data management.",
      "Automated generation of official bank documentation, reducing manual document preparation and streamlining financial processing."
    ],
    skills: ["Django", "Oracle DB", "Python", "Full-Stack Web", "RBAC", "Document Automation"]
  },
  {
    id: "camag",
    company: "Academy Camag Sport – Canada",
    role: "Web Developer",
    period: "2023",
    bullets: [
      "Built a responsive sports-club website using Next.js and TailwindCSS, including member registration, schedules, club information, and contact functionality.",
      "Integrated a digital registration system, replacing manual paperwork for member sign-ups.",
      "Centralized club news, schedules, and registrations in a single platform to improve access to information for members."
    ],
    skills: ["Next.js", "Tailwind CSS", "React", "JavaScript", "Digital Registration"]
  },
  {
    id: "freelance",
    company: "Contract work for a Canadian-Algerian client",
    role: "Software Developer",
    period: "2025 – Present",
    highlightBadge: "Client Contract",
    bullets: [
      "Designing and developing a modern Algerian marketplace platform centered around user-to-user negotiation, connecting people looking to buy, sell, offer, or find services and opportunities.",
      "Designing and developing an AI-enhanced Algerian news platform that unifies coverage from diverse sources into a streamlined and engaging reading experience."
    ],
    skills: ["Next.js", "React", "TypeScript", "Tailwind CSS", "FastAPI / Node.js", "PostgreSQL", "AI Processing"]
  }
];

export default function ExperienceSection() {
  return (
    <section id="experience" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col items-start mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-indigo-500/10 border border-indigo-500/20 text-xs font-semibold text-indigo-400 mb-3">
            <Briefcase className="w-3.5 h-3.5" />
            <span>Professional Work & Thesis</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
            Work Experience & Research
          </h2>
          <p className="text-slate-400 text-sm sm:text-base mt-2 max-w-2xl">
            Practical experience engineering computer vision pipelines, full-stack enterprise web tools, and production-ready applications.
          </p>
        </div>

        {/* Timeline List */}
        <div className="space-y-8 relative before:absolute before:inset-0 before:left-3 sm:before:left-6 before:w-0.5 before:bg-slate-800/80">
          {experiences.map((exp) => (
            <div key={exp.id} className="relative pl-8 sm:pl-14 group">
              
              {/* Timeline Node Dot */}
              <div className="absolute left-0 sm:left-3 top-1.5 -translate-x-1/2 w-6 h-6 rounded-full bg-slate-900 border-2 border-indigo-500/60 group-hover:border-indigo-400 group-hover:scale-110 transition-all flex items-center justify-center">
                <div className="w-2 h-2 rounded-full bg-indigo-400" />
              </div>

              {/* Glass Card Container */}
              <div className="glass-card-interactive p-6 sm:p-8 rounded-2xl">
                
                {/* Header Row */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800/80 pb-4 mb-4">
                  <div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <h3 className="text-xl font-bold text-white tracking-tight">{exp.company}</h3>
                      {exp.highlightBadge && (
                        <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                          {exp.highlightBadge}
                        </span>
                      )}
                    </div>
                    <p className="text-indigo-400 font-medium text-sm mt-0.5">{exp.role}</p>
                    {exp.subtitle && (
                      <p className="text-slate-300 text-xs font-medium mt-1 italic">{exp.subtitle}</p>
                    )}
                  </div>

                  <div className="flex flex-col sm:items-end gap-1 text-xs text-slate-400 font-medium">
                    <span className="flex items-center gap-1.5 bg-slate-800/50 px-2.5 py-1 rounded-md border border-slate-700/50">
                      <Calendar className="w-3.5 h-3.5 text-indigo-400" />
                      {exp.period}
                    </span>
                    {exp.location && (
                      <span className="flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5 text-slate-500" />
                        {exp.location}
                      </span>
                    )}
                  </div>
                </div>

                {/* Bullet Points */}
                <ul className="space-y-2.5 mb-6">
                  {exp.bullets.map((bullet, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-slate-300 text-sm leading-relaxed">
                      <ChevronRight className="w-4 h-4 text-indigo-400 shrink-0 mt-0.5" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                {/* Tech Pills */}
                <div className="flex flex-wrap gap-2 pt-2 border-t border-slate-800/60">
                  {exp.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-2.5 py-1 rounded-md text-xs font-medium bg-slate-800/80 text-slate-300 border border-slate-700/60"
                    >
                      {skill}
                    </span>
                  ))}
                </div>

              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
