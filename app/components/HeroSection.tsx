"use client";
import React from "react";
import { ArrowRight, MapPin, Mail, Eye, Code, ShieldCheck, Terminal } from "lucide-react";

// Inline GitHub SVG Icon for guaranteed compatibility
const GithubIcon = ({ className = "w-4 h-4" }: { className?: string }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24">
    <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
  </svg>
);

export default function HeroSection() {
  return (
    <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-32 overflow-hidden">
      {/* Background glow and subtle mesh pattern */}
      <div className="absolute inset-0 bg-hero-glow pointer-events-none" />
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-full max-w-7xl h-96 bg-indigo-600/5 blur-3xl rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Main Hero Text (Cols 1-7) */}
          <div className="lg:col-span-7 flex flex-col items-start space-y-6">
            
            {/* Availability Badge */}
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-slate-900/80 border border-slate-800 text-xs font-medium text-slate-300 backdrop-blur-md shadow-sm">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>Available for AI, Image Processing &amp; Software Projects</span>
            </div>

            {/* Main Headline */}
            <div className="space-y-2">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-[1.15]">
                Ilyas Abbas
              </h1>
              <p className="text-xl sm:text-2xl font-semibold text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-cyan-400 to-indigo-300">
                AI Engineer | Image Processing &amp; Software Development
              </p>
            </div>

            {/* Direct Bio Summary */}
            <p className="text-slate-300 text-base sm:text-lg leading-relaxed max-w-2xl font-normal">
              Master&apos;s candidate in Computer Vision at USTHB. I design and build end-to-end multimodal AI pipelines, vision-language systems (YOLOv8/v11, CLIP, OCR), and full-stack software applications using Next.js, Django, and FastAPI.
            </p>

            {/* Quick Location & Link Badges */}
            <div className="flex flex-wrap items-center gap-4 text-xs font-medium text-slate-400 pt-1">
              <span className="flex items-center gap-1.5 bg-slate-900/50 px-3 py-1.5 rounded-md border border-slate-800/60">
                <MapPin className="w-3.5 h-3.5 text-indigo-400" />
                Algiers, Algeria
              </span>
              <a
                href="mailto:ilyas.abbas.dev@gmail.com"
                className="flex items-center gap-1.5 bg-slate-900/50 px-3 py-1.5 rounded-md border border-slate-800/60 hover:text-indigo-300 hover:border-slate-700 transition-colors"
              >
                <Mail className="w-3.5 h-3.5 text-cyan-400" />
                ilyas.abbas.dev@gmail.com
              </a>
              <a
                href="https://github.com/Ilyas-Abbas"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 bg-slate-900/50 px-3 py-1.5 rounded-md border border-slate-800/60 hover:text-white hover:border-slate-700 transition-colors"
              >
                <GithubIcon className="w-3.5 h-3.5 text-slate-300" />
                github.com/Ilyas-Abbas
              </a>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-4">
              <a
                href="#experience"
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-500 rounded-xl shadow-lg shadow-indigo-600/25 transition-all duration-200"
              >
                View Experience
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-slate-200 bg-slate-900 hover:bg-slate-800 rounded-xl border border-slate-800 hover:border-slate-700 transition-all duration-200"
              >
                Get in Touch
              </a>
            </div>

          </div>

          {/* Key Specs Card Grid (Cols 8-12) */}
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
            
            {/* Card 1: Multimodal AI */}
            <div className="glass-card-interactive p-5 rounded-2xl flex flex-col justify-between space-y-4">
              <div className="w-10 h-10 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400">
                <Eye className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-white font-semibold text-base mb-1">Computer Vision</h3>
                <p className="text-slate-400 text-xs leading-relaxed">
                  YOLOv8/v11, PaddleOCR/EasyOCR, SIFT/LoFTR video continuity &amp; CLIP/SigLIP checks.
                </p>
              </div>
            </div>

            {/* Card 2: Full-Stack Web */}
            <div className="glass-card-interactive p-5 rounded-2xl flex flex-col justify-between space-y-4">
              <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400">
                <Code className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-white font-semibold text-base mb-1">Software Dev</h3>
                <p className="text-slate-400 text-xs leading-relaxed">
                  Next.js, Django, FastAPI, React, Laravel, Node.js, Oracle DB, PostgreSQL.
                </p>
              </div>
            </div>

            {/* Card 3: Research & Industry */}
            <div className="glass-card-interactive p-5 rounded-2xl flex flex-col justify-between space-y-4">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-white font-semibold text-base mb-1">Alliance Assurances</h3>
                <p className="text-slate-400 text-xs leading-relaxed">
                  Master thesis: Multimodal AI system for automobile insurance fraud detection.
                </p>
              </div>
            </div>

            {/* Card 4: Education */}
            <div className="glass-card-interactive p-5 rounded-2xl flex flex-col justify-between space-y-4">
              <div className="w-10 h-10 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400">
                <Terminal className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-white font-semibold text-base mb-1">USTHB Algiers</h3>
                <p className="text-slate-400 text-xs leading-relaxed">
                  Master&apos;s in Computer Vision (2024–2026) &amp; Bachelor&apos;s in IS &amp; Software Eng.
                </p>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}

