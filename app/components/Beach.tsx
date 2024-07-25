"use client";
// components/Beach.tsx
import { motion, useAnimation } from "framer-motion";
import { useEffect } from "react";
import HeroDescription from "./HeroDescription";

const BigTextVariant = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

const Beach = () => {
  return (
    <motion.div className="beach min-h-screen">
      <motion.h1
        variants={BigTextVariant}
        initial="initial"
        animate="animate"
        className="lg:text-8xl font-semibold flex justify-center m-1 ml-6 lg:m-16"
      >
        ILYAS ABBAS
      </motion.h1>
      <HeroDescription />
    </motion.div>
  );
};

export default Beach;
