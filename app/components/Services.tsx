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
          Web Development
        </motion.h3>
        <motion.p
          variants={smallTextVariant}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
        >
          I specialize in creating high-performance, visually stunning websites
          that are tailored to meet your unique business needs. From responsive
          design to seamless user experience, I ensure that your website not
          only looks great but also functions flawlessly on all devices.
        </motion.p>
        <motion.h3
          variants={BigTextVariant}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
        >
          Web Design
        </motion.h3>
        <motion.p
          variants={smallTextVariant}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
        >
          I design user-centric websites that enhance your brand and drive
          business goals. Clean typography and minimal layouts have my full
          attention to create a compelling online presence.
        </motion.p>
        <motion.h3
          variants={BigTextVariant}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
        >
          SEO
        </motion.h3>
        <motion.p
          variants={smallTextVariant}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
        >
          Beyond crafting visually memorable websites, I also optimize your
          online presence to elevate your visibility in search rankings so your
          voices can be heard in the digital landscape.
        </motion.p>
      </div>
    </motion.div>
  );
}
