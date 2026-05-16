import React from "react";
import avatarAli from "../assets/avatar-ali.png";
import avatarAnisha from "../assets/avatar-anisha.png";
import avatarRichard from "../assets/avatar-richard.png";
import TestimonialCard from "./TestimonialCard";

const Testimonials = () => {
  return (
    <section className="w-full py-20 flex flex-col items-center justify-center overflow-hidden">
      <div className="w-full max-w-6xl px-6 text-center flex flex-col items-center justify-center gap-12">
        <h2 className="text-4xl font-bold text-blue-950 tracking-tight">
          What they’ve said
        </h2>

        <div className="w-full flex justify-center items-center px-4 mx-auto">
          <TestimonialCard />
        </div>
      </div>
      <div className="w-full flex justify-center items-center mt-12 px-6">
        <button
          className="w-40 py-3.5 bg-orange-400 text-white text-sm font-semibold rounded-full shadow-lg 
        shadow-orange-400/50 hover:opacity-80 transition-all duration-200 cursor-pointer whitespace-nowrap block text-center"
        >
          Get Started
        </button>
      </div>
    </section>
  );
};

export default Testimonials;
