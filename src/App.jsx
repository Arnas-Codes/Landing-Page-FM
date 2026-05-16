import React from "react";

import Navbar from "./Components/Navbar";
import Hero from "./Components/Hero";
import Features from "./Components/Features";
import Testimonials from "./Components/Testimonials";
import CallToAction from "./Components/CallToAction";
import Footer from "./Components/Footer";

const App = () => {
  return (
    <div className="min-h-screen flex flex-col bg-[url('./assets/bg-tablet-pattern.svg')]">
      <main className=" md:px-10">
        <Navbar />
        <Hero />
        <Features />
        <Testimonials />
      </main>
      <div className="md:px-0">
        <CallToAction />
        <Footer />
      </div>
    </div>
  );
};

export default App;
