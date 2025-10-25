import React from "react";
import { motion } from "framer-motion";
import { FaQuoteLeft } from "react-icons/fa";

const testimonials = [
  {
    id: 1,
    name: "John Doe",
    role: "Fitness Enthusiast",
    message:
      "Fitness Pro has transformed my workout routine. The equipment is top-notch and easy to use!",
    image: "https://i.pravatar.cc/100?img=1",
  },
  {
    id: 2,
    name: "Sarah Lee",
    role: "Yoga Instructor",
    message:
      "I love how easy it is to track my sessions and the quality of the products is unmatched.",
    image: "https://i.pravatar.cc/100?img=5",
  },
  {
    id: 3,
    name: "Michael Smith",
    role: "Professional Trainer",
    message:
      "Highly recommend Fitness Pro to anyone serious about achieving their fitness goals.",
    image: "https://i.pravatar.cc/100?img=3",
  },
];

const testimonialVariants = {
  hidden: { opacity: 0, y: 50 },
  show: (i = 1) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.3,
      duration: 0.6,
      ease: "easeOut",
    },
  }),
};

const Testimonials = () => {
  return (
    <section className="py-20 bg-gradient-to-b from-black via-gray-900 to-black text-white">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl font-bold mb-12"
        >
          Our Customers Speak for Us
        </motion.h2>

        <div className="grid gap-10 sm:grid-cols-2 md:grid-cols-3">
          {testimonials.map((testimonial, i) => (
            <motion.div
              key={testimonial.id}
              custom={i}
              variants={testimonialVariants}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-6 flex flex-col items-center text-center shadow-lg hover:shadow-indigo-500/30 transition-shadow duration-500"
            >
              <FaQuoteLeft className="text-indigo-500 text-2xl mb-4" />
              <p className="text-gray-200 text-sm mb-6">{testimonial.message}</p>
              <div className="flex flex-col items-center">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-16 h-16 rounded-full mb-2 object-cover"
                />
                <h4 className="text-white font-semibold">{testimonial.name}</h4>
                <span className="text-indigo-400 text-sm">{testimonial.role}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
