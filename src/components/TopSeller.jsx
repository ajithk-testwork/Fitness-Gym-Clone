import React from "react";
import { motion } from "framer-motion";
import { ShoppingBag } from "lucide-react";
import img1 from "../assets/addtocart/product1.png";
import img2 from "../assets/addtocart/product2.png";
import img3 from "../assets/addtocart/product3.png";
import img4 from "../assets/addtocart/product4.png";
import img5 from "../assets/addtocart/product5.png";
import img6 from "../assets/addtocart/product6.png";





const sellers = [
  {
    id: 1,
    name: "Hammer Strength",
    price: "$59",
    image: img1,
  },
  {
    id: 2,
    name: "Multi Functional Trainers",
    price: "$39",
    image: img2,
  },
  {
    id: 3,
    name: "Barbell - Kettlebell -Dumbbell",
    price: "$79",
    image: img3,
  },
  {
    id: 4,
    name: "Afton SB200 Indoor Spin Bike",
    price: "$59",
    image: img4,
  },
  {
    id: 5,
    name: "AF 2314 Olympic 3 in 1 Bench",
    price: "$39",
    image: img5,
  },
  {
    id: 6,
    name: "AF 4303 - Leg Press",
    price: "$79",
    image: img6,
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show: (i = 1) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.2,
      duration: 0.6,
      ease: "easeOut",
    },
  }),
};




const TopSeller = ({addToCart}) => {
  return (
     <section className="py-20 bg-gradient-to-b from-black via-gray-900 to-black text-white">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <motion.h2 initial={{ opacity: 0, y: -30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}
         className="text-4xl sm:text-5xl font-bold mb-12">🛍️ Top Sellers</motion.h2>
        <div className="grid gap-10 sm:grid-cols-2 md:grid-cols-3">
          {sellers.map((item, i) => (
            <motion.div key={item.id} custom={i} variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }}
             className="group bg-white/10 backdrop-blur-md border border-white/10 rounded-2xl overflow-hidden shadow-lg 
             hover:shadow-indigo-500/30 transition-shadow duration-500">
              <div className="relative flex items-center justify-center bg-gray-400 rounded-t-2xl overflow-hidden h-72">
                <motion.img src={item.image} alt={item.name} className="max-w-full max-h-full 
                object-contain transform group-hover:scale-105 transition-transform duration-700" />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold text-white mb-1 group-hover:text-indigo-400 transition">{item.name}</h3>
                <p className="text-indigo-300 font-medium mb-4">{item.price}</p>
                <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} onClick={() => addToCart(item)}
                 className="w-full flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2.5 rounded-full transition">
                  <ShoppingBag className="w-5 h-5" /> Add to cart
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TopSeller;






//  const [cartItems, setCartItems] = useState([]);




//   const updateQuantity = (id, delta) => {
//     setCartItems((prev) =>
//       prev
//         .map((item) =>
//           item.id === id ? { ...item, quantity: Math.max(1, item.quantity + delta) } : item
//         )
//         .filter((item) => item.quantity > 0)
//     );
//   };

//   const removeItem = (id) => {
//     setCartItems((prev) => prev.filter((item) => item.id !== id));
//   };






//   cartItems={cartItems}
//           updateQuantity={updateQuantity}
//           setCartItems={setCartItems}
//           removeItem={removeItem}