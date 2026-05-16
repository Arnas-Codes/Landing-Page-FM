import React from "react";
import intro from "../assets/illustration-intro.svg";

const Hero = () => {
  return (
    <div className="flex flex-col md:flex-row-reverse items-center justify-between mt-6 md:mt-20 gap-10 max-w-6xl mx-auto px-6">
      <div className="w-full md:w-1/2 flex justify-center">
        <img
          src={intro}
          alt="Manage Introduction Illustration"
          className="w-full max-w-md md:max-w-xl h-auto"
        />
      </div>

      <div className="w-full md:w-1/2 flex flex-col items-center md:items-start text-center md:text-start gap-6">
        <h1 className="font-bold leading-[1.1] text-4xl lg:text-5xl text-blue-950">
          Bring everyone together to build better products.
        </h1>

        <p className="text-gray-400 max-w-md tracking-wide text-sm md:text-base md:p-0">
          Manage makes it simple for software teams to plan day-to-day tasks
          while keeping the larger team goals in view.
        </p>

        <div className="w-full flex justify-center md:justify-start mt-4">
          <button className="w-40 py-3.5 bg-orange-400 text-white text-sm font-semibold rounded-full shadow-lg shadow-orange-400/50 hover:opacity-80 transition-opacity cursor-pointer whitespace-nowrap block">
            Get Started
          </button>
        </div>
      </div>
    </div>
  );
};

export default Hero;
