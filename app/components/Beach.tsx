"use client";
// components/Beach.tsx
import { motion, useAnimation } from "framer-motion";
import { useEffect } from "react";

const Beach = () => {
  const controls = useAnimation();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        controls.start({ y: -500 });
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [controls]);

  return (
    <div className="beach bg-[url('/beach.jpg')] bg-cover bg-center min-h-screen flex justify-center items-center">
      <motion.div
        initial={{ y: -430 }}
        animate={{ y: -250 }}
        transition={{ ease: "easeOut", duration: 2 }}
      >
        <h1>EVERY PROJECT AN EXPERIENCE</h1>
      </motion.div>
    </div>
  );
};

export default Beach;
