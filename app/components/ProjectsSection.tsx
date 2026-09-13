"use client";
import React, { useState } from "react";
import Image from "next/image";
import { Code2, ExternalLink, ShieldCheck, Tag, Sparkles, Eye, Layers } from "lucide-react";

type ProjectCategory = "All" | "AI & Computer Vision" | "Full-Stack Web" | "Freelance";

type ProjectItem = {
  id: string;
  title: string;
  category: ProjectCategory[];
  company: string;
  description: string;
  features: string[];
  tech: string[];
  imageSrc: string;
  liveUrl?: string;
  isFeatured?: boolean;
};

const projects: ProjectItem[] = [
  {
    id: "fraud-detection",
    title: "Multimodal AI Insurance Fraud Detection System",
    category: ["All", "AI & Computer Vision"],
    company: "Alliance Assurances (Master's Thesis)",
    description: "Designed and built an end-to-end multimodal AI system for automobile insurance claim fraud detection, combining object detection, OCR, video continuity analysis, and vision-language consistency checks.",
    features: [
      "Vehicle damage & document detection via YOLOv8/v11",
      "Text extraction from claim documents via PaddleOCR / EasyOCR",
      "Video manipulation & continuity checks via SIFT, ORB, RANSAC & LoFTR",
      "Vision-language description matching via CLIP / SigLIP",
      "LLM extraction for French expert reports & Evidence Fusion Engine severity scoring"
    ],
    tech: ["YOLOv8/v11", "CLIP / SigLIP", "PaddleOCR", "SIFT / LoFTR", "PyTorch", "Python", "LLMs"],
    imageSrc: "/binding-dark.webp",
    isFeatured: true
  },
  {
    id: "marketplace",
    title: "Modern Algerian Marketplace Platform",
    category: ["All", "Full-Stack Web", "Freelance"],
    company: "Canadian-Algerian Client Contract",
    description: "Designing and developing a modern Algerian marketplace platform centered around user-to-user negotiation, connecting users buying, selling, offering, or searching for services.",
    features: [
      "User-to-user real-time negotiation and transaction workflow",
      "Categorized listings for goods, services, and local opportunities",
      "Responsive glassmorphic UI built for seamless mobile & web access"
    ],
    tech: ["Next.js", "React", "TypeScript", "Tailwind CSS", "FastAPI / Node.js", "PostgreSQL"],
    imageSrc: "/camag_sport.webp",
    isFeatured: true
  },
  {
    id: "news-platform",
    title: "AI-Enhanced Algerian News Platform",
    category: ["All", "AI & Computer Vision", "Full-Stack Web", "Freelance"],
    company: "Canadian-Algerian Client Contract",
    description: "AI-enhanced Algerian news platform that aggregates and unifies multi-source coverage into a streamlined, high-performance reading environment.",
    features: [
      "Multi-source news aggregation and topic categorizations",
      "AI text summarization and content optimization",
      "Fast rendering and reader-focused UI"
    ],
    tech: ["Next.js", "Python", "FastAPI", "Tailwind CSS", "PostgreSQL", "AI Processing"],
    imageSrc: "/compte_bancaire.webp",
    isFeatured: true
  },
  {
    id: "sonatrach-gcb",
    title: "GCB Corporate Bank Account Lifecycle Platform",
    category: ["All", "Full-Stack Web"],
    company: "Sonatrach Internship",
    description: "Full-stack internal web application built for Sonatrach to streamline and manage corporate bank account lifecycles with enterprise security and automated reporting.",
    features: [
      "Role-Based Access Control (RBAC) and full CRUD management",
      "Integration with Oracle DB for secure transaction history",
      "Automated official bank documentation generation, reducing manual paperwork"
    ],
    tech: ["Django", "Oracle DB", "Python", "RBAC", "Document Automation"],
    imageSrc: "/compte_bancaire.webp"
  },
  {
    id: "camag-sport",
    title: "Camag Sport Digital Platform",
    category: ["All", "Full-Stack Web"],
    company: "Camag Sport (Canada)",
    description: "Responsive sports-club website with digital member registration, event schedules, club information, and centralized administration.",
    features: [
      "Integrated digital member sign-up system replacing paper forms",
      "Centralized schedule and news portal for club members",
      "Optimized performance and mobile responsiveness"
    ],
    tech: ["Next.js", "Tailwind CSS", "React", "JavaScript"],
    imageSrc: "/camag_sport.webp",
    liveUrl: "https://camagsport.com/"
  }
];

export default function ProjectsSection() {
  const [activeTab, setActiveTab] = useState<ProjectCategory>("All");

  const categories: ProjectCategory[] = ["All", "AI & Computer Vision", "Full-Stack Web", "Freelance"];

  const filteredProjects = projects.filter((p) => p.category.includes(activeTab));

  return (
    <section id="projects" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-indigo-500/10 border border-indigo-500/20 text-xs font-semibold text-indigo-400 mb-3">
              <Code2 className="w-3.5 h-3.5" />
              <span>Selected Portfolio Works</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
              Featured Projects
            </h2>
            <p className="text-slate-400 text-sm sm:text-base mt-2 max-w-xl">
              Systems spanning computer vision pipelines, AI news platforms, enterprise bank software, and marketplace platforms.
            </p>
          </div>

          {/* Filter Tabs */}
          <div className="flex flex-wrap gap-2 bg-slate-900/80 p-1.5 rounded-xl border border-slate-800 backdrop-blur-md">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveTab(cat)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all duration-200 ${
                  activeTab === cat
                    ? "bg-indigo-600 text-white shadow-md shadow-indigo-600/20"
                    : "text-slate-400 hover:text-slate-200 hover:bg-slate-800/60"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="glass-card-interactive rounded-2xl overflow-hidden flex flex-col justify-between group"
            >
              <div>
                {/* Card Top Banner / Company Badge */}
                <div className="p-6 pb-4 border-b border-slate-800/80 flex items-start justify-between gap-3">
                  <div>
                    <span className="text-[11px] font-semibold text-indigo-400 bg-indigo-500/10 px-2.5 py-1 rounded-md border border-indigo-500/20 inline-block mb-2">
                      {project.company}
                    </span>
                    <h3 className="text-lg font-bold text-white group-hover:text-indigo-300 transition-colors leading-snug">
                      {project.title}
                    </h3>
                  </div>
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 rounded-lg bg-slate-800/80 text-slate-300 hover:text-white hover:bg-indigo-600 transition-all shrink-0 border border-slate-700/60"
                      title="Visit Live Site"
                    >
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  )}
                </div>

                {/* Body Content */}
                <div className="p-6 space-y-4">
                  <p className="text-slate-300 text-xs leading-relaxed">
                    {project.description}
                  </p>

                  {/* Bullet features */}
                  <div className="space-y-1.5 pt-2">
                    {project.features.map((feat, idx) => (
                      <div key={idx} className="flex items-start gap-2 text-[12px] text-slate-400">
                        <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 mt-1.5 shrink-0" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Card Footer Tech Tags */}
              <div className="p-6 pt-0">
                <div className="flex flex-wrap gap-1.5 pt-4 border-t border-slate-800/80">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="px-2 py-0.5 rounded text-[11px] font-medium bg-slate-800/90 text-slate-300 border border-slate-700/50"
                    >
                      {t}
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
