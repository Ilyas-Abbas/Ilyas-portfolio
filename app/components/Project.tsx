import Image from "next/image";
import React from "react";
import { motion, useAnimation } from "framer-motion";
import { useEffect } from "react";

interface ProjectProps {
  src: string;
  project_name: string;
  dommaine: string;
}

const Project: React.FC<ProjectProps> = ({ src, project_name, dommaine }) => {
  return (
    <motion.div
      animate={{}}
      transition={{ ease: "easeOut", duration: 2 }}
      initial={{ opacity: 0 }}
      whileInView={{ y: 100, opacity: 1 }}
      viewport={{ once: true }}
      className=" bg-primary text-neutral max-w-2xl my-40 mx-6"
    >
      <figure>
        <img className="rounded" src={src} alt="Album" />
      </figure>
      <div className="p-2">
        <h4>{project_name}</h4>
        <p className="p-2">{dommaine}</p>
        <div className=" justify-end pt-1">
          <div className="badge badge-outline mr-2">Fashion</div>
          <div className="badge badge-outline">Products</div>
        </div>
      </div>
    </motion.div>
  );
};

export default Project;
