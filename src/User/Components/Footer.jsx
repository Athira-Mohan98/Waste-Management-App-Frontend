import React, { useState } from "react";
import { FaLinkedin, FaTwitter, FaInstagram } from "react-icons/fa";
import { SiFacebook } from "react-icons/si";

function Footer() {
  const quotes = [
    "The Earth is what we all have in common. – Wendell Berry",
    "We won’t have a society if we destroy the environment. – Margaret Mead",
    "Reduce what you buy, reuse what you have, recycle what you can.",
    "Nature provides a free lunch, but only if we control our appetites. – William Ruckelshaus",
    "There is no planet B. Take care of the one you have.",
    "If you want to leave a legacy, leave a green one.",
    "Every bottle you recycle is a promise to the planet.",
    "Don’t wait for change. Be the reason nature breathes better today.",
  ];

  const [quote] = useState(() => quotes[Math.floor(Math.random() * quotes.length)]
  )

  return (
    <footer className="bg-green-800 text-white">
     
      <div className="text-center italic text-xl py-6 px-4 border-b border-green-500 ">
        {quote}
      </div>
      <div className="max-w-6xl mx-auto px-6 py-10 grid grid-cols-1 sm:grid-cols-3 gap-8">
        <div>
          <h4 className="text-xl font-semibold mb-4">About EcoGuardian</h4>
          <p className="text-lg ">
            Join us in managing waste through reduce, reuse, and recycle
            methods. Let nature 🌳 breathe again.
          </p>
        </div>

        <div className="px-20">
          <h4 className="text-xl font-semibold mb-4">Our Services</h4>
          <ul className="space-y-2 text-md">
            <li>Waste Pickup Scheduling</li>
            <li> Recycling Programs</li>
            <li>Eco-friendly Store</li>
            <li> Community Awareness</li>
          </ul>
        </div>

        <div className="px-5">
          <h4 className="text-xl font-semibold mb-4">Contact Us</h4>
          <p className="text-md">Email: <a href="mailto:ecoguardian@gmail.com" className="hover:text-lime-300">ecoguardian@gmail.com</a></p>
          <div className="flex gap-4 mt-4 text-2xl">
            <a href="https://linkedin.com" target="_blank"className="hover:text-lime-300"><FaLinkedin /></a>
            <a href="https://twitter.com" target="_blank"  className="hover:text-lime-300"><FaTwitter /></a>
            <a href="https://instagram.com" target="_blank" className="hover:text-lime-300"><FaInstagram /></a>
            <a href="https://facebook.com" target="_blank" className="hover:text-lime-300"><SiFacebook /></a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
