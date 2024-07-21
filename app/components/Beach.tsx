"use client";
// components/Beach.tsx
import { animate, motion, useAnimation } from "framer-motion";
import { useEffect } from "react";
import HeroDescription from "./HeroDescription";

const BigTextVariant = {
  initial: { opacity: 0, y: 30 },
  animate: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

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
    <div className="beach min-h-screen ">
      <motion.h1
        variants={BigTextVariant}
        initial="initial"
        animate="animate"
        viewport={{ once: true }}
        className=" lg:text-8xl font-semibold flex justify-center m-1 ml-6 lg:m-16"
      >
        ILYAS ABBAS
      </motion.h1>

      <HeroDescription />
    </div>
  );
};

export default Beach;
