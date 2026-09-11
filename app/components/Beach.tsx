"use client";
// components/Beach.tsx
import { motion, useAnimation } from "framer-motion";
import { useEffect } from "react";
import HeroDescription from "./HeroDescription";

const BigTextVariant = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

const subTitleVariant = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut", delay: 0.2 } },
};

const Beach = () => {
  return (
    <motion.div className="beach min-h-screen">
      <motion.h2
        variants={BigTextVariant}
        initial="initial"
        animate="animate"
        className="lg:text-8xl font-semibold flex justify-center m-1 ml-6 lg:m-16"
      >
        ILYAS ABBAS
      </motion.h2>
      <motion.p
        variants={subTitleVariant}
        initial="initial"
        animate="animate"
        className="lg:text-xl flex justify-center m-1 ml-6 lg:m-16 text-center"
      >
        Computer Vision Engineer | AI & Software Developer
      </motion.p>
      <HeroDescription />
    </motion.div>
  );
};

export default Beach;
