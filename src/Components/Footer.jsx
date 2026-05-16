import React from "react";
import { FaFacebookSquare } from "react-icons/fa";
import { FaTwitter } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { FaPinterest } from "react-icons/fa";
import { FaYoutube } from "react-icons/fa";
import logoW from "../assets/logo-white.svg";

const Footer = () => {
  const [email, setEmail] = React.useState("");
  const [error, setError] = React.useState(false);
  const handleEmailSubmit = (e) => {
    e.preventDefault();
    setError(false);
    if (email.trim() === "") {
      setError(true);
    }
    if (!/\S+@\S+\.\S+/.test(email)) {
      setError(true);
    }
    return;
    if (error) {
    }
    setEmail("");
  };
  return (
    <footer className="bg-gray-950 text-white py-15">
      <div className="max-w-6xl mx-auto px-6 flex flex-col items-center gap-12">
        <div className="text-center">
          <div className="flex w-full max-w-md">
            <input
              type="email"
              placeholder="Updates in your inbox..."
              className="flex-1 min-w-0 bg-white p-3 px-6 rounded-full text-sm text-gray-950 border-2 border-transparent focus:outline-none focus:border-orange-400"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              onClick={() => setError(false)}
            />

            <button
              onClick={handleEmailSubmit}
              className="ml-2 shrink-0 bg-orange-400 cursor-pointer hover:opacity-70 shadow-lg shadow-orange-400/20 px-5 rounded-full text-sm font-semibold"
            >
              Go
            </button>
          </div>
          {error ? (
            <p className="text-orange-400 text-sm mt-2 text-left">
              Please insert a valid email
            </p>
          ) : (
            ""
          )}
        </div>

        <div className="flex gap-24 text-sm">
          <div className="flex flex-col gap-3">
            <a href="#">
              {" "}
              <p className="hover:text-orange-400 cursor-pointer transition-colors">
                Home
              </p>
            </a>

            <p className="hover:text-orange-400 cursor-pointer transition-colors">
              Pricing
            </p>

            <p className="hover:text-orange-400 cursor-pointer transition-colors">
              Products
            </p>

            <p className="hover:text-orange-400 cursor-pointer transition-colors">
              About Us
            </p>
          </div>

          <div className="flex flex-col gap-3">
            <p className="hover:text-orange-400 cursor-pointer transition-colors">
              Careers
            </p>

            <p className="hover:text-orange-400 cursor-pointer transition-colors">
              Community
            </p>

            <p className="hover:text-orange-400 cursor-pointer transition-colors">
              Privacy Policy
            </p>
          </div>
        </div>

        <div className="flex gap-8">
          <a href="#">
            <FaFacebookSquare className="w-9 h-10 text-white hover:text-orange-400 transition-colors duration-300" />
          </a>
          <a href="#">
            <FaYoutube className="w-10 h-10 text-white hover:text-orange-400 transition-colors duration-300" />
          </a>
          <a href="#">
            <FaTwitter className="w-10 h-10 text-white hover:text-orange-400 transition-colors duration-300" />
          </a>
          <a href="#">
            <FaPinterest className="w-10 h-10 text-white hover:text-orange-400 transition-colors duration-300" />
          </a>
          <a href="#">
            <FaInstagram className="w-10 h-10 text-white hover:text-orange-400 transition-colors duration-300" />
          </a>
        </div>
        <img src={logoW} alt="Logo" />
        <p className="text-sm text-gray-400">
          Copyright 2020. All Rights Reserved
        </p>
      </div>
    </footer>
  );
};

export default Footer;
