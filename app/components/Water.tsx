"use client";
import { motion, useAnimation } from "framer-motion";
import { useEffect } from "react";
import Project from "./Project";

const Water = () => {
  const controls = useAnimation();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 600) {
        controls.start({ opacity: 1 });
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [controls]);

  return (
    <div className="water bg-primary text-neutral min-h-screen flex items-center flex-col ">
      <h2 className="mt-12 mb-8">SELECTED PROJECTS</h2>
      <p className="mb-24 mx-6">
        Featured projects demonstrating expertise in computer vision, AI systems, and full-stack web development.
      </p>
      <Project
        src="/camag_sport.webp"
        project_name="Camag Sport"
        dommaine="Responsive sports-club website with member registration, schedules, and contact functionality. Built with Next.js and TailwindCSS."
        showVisitButton={true}
        visitUrl="https://camagsport.com/"
      />
      <Project
        src="/compte_bancaire.webp"
        project_name="GCB SONATRACH"
        dommaine="Full-stack internal web application for corporate bank account lifecycle management with Django and Oracle DB, featuring RBAC and automated documentation generation."
        showVisitButton={false}
      />
      <Project
        src="/binding-dark.webp"
        project_name="Fraud Detection System"
        dommaine="Multimodal AI system for automobile insurance fraud detection using YOLO, OCR, vision-language models, and LLM-based information extraction."
        showVisitButton={false}
      />
    </div>
  );
};

export default Water;
