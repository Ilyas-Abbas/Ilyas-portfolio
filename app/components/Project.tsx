import Image from "next/image";
import React from "react";
import { motion, useAnimation } from "framer-motion";
import { useEffect } from "react";
import Link from "next/link";

interface ProjectProps {
  src: string;
  project_name: string;
  dommaine: string;
  showVisitButton?: boolean;
  visitUrl?: string;
}

const Project: React.FC<ProjectProps> = ({
  src,
  project_name,
  dommaine,
  showVisitButton = false,
  visitUrl = "",
}) => {
  return (
    <motion.div
      animate={{}}
      transition={{ ease: "easeOut", duration: 1.5 }}
      initial={{ y: 150, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      viewport={{ once: true }}
      className="water bg-primary text-neutral max-w-7xl mb-72 mx-6 lg:flex lg:flex-row-reverse"
    >
      <figure>
        <img className="rounded" src={src} alt="Album" />
      </figure>
      <div className="p-2 lg:pr-36 lg:pl-12 lg:flex lg:flex-col lg:justify-center">
        <h4>{project_name}</h4>
        <p className="p-2">{dommaine}</p>
        {showVisitButton && (
          <Link href={visitUrl}>
            <button className="btn btn-accent text-neutral btn-sm w-1/3 lg:w-1/2 mt-4">
              Visit site
            </button>
          </Link>
        )}

        {/* <div className=" justify-end pt-1">
          <div className="badge badge-outline mr-2">visit site</div>
          <div className="badge badge-outline">Products</div>
        </div> */}
      </div>
    </motion.div>
  );
};

export default Project;
