import React from "react";
import { motion } from "framer-motion";
import { Dumbbell, Apple, Activity, HeartPulse } from "lucide-react";
import img1 from "../assets/banner.jpg"

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, delay: i * 0.5 },
  }),
};

const gymBlogs = [
  {
    title: "Strength Training Tips",
    icon: <Dumbbell size={40} className="text-blue-600" />,
    desc: "Master the fundamentals of strength workouts with proper form, progressive overload, and rest balance.",
  },
  {
    title: "Nutrition & Recovery",
    icon: <Apple size={40} className="text-green-500" />,
    desc: "Fuel your muscles with protein-rich meals and learn the essentials of post-workout recovery nutrition.",
  },
  {
    title: "Cardio for Endurance",
    icon: <Activity size={40} className="text-yellow-500" />,
    desc: "Boost your stamina with smart cardio plans — from interval running to functional HIIT training.",
  },
  {
    title: "Mind & Motivation",
    icon: <HeartPulse size={40} className="text-pink-500" />,
    desc: "Stay consistent and motivated by building a strong fitness mindset and tracking daily progress.",
  },
];

const Blog = () => {
  return (
    <section id="blog" className="py-20 bg-gradient-to-b from-black via-gray-900 to-black text-white text-center">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={fadeUp}
        className="container mx-auto px-6 md:px-16"
      >
        <motion.h2
          variants={fadeUp}
          custom={0.1}
          className="text-4xl text-white font-bold mb-4"
        >
          Fitness Blog
        </motion.h2>

        <motion.p
          variants={fadeUp}
          custom={0.2}
          className="text-gray-500 max-w-2xl mx-auto mb-12"
        >
          Explore the latest training techniques, nutrition hacks, and mindset tips to stay fit and strong.
        </motion.p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {gymBlogs.map((blog, index) => (
            <motion.div
              key={index}
              variants={fadeUp}
              custom={index * 0.2}
              whileHover={{ scale: 1.05 }}
              className="bg-gray-800 shadow-lg rounded-2xl p-8 hover:shadow-2xl transition-shadow duration-300"
            >
              <div className="flex flex-col items-center space-y-4">
                <div className="p-3 rounded-full bg-white">{blog.icon}</div>
                <h3 className="text-xl font-semibold text-white">{blog.title}</h3>
                <p className="text-gray-200 text-sm leading-relaxed">{blog.desc}</p>
              </div>
            </motion.div>
          ))}
          
        </div>
        <div className="mt-30">
         <img src={img1} alt="" />
         </div>
      </motion.div>
    </section>
  );
};

export default Blog;
