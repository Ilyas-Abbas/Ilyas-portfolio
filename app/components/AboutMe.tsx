"use client";
import React from "react";
import { motion } from "framer-motion";
import Link from "next/link";

const textVariant = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: "easeOut" },
  },
};

const containerVariant = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.3,
    },
  },
};

export default function AboutMe() {
  return (
    <motion.div
      className="min-h-full mt-24"
      variants={containerVariant}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
    >
      <motion.h2 variants={textVariant} className="flex justify-center">
        COMPUTER VISION ENGINEER,
      </motion.h2>
      <motion.h2 variants={textVariant} className="flex justify-center">
        AI & SOFTWARE DEVELOPER
      </motion.h2>
      <motion.div
        variants={textVariant}
        className="divider divider-primary w-2/5 mx-auto"
      ></motion.div>
      <motion.p
        variants={textVariant}
        className="flex justify-center mx-4 text-center"
      >
        Master&apos;s in Computer Vision student at USTHB with experience in AI, machine learning, and full-stack web development
      </motion.p>
      <motion.div
        variants={containerVariant}
        className="hero bg-neutral mb-24 mt-12"
      >
        <div className="hero-content flex-col lg:flex-row">
          <motion.div
            variants={containerVariant}
            className="mx-4 lg:w-2/3 lg:ml-24"
          >
            <motion.h2 variants={textVariant} className=" ">
              About me
            </motion.h2>
            <motion.p variants={textVariant} className="py-6">
              I&apos;m currently pursuing a Master&apos;s in Computer Vision at USTHB (2024-2026) after completing my Bachelor&apos;s in Information Systems &amp; Software Engineering. My research focuses on multimodal AI systems, combining computer vision, OCR, and vision-language models for real-world applications like fraud detection.
            </motion.p>

            <motion.p variants={textVariant}>
              I have experience working with companies like Alliance Assurances, Sonatrach, and Camag Sport, building everything from internal web applications to AI-powered fraud detection systems. I specialize in Python, PyTorch, OpenCV, YOLO, and modern web technologies like Next.js and Django.
            </motion.p>
            <Link href="/Contact">
              <motion.button
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ ease: "easeOut", duration: 1, delay: 0.7 }}
                viewport={{ once: true }}
                className="btn btn-primary mt-4"
              >
                Get in touch
              </motion.button>
            </Link>
          </motion.div>
        </div>
      </motion.div>
    </motion.div>
  );
}
