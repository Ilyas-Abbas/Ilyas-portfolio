import React from "react";
import { motion, useAnimation } from "framer-motion";
import Link from "next/link";

const BigTextVariant = {
  initial: { opacity: 0, y: 30 },
  animate: {
    opacity: 1,
    y: 0,
    transition: { ease: "easeOut", duration: 0.7, delay: 0.4 },
  },
};
const smallTextVariant = {
  initial: { opacity: 0, y: 30 },
  animate: {
    opacity: 1,
    y: 0,
    transition: { ease: "easeOut", duration: 1, delay: 0.5 },
  },
};

export default function HeroDescription() {
  return (
    <div className="hero bg-neutral">
      <div className="hero-content flex-col lg:flex-row-reverse ">
        <motion.img
          src="/hero.webp"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="max-w-32 lg:max-w-56 rounded shadow-2xl lg:mr-48"
        />
        <div className="">
          <motion.h2
            variants={BigTextVariant}
            initial="initial"
            animate="animate"
            className="lg:font-medium lg:w-2/3 "
          >
            Professional clean development
          </motion.h2>
          <motion.p
            variants={smallTextVariant}
            initial="initial"
            animate="animate"
            viewport={{ once: true }}
            className="py-6 lg:w-2/3 text-xs md:text-base"
          >
            I create intuitive design for websites and apps, helping businesses
            enhance user experience, boost key metrics and achieve digital
            leadership.
          </motion.p>
          <Link href="/Contact">
            <motion.button
              initial={{ y: 0, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ ease: "easeOut", duration: 1, delay: 0.7 }}
              viewport={{ once: true }}
              className="btn btn-primary md:mt-4"
            >
              Get in touch
            </motion.button>
          </Link>
        </div>
      </div>
    </div>
  );
}
