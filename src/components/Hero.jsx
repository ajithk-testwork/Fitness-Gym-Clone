import React from "react";
import img from "../assets/hero.png";
import bg from "../assets/hero-background.jpg";
import { motion } from "framer-motion";

const Hero = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.25, 
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-gray-50   to-white dark:from-neutral-900 dark:to-neutral-800">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: `url(${bg})`,
        }}
      ></div>

      <div className="absolute inset-0 bg-gradient-to-b from-white/60 via-transparent to-white/80 dark:from-neutral-900/70 dark:to-neutral-800/80"></div>

      <div className="relative mt-12 container mx-auto flex flex-col-reverse md:flex-row items-center justify-between px-6 md:px-16 lg:px-24 py-12 md:py-20">
        <motion.div
          className="max-w-xl text-center md:text-left"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.p
            variants={itemVariants}
            className="text-xs sm:text-sm uppercase font-semibold tracking-wide text-white"
          >
            Work Smarter. Achieve More
          </motion.p>

          <motion.h1
            variants={itemVariants}
            className="text-3xl sm:text-4xl text-white md:text-5xl lg:text-6xl font-bold leading-tight mt-3"
          >
            Simple fitness experience <br className="hidden sm:block" /> for
            everyone.
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="mt-5 text-gray-200 text-sm sm:text-base max-w-md mx-auto md:mx-0"
          >
            Track your workouts, get better results, and be the best version of
            you. Less thinking, more lifting.
          </motion.p>

          <motion.div
            variants={itemVariants}
            className="mt-6 flex flex-col sm:flex-row items-center justify-center md:justify-start gap-4 sm:gap-6"
          >
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-indigo-600 py-3 px-6 text-white font-semibold rounded-full border border-transparent hover:bg-indigo-400 hover:text-black transition w-full sm:w-auto"
            >
              Get Started
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="py-3 px-6 rounded-full text-white hover:text-black font-semibold border border-gray-400 hover:bg-gray-100 transition w-full sm:w-auto"
            >
              View Pricing
            </motion.button>
          </motion.div>
        </motion.div>

        <motion.div
          className="flex w-full justify-center mb-10 md:mb-0"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 1.2 }}
        >
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
