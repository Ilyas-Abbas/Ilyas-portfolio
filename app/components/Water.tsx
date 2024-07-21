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
    <div className="bg-primary min-h-screen flex items-center flex-col rounded-b-2xl">
      <Project
        src="/camag_sport.png"
        project_name="Camag sport"
        dommaine="sport club"
      />
      <Project
        src="/compte_bancaire.png"
        project_name="GCB SONATRACH"
        dommaine="sport club"
      />
      <Project
        src="/compte_bancaire.png"
        project_name="GCB SONATRACH"
        dommaine="sport club"
      />
    </div>
  );
};

export default Water;
