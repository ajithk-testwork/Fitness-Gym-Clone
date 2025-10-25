import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { FaDumbbell, FaUsers, FaStopwatch } from "react-icons/fa";

// Usage:
// <GymAbout imageUrl="/images/gym-hero.jpg" />
// Make sure you have TailwindCSS + framer-motion installed.

export default function About({ imageUrl = "https://images.unsplash.com/photo-1554284126-aa88f22d8d35?auto=format&fit=crop&w=1200&q=80" }) {
  const [members, setMembers] = useState(1200);
  const [classes, setClasses] = useState(85);
  const [years, setYears] = useState(7);

  // simple counter animation
  useEffect(() => {
    let m = 0, c = 0, y = 0;
    const targetM = 1200;
    const targetC = 85;
    const targetY = 7;
    const steps = 60;

    const id = setInterval(() => {
      m += Math.ceil(targetM / steps);
      c += Math.ceil(targetC / (steps / 2));
      y += Math.ceil(targetY / (steps / 10));

      setMembers((prev) => Math.min(targetM, m));
      setClasses((prev) => Math.min(targetC, c));
      setYears((prev) => Math.min(targetY, y));

      if (m >= targetM && c >= targetC && y >= targetY) clearInterval(id);
    }, 20);

    return () => clearInterval(id);
  }, []);

  return (
    <section id="blog" className="py-20 bg-gradient-to-b from-black via-gray-900 to-black text-white text-center">
      {/* Decorative blurred shapes */}
      <div className="pointer-events-none absolute -top-10 -left-10 w-72 h-72 bg-gradient-to-tr from-indigo-300 to-pink-300 opacity-20 rounded-full blur-3xl transform -rotate-12" />
      <div className="pointer-events-none absolute -bottom-20 -right-20 w-96 h-96 bg-gradient-to-br from-yellow-300 to-orange-400 opacity-10 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Image column */}
          <motion.div
            className="relative w-full rounded-2xl overflow-hidden shadow-2xl"
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <img
              src={imageUrl}
              alt="Gym workout"
              className="w-full h-96 object-cover md:h-[420px] lg:h-[520px]"
              loading="lazy"
            />

            {/* floating card */}
            <motion.div
              initial={{ scale: 0.95, y: 20, opacity: 0 }}
              whileInView={{ scale: 1, y: 0, opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="absolute left-6 bottom-6 bg-white/90 backdrop-blur-md border border-gray-100 rounded-2xl p-4 flex items-center gap-4 shadow-lg"
            >
              <div className="p-3 rounded-full bg-indigo-50 text-indigo-600">
                <FaDumbbell className="w-5 h-5" />
              </div>
              <div>
                <div className="text-sm text-gray-500">Personal Training</div>
                <div className="text-sm font-semibold text-gray-900">1-on-1 Coaching</div>
              </div>
            </motion.div>

            {/* subtle pulse overlay */}
            <motion.div
              aria-hidden
              animate={{ scale: [1, 1.04, 1], opacity: [0.15, 0.04, 0.15] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="absolute inset-0 bg-black/0 ring-1 ring-white/5"
            />
          </motion.div>

          {/* Text column */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-gray-800"
          >
            <div className="inline-flex items-center gap-3 mb-4">
              <span className="px-3 py-1 bg-indigo-600 text-white rounded-full text-sm font-semibold">Premium</span>
              <span className="text-sm text-gray-500">Gym • Wellness • Lifestyle</span>
            </div>

            <h2 className="text-3xl text-gray-50 sm:text-4xl lg:text-5xl font-extrabold mb-4 leading-tight">
              Fitness Factory — <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-pink-500">Where Strength Meets Style</span>
            </h2>

            <p className="text-gray-600 mb-6 text-lg">
              At Fitness Factory we combine expert coaching, premium equipment and a motivating community to help you reach your goals. Our programs are crafted for every level — whether you’re starting out or chasing a new PR.
            </p>

            <div className="flex flex-col sm:flex-row sm:items-center gap-4 mb-6">
              <button className="inline-flex items-center gap-3 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-5 py-3 rounded-2xl shadow-md transition">
                Join Now
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3"></path></svg>
              </button>

              <a href="#classes" className="text-indigo-600 font-medium hover:underline">View Classes</a>
            </div>

            {/* stats */}
            <div className="grid grid-cols-3 gap-4 max-w-sm">
              <div className="flex flex-col items-start">
                <div className="text-2xl font-extrabold text-gray-900">{members.toLocaleString()}</div>
                <div className="text-sm text-gray-500 flex items-center gap-2"><FaUsers className="w-4 h-4 text-indigo-500" /> Members</div>
              </div>

              <div className="flex flex-col items-start">
                <div className="text-2xl font-extrabold text-gray-900">{classes}</div>
                <div className="text-sm text-gray-500 flex items-center gap-2"><FaStopwatch className="w-4 h-4 text-indigo-500" /> Weekly Classes</div>
              </div>

              <div className="flex flex-col items-start">
                <div className="text-2xl font-extrabold text-gray-900">{years}+</div>
                <div className="text-sm text-gray-500">Years of Experience</div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
