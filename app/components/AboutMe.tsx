import React from "react";

export default function AboutMe() {
  return (
    <div className="min-h-full mt-24">
      <h2 className="flex justify-center">SOFTWARE ENGINEER,</h2>
      <h2 className="flex justify-center">WEB DEVELOPER</h2>
      <div className="divider divider-primary w-2/5 mx-auto"></div>
      <p className="flex justify-center mx-4 text-center">
        I am a computer science graduate looking to use my skills to help you
        with your business{" "}
      </p>
      <div className="hero bg-neutral mb-24 mt-12 ">
        <div className="hero-content flex-col lg:flex-row">
          <img
            src="https://img.daisyui.com/images/stock/photo-1635805737707-575885ab0820.webp"
            className="max-w-sm rounded shadow-2xl lg:mr-32"
          />
          <div className="mx-4 lg:w-1/2 lg:ml-24">
            <h2 className=" ">About me</h2>
            <p className="py-6">
              I believe in a client-centric approach, where communication and
              collaboration are key. I take the time to understand your business
              goals and objectives, ensuring that the solutions I provide are
              perfectly aligned with your vision. My aim is to not only meet but
              exceed your expectations, delivering a final product that is both
              functional and aesthetically pleasing.
            </p>
            <p>
              When I'm not coding, I enjoy exploring new technologies, reading
              about the latest industry trends, and working on personal projects
              to further sharpen my skills. I also love spending time outdoors,
              playing sports, or just enjoying the beauty of nature.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
