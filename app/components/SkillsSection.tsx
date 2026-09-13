"use client";
import React from "react";
import { Cpu, Eye, Code2, Database, Terminal, Server, ShieldCheck, Box } from "lucide-react";

type SkillCategory = {
  title: string;
  description: string;
  icon: React.ElementType;
  color: string;
  skills: { name: string; tag?: string }[];
};

const skillCategories: SkillCategory[] = [
  {
    title: "AI & Computer Vision",
    description: "Deep learning models, object detection, OCR, & vision-language architectures.",
    icon: Eye,
    color: "text-indigo-400 border-indigo-500/20 bg-indigo-500/10",
    skills: [
      { name: "PyTorch", tag: "AI/ML" },
      { name: "TensorFlow", tag: "AI/ML" },
      { name: "Scikit-learn", tag: "AI/ML" },
      { name: "OpenCV", tag: "Computer Vision" },
      { name: "YOLO (v8/v11)", tag: "Object Detection" },
      { name: "CLIP / SigLIP", tag: "Vision-Language" },
      { name: "PaddleOCR / EasyOCR", tag: "OCR" },
      { name: "SIFT / LoFTR / RANSAC", tag: "Feature Matching" },
    ]
  },
  {
    title: "Web & Software Development",
    description: "Full-stack web application development, backend frameworks, & UI design.",
    icon: Code2,
    color: "text-cyan-400 border-cyan-500/20 bg-cyan-500/10",
    skills: [
      { name: "Django", tag: "Backend" },
      { name: "Next.js", tag: "Full-Stack" },
      { name: "React", tag: "Frontend" },
      { name: "Node.js", tag: "Backend" },
      { name: "Laravel", tag: "Backend" },
      { name: "FastAPI", tag: "Async APIs" },
      { name: "Tailwind CSS", tag: "Styling" },
      { name: "shadcn", tag: "UI Components" },
    ]
  },
  {
    title: "Programming & Databases",
    description: "Core programming languages and enterprise database management systems.",
    icon: Database,
    color: "text-emerald-400 border-emerald-500/20 bg-emerald-500/10",
    skills: [
      { name: "Python", tag: "Primary" },
      { name: "C", tag: "Systems" },
      { name: "JavaScript / TypeScript", tag: "Web" },
      { name: "PHP", tag: "Web" },
      { name: "SQL", tag: "Database" },
      { name: "Oracle DB", tag: "Enterprise DB" },
      { name: "PostgreSQL", tag: "Relational DB" },
      { name: "MySQL / MongoDB", tag: "Databases" },
    ]
  },
  {
    title: "Systems, Networking & Tools",
    description: "Linux environment, networking protocols, security fundamentals, containerization & VCS.",
    icon: Terminal,
    color: "text-purple-400 border-purple-500/20 bg-purple-500/10",
    skills: [
      { name: "Linux", tag: "OS" },
      { name: "TCP/IP", tag: "Networking" },
      { name: "Network Security", tag: "Fundamentals" },
      { name: "Git", tag: "VCS" },
      { name: "GitHub", tag: "VCS" },
      { name: "Docker", tag: "DevOps" },
    ]
  }
];

export default function SkillsSection() {
  return (
    <section id="skills" className="py-20 relative bg-slate-950/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col items-start mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-cyan-500/10 border border-cyan-500/20 text-xs font-semibold text-cyan-400 mb-3">
            <Cpu className="w-3.5 h-3.5" />
            <span>Technical Capabilities</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
            Skills & Technologies
          </h2>
          <p className="text-slate-400 text-sm sm:text-base mt-2 max-w-2xl">
            A comprehensive overview of artificial intelligence frameworks, web stacks, database engines, and software engineering tooling.
          </p>
        </div>

        {/* Skill Category Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {skillCategories.map((category) => {
            const Icon = category.icon;
            return (
              <div key={category.title} className="glass-card p-6 sm:p-8 rounded-2xl flex flex-col justify-between">
                <div>
                  {/* Category Header */}
                  <div className="flex items-center gap-3 mb-3">
                    <div className={`w-10 h-10 rounded-xl border flex items-center justify-center ${category.color}`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-white tracking-tight">{category.title}</h3>
                      <p className="text-slate-400 text-xs">{category.description}</p>
                    </div>
                  </div>

                  {/* Skills Grid / Pills */}
                  <div className="flex flex-wrap gap-2.5 pt-4 border-t border-slate-800/80">
                    {category.skills.map((skill) => (
                      <div
                        key={skill.name}
                        className="group flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-900/90 border border-slate-800 hover:border-indigo-500/40 hover:bg-slate-800/80 transition-all"
                      >
                        <span className="text-xs font-medium text-slate-200 group-hover:text-white">
                          {skill.name}
                        </span>
                        {skill.tag && (
                          <span className="text-[10px] font-semibold text-slate-400 bg-slate-800 px-1.5 py-0.5 rounded group-hover:text-indigo-300">
                            {skill.tag}
                          </span>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
