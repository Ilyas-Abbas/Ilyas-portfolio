"use client";
import React from "react";
import Image from "next/image";
import { motion, useAnimation } from "framer-motion";
import { useEffect } from "react";
const BigTextVariant = {
  initial: { opacity: 0, x: 50 },
  animate: {
    opacity: 1,
    x: 0,
    transition: { ease: "easeOut", duration: 0.7, delay: 0.4 },
  },
};

const smallTextVariant = {
  initial: { opacity: 0, x: 40 },
  animate: {
    opacity: 1,
    x: 0,
    transition: { ease: "easeOut", duration: 1, delay: 0.5 },
  },
};

export default function Services() {
  const controls = useAnimation();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 200) {
        controls.start({ y: 0 }); // Move the Beach section up when scrolling down
      } else {
        controls.start({ y: 0 }); // Reset position when scrolling back up
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [controls]);
  return (
    <motion.div
      initial={{ y: 0 }}
      animate={controls}
      transition={{ type: "tween", duration: 1 }}
      className="water bg-primary min-h-full text-neutral flex flex-col lg:flex-row items-center py-24 "
    >
      <Image
        src="/services.webp"
        alt="ILYAS Logo"
        width={540}
        height={360}
        priority
        className="w-full max-w-[300px] md:max-w-[400px] lg:max-w-[540px] mx-auto lg:ml-32"
      />
      <div className="mx-8 lg:w-1/2 lg:mx-32 py-24">
        <motion.h2
          variants={BigTextVariant}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
        >
          Services
        </motion.h2>
        <motion.h3
          variants={BigTextVariant}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
        >
          Computer Vision & AI
        </motion.h3>
        <motion.p
          variants={smallTextVariant}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
        >
          I develop intelligent systems using computer vision, object detection (YOLO), OCR, and vision-language models (CLIP, SigLIP). My experience includes building multimodal AI pipelines for fraud detection and document analysis.
        </motion.p>
        <motion.h3
          variants={BigTextVariant}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
        >
          Machine Learning
        </motion.h3>
        <motion.p
          variants={smallTextVariant}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
        >
          I build and deploy ML models using PyTorch, TensorFlow, and Scikit-learn. From data preprocessing to model training and deployment, I create end-to-end machine learning solutions for real-world problems.
        </motion.p>
        <motion.h3
          variants={BigTextVariant}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
        >
          Full-Stack Web Development
        </motion.h3>
        <motion.p
          variants={smallTextVariant}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
        >
          I create modern web applications using Next.js, React, Django, and FastAPI. I specialize in building responsive, performant applications with clean architecture and seamless user experiences.
        </motion.p>
      </div>
    </motion.div>
  );
}
