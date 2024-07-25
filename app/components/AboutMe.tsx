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
        SOFTWARE ENGINEER,
      </motion.h2>
      <motion.h2 variants={textVariant} className="flex justify-center">
        WEB DEVELOPER
      </motion.h2>
      <motion.div
        variants={textVariant}
        className="divider divider-primary w-2/5 mx-auto"
      ></motion.div>
      <motion.p
        variants={textVariant}
        className="flex justify-center mx-4 text-center"
      >
        I am a computer science graduate looking to use my skills to help you
        with your business
      </motion.p>
      <motion.div
        variants={containerVariant}
        className="hero bg-neutral mb-24 mt-12"
      >
        <div className="hero-content flex-col lg:flex-row">
          <motion.img
            variants={textVariant}
            src="https://img.daisyui.com/images/stock/photo-1635805737707-575885ab0820.webp"
            className="max-w-sm rounded shadow-2xl lg:mr-32"
          />
          <motion.div
            variants={containerVariant}
            className="mx-4 lg:w-1/2 lg:ml-24"
          >
            <motion.h2 variants={textVariant} className=" ">
              About me
            </motion.h2>
            <motion.p variants={textVariant} className="py-6">
              I believe in a client-centric approach, where communication and
              collaboration are key. I take the time to understand your business
              goals and objectives, ensuring that the solutions I provide are
              perfectly aligned with your vision. My aim is to not only meet but
              exceed your expectations, delivering a final product that is both
              functional and aesthetically pleasing.
            </motion.p>
            <motion.p variants={textVariant}>
              When I am not coding, I enjoy exploring new technologies, reading
              about the latest industry trends, and working on personal projects
              to further sharpen my skills. I also love spending time outdoors,
              playing sports, or just enjoying the beauty of nature.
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
