import React from "react";
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn } from "react-icons/fa";

const Footer = () => {
  const links = ["Home", "Features", "About", "Shop", "Contact"];

  return (
    <footer className="bg-gradient-to-b from-black via-gray-900 to-black text-white py-12">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-3 gap-10">
        
        <div className="space-y-4">
          <h2 className="text-2xl font-bold text-white">Fitness Pro</h2>
          <p className="text-gray-400 text-sm">
            Achieve your fitness goals with the best tools and guidance.
          </p>
          <div className="flex gap-4 mt-2">
            <FaFacebookF className="hover:text-white transition cursor-pointer" />
            <FaTwitter className="hover:text-white transition cursor-pointer" />
            <FaInstagram className="hover:text-white transition cursor-pointer" />
            <FaLinkedinIn className="hover:text-white transition cursor-pointer" />
          </div>
        </div>

        <div className="flex flex-col space-y-2 md:col-span-1">
          <h3 className="text-white font-semibold mb-2">Quick Links</h3>
          {links.map((link) => (
            <a
              key={link}
              href="#"
              className="hover:text-white transition-colors duration-200"
            >
              {link}
            </a>
          ))}
        </div>

        <div className="flex flex-col space-y-2">
          <h3 className="text-white font-semibold mb-2">Subscribe</h3>
          <p className="text-gray-400 text-sm">
            Get updates about latest products and offers.
          </p>
          <form className="mt-2 flex gap-2">
            <input
              type="email"
              placeholder="Enter your email"
              className="px-4 py-2 rounded-l-md outline-none text-white"
            />
            <button className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-r-md transition">
              Subscribe
            </button>
          </form>
        </div>
      </div>

      <div className="mt-10 border-t border-gray-700 pt-6 text-center text-gray-500 text-sm">
        &copy; {new Date().getFullYear()} Fitness Pro. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
