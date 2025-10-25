import React from "react";
import { motion } from "framer-motion";
import { Dumbbell, HeartPulse, Users, Flame } from "lucide-react";
import Footer from "../components/Footer";

const features = [
  {
    icon: <Dumbbell className="w-10 h-10 text-orange-500" />,
    title: "Modern Equipment",
    desc: "Train with the latest high-end gym equipment for all fitness goals.",
    color: "from-orange-100 to-yellow-100",
  },
  {
    icon: <HeartPulse className="w-10 h-10 text-red-500" />,
    title: "Personal Training",
    desc: "Get personalized guidance from certified trainers to reach your goals faster.",
    color: "from-red-100 to-pink-100",
  },
  {
    icon: <Users className="w-10 h-10 text-blue-500" />,
    title: "Group Workouts",
    desc: "Join fun and energetic group sessions that keep you motivated every day.",
    color: "from-blue-100 to-indigo-100",
  },
  {
    icon: <Flame className="w-10 h-10 text-yellow-600" />,
    title: "Fat Burn Programs",
    desc: "Specialized programs focused on endurance and fat loss.",
    color: "from-yellow-100 to-orange-100",
  },
];

const Features = () => {
  return (
    <section id="blog" className="py-20 my-7 bg-gradient-to-b from-black via-gray-900 to-black text-white text-center">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <motion.h2
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-4xl md:text-5xl font-extrabold text-white mb-12"
        >
        <span className="text-white bg-clip-text bg-gradient-to-r ">Features</span>
        </motion.h2>

        <div className="grid md:grid-cols-2 my-20 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ scale: 1.05, y: -5 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className={`p-6 rounded-2xl shadow-lg bg-gradient-to-br ${feature.color} hover:shadow-2xl border border-gray-200`}
            >
              <div className="flex flex-col items-center gap-4 text-center">
                <motion.div
                  whileHover={{ rotate: 15, scale: 1.2 }}
                  transition={{ type: "spring", stiffness: 200 }}
                >
                  {feature.icon}
                </motion.div>
                <h3 className="text-xl font-semibold text-gray-800">{feature.title}</h3>
                <p className="text-gray-600 text-sm">{feature.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
        
      </div>
      <Footer/>
    </section>
  );
};

export default Features;
