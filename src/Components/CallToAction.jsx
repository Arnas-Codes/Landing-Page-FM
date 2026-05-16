import React from "react";

const CallToAction = () => {
  return (
    <div className="flex flex-col bg-orange-400  items-center text-center justify-center py-34">
      <h1 className="text-[39px]   text-white ">
        Simplify how your team works today.
      </h1>
      <div className="mt-10">
        <a
          className=" py-3 px-8 hover:bg-opacity-200 cursor-pointer shadow-md bg-white text-sm text-orange-400 rounded-4xl "
          href="#"
        >
          <button className="cursor-pointer">Get Started</button>
        </a>
      </div>
    </div>
  );
};

export default CallToAction;
