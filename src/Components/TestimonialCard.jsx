import React, { useState, useEffect } from "react";
import ali from "../assets/avatar-ali.png";
import anisha from "../assets/avatar-anisha.png";
import richard from "../assets/avatar-richard.png";
import shanai from "../assets/avatar-shanai.png";

const TESTIMONIALS = [
  {
    id: 1,
    img: anisha,
    name: "Anisha Li",
    quote:
      "Manage has supercharged our team's workflow. The ability to maintain visibility on larger milestones at all times keeps everyone motivated.",
  },
  {
    id: 2,
    img: ali,
    name: "Ali Bravo",
    quote:
      "We have been able to cancel so many other subsciptions since using Manage. There is no more cross-channel confusion and everyone is much more focused.",
  },
  {
    id: 3,
    img: richard,
    name: "Richard Watts",
    quote:
      "Manage allows us to provide structure and process. It keeps us organized and focused. I can't stop recommending them to everyone I talk to!",
  },
  {
    id: 4,
    img: shanai,
    name: "Shanai Gough",
    quote:
      "Their software allows us to track, manage and collaborate on our projects from anywhere. It keeps the whole team in-sync without begin intrusive.",
  },
];

const TestimonialCard = () => {
  const [index, setIndex] = useState(0);
  const [index2, setIndex2] = useState(0);

  useEffect(() => {
    const timer = setInterval(
      () => {
        setIndex((prev) => {
          if (window.innerWidth >= 1080) {
            return prev === 1 ? 2 : 1;
          } else {
            return (prev + 1) % TESTIMONIALS.length;
          }
        });
      },
      window.innerWidth >= 1080 ? 5000 : 3000,
    );

    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (window.innerWidth >= 1080) {
      setIndex(1);
    }
  }, []);

  return (
    <main className="w-lg mx-auto px-5 text-center my-12">
      <div className="relative">
        <div
          className="flex transition-transform duration-500 lg:duration-1000 ease-in-out "
          style={{ transform: `translateX(-${index * 100}%)` }}
        >
          {TESTIMONIALS.map((t, i) => (
            <div
              className={`min-w-full justify-center ${index === 1 && i === 3 ? "opacity-0 " : ""}
              ${index === 2 && i === 0 ? "opacity-0" : ""} px-4 `}
              key={t.id}
            >
              <div className="flex flex-col items-center p-6 rounded-lg bg-gray-100 relative pt-12">
                <img
                  className="w-20 h-20 rounded-full absolute -top-10"
                  src={t.img}
                  alt={t.name}
                />
                <h3 className="font-bold text-blue-950 text-lg mb-4">
                  {t.name}
                  {t.id}
                </h3>
                <p className="text-gray-500 leading-relaxed">"{t.quote}"</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="flex justify-center items-center gap-2 mt-8 md:hidden">
        {TESTIMONIALS.map((_, i) => (
          <button
            key={i}
            onClick={() => setIndex(i)}
            className={`w-3 h-3 rounded-full transition-colors ${
              i === index ? "bg-orange-500" : "border border-orange-500"
            }`}
          />
        ))}
      </div>
    </main>
  );
};

export default TestimonialCard;
