"use client";
// components/Water.tsx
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
        Featured client projects that have been meticulously crafted with
        passion and purpose over the years.
      </p>
      <Project
        src="/camag_sport.webp"
        project_name="Camag sport"
        dommaine="a web site for the sports club camag sport based on montereal."
      />
      <Project
        src="/compte_bancaire.webp"
        project_name="GCB SONATRACH"
        dommaine="web application for bank account management for SONATRACH."
      />
      <Project
        src="/compte_bancaire.webp"
        project_name="GCB SONATRACH"
        dommaine="web application for bank account management for SONATRACH."
      />
    </div>
  );
};

export default Water;
