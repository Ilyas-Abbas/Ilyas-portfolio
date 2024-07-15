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
    <div className="water min-h-screen flex justify-center bg-[url('/water.jpg')] flex-col lg:flex-row">
      <motion.div
        animate={{}}
        transition={{ ease: "easeOut", duration: 2 }}
        initial={{ opacity: 0 }}
        whileInView={{ y: 100, opacity: 1 }}
      >
        <Project src="/compte_bancaire.png" />
        <Project src="/compte_bancaire.png" />
        <Project src="/compte_bancaire.png" />
      </motion.div>
    </div>
  );
};

export default Water;
