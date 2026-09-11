"use client";
import React from "react";
import { motion } from "framer-motion";

const TextReveal = ({ children }: { children: React.ReactNode }) => {
  return (
    <span className="relative overflow-hidden inline-block">
      <motion.span
        initial={{ y: "100%" }}
        animate={{ y: "0%" }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="absolute inset-0 bg-gradient-to-b from-transparent via-neutral to-neutral"
      />
      <motion.span
        initial={{ y: "100%" }}
        animate={{ y: "0%" }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="inline-block"
      >
        {children}
      </motion.span>
    </span>
  );
};

export default function HeroContact() {
  const title = "LETS BUILD INTELLIGENT SOLUTIONS TOGETHER";
  const paragraph =
    "I am always excited to take on new challenges and collaborate with " +
    "clients to bring their visions to life. If you're looking for a " +
    "reliable, skilled, and passionate computer vision engineer and AI developer, feel free to reach out. " +
    "Let's create something amazing together!";

  return (
    <motion.div
      className="min-h-full md:mt-20"
      initial="hidden"
      animate="visible"
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: 0.05,
          },
        },
      }}
    >
      <h1 className="mx-6 text-4xl lg:font-bold lg:text-7xl lg:w-7/12 lg:mx-32 flex flex-wrap">
        {title.split(" ").map((word, index) => (
          <TextReveal key={index}>{word}&nbsp;</TextReveal>
        ))}
      </h1>
      <div className="mx-6 lg:w-2/5 lg:mx-32 pt-6 pb-4 md:py-8 flex flex-wrap">
        {paragraph.split(" ").map((word, index) => (
          <TextReveal key={index}>{word}&nbsp;</TextReveal>
        ))}
      </div>
      <motion.div
        className="divider divider-primary w-10/12 mx-auto"
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 1, delay: 1 }}
      />
    </motion.div>
  );
}
