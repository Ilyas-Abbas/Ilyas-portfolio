import Image from "next/image";
import React from "react";

interface ProjectProps {
  src: string;
}

const Project: React.FC<ProjectProps> = ({ src }) => {
  return (
    <div style={{ borderRadius: "10px", overflow: "hidden" }} className="my-64">
      <Image
        src={src}
        alt="Camag Sport Logo"
        width={960}
        height={640}
        priority
      />
    </div>
  );
};

export default Project;
