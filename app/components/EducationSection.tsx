"use client";
import React from "react";
import { GraduationCap, Calendar, MapPin, Globe, Award, BookOpen } from "lucide-react";

export default function EducationSection() {
  const education = [
    {
      degree: "Master's in Computer Vision",
      institution: "Université des Sciences et de la Technologie Houari-Boumédiène (USTHB)",
      period: "2024 – 2026",
      location: "Algiers, Algeria",
      details: "Advanced curriculum in deep learning, image processing, object detection, pattern recognition, and vision-language systems. Master thesis on multimodal insurance fraud detection."
    },
    {
      degree: "Bachelor's in Information Systems & Software Engineering",
      institution: "Université des Sciences et de la Technologie Houari-Boumédiène (USTHB)",
      period: "2021 – 2024",
      location: "Algiers, Algeria",
      details: "Core software engineering fundamentals, algorithm design, relational database systems, web architecture, and computer network administration."
    }
  ];

  const languages = [
    { name: "Arabic", level: "Native", code: "AR" },
    { name: "English", level: "Fluent / Professional", code: "EN" },
    { name: "French", level: "Professional", code: "FR" },
  ];

  return (
    <section id="education" className="py-20 relative bg-slate-950/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Academic Education (Cols 1-7) */}
          <div className="lg:col-span-7 space-y-8">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-indigo-500/10 border border-indigo-500/20 text-xs font-semibold text-indigo-400 mb-3">
                <GraduationCap className="w-3.5 h-3.5" />
                <span>Academic Degrees</span>
              </div>
              <h2 className="text-3xl font-bold text-white tracking-tight">
                Education
              </h2>
              <p className="text-slate-400 text-sm mt-1">
                Higher academic degree background from USTHB in Algiers.
              </p>
            </div>

            <div className="space-y-6">
              {education.map((edu) => (
                <div key={edu.degree} className="glass-card-interactive p-6 rounded-2xl">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800/80 pb-3 mb-3">
                    <div>
                      <h3 className="text-lg font-bold text-white">{edu.degree}</h3>
                      <p className="text-indigo-400 text-xs font-medium">{edu.institution}</p>
                    </div>
                    <div className="flex items-center gap-3 text-xs text-slate-400">
                      <span className="flex items-center gap-1 bg-slate-800 px-2.5 py-1 rounded-md border border-slate-700/50">
                        <Calendar className="w-3.5 h-3.5 text-indigo-400" />
                        {edu.period}
                      </span>
                    </div>
                  </div>
                  <p className="text-slate-300 text-xs leading-relaxed">
                    {edu.details}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Languages & Quick Info (Cols 8-12) */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-cyan-500/10 border border-cyan-500/20 text-xs font-semibold text-cyan-400 mb-3">
                <Globe className="w-3.5 h-3.5" />
                <span>Multilingual Proficiency</span>
              </div>
              <h2 className="text-3xl font-bold text-white tracking-tight">
                Languages
              </h2>
              <p className="text-slate-400 text-sm mt-1">
                Communication capabilities for global & regional collaboration.
              </p>
            </div>

            <div className="glass-card p-6 rounded-2xl space-y-4">
              {languages.map((lang) => (
                <div
                  key={lang.name}
                  className="flex items-center justify-between p-3.5 rounded-xl bg-slate-900/80 border border-slate-800"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-indigo-600/10 border border-indigo-500/30 flex items-center justify-center text-indigo-400 text-xs font-bold">
                      {lang.code}
                    </div>
                    <span className="font-semibold text-white text-sm">{lang.name}</span>
                  </div>
                  <span className="text-xs font-medium text-indigo-300 bg-indigo-500/10 px-2.5 py-1 rounded-md border border-indigo-500/20">
                    {lang.level}
                  </span>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
