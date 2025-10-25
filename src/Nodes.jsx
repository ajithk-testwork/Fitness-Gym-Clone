// import React from 'react'

// const Nodes = () => {
//   return (
//     <div>

//         <div>
//             App 

//             import React, { useState } from "react";
// import Navbar from "./Navbar";
// import TopSeller from "./TopSeller";

// const App = () => {
//   const [cartItems, setCartItems] = useState([]);

//   // Add item to cart
//   const addToCart = (product) => {
//     setCartItems((prev) => {
//       const existing = prev.find((item) => item.id === product.id);
//       if (existing) {
//         return prev.map((item) =>
//           item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
//         );
//       } else {
//         return [...prev, { ...product, quantity: 1 }];
//       }
//     });
//   };

//   // Update quantity
//   const updateQuantity = (id, delta) => {
//     setCartItems((prev) =>
//       prev
//         .map((item) =>
//           item.id === id ? { ...item, quantity: Math.max(1, item.quantity + delta) } : item
//         )
//         .filter((item) => item.quantity > 0)
//     );
//   };

//   // Remove item
//   const removeItem = (id) => {
//     setCartItems((prev) => prev.filter((item) => item.id !== id));
//   };

//   return (
//     <>
//       <Navbar cartItems={cartItems} updateQuantity={updateQuantity} removeItem={removeItem} />
//       <TopSeller addToCart={addToCart} />
//     </>
//   );
// };

// export default App;

//         </div>

//         <div>
//             navbar

//             import React, { useState } from "react";
// import { FaBars, FaTimes, FaShoppingCart, FaDumbbell, FaUser, FaEye, FaEyeSlash } from "react-icons/fa";

// const Navbar = ({ cartItems, updateQuantity, removeItem }) => {
//   const [menuOpen, setMenuOpen] = useState(false);
//   const [cartOpen, setCartOpen] = useState(false);
//   const [user, setUser] = useState(null);

//   const totalAmount = cartItems.reduce((acc, item) => acc + parseFloat(item.price.slice(1)) * item.quantity, 0);

//   return (
//     <nav className="fixed top-0 left-0 w-full bg-black text-white shadow-md z-50">
//       <div className="container mx-auto flex justify-between items-center py-4 px-6">
//         <div className="flex items-center gap-2">
//           <FaDumbbell className="text-white text-3xl" />
//           <h1 className="text-2xl font-bold text-white tracking-wide">Fitness Factory</h1>
//         </div>

//         <button className="relative text-gray-300 hover:text-indigo-600 transition" onClick={() => setCartOpen(!cartOpen)}>
//           <FaShoppingCart className="text-2xl" />
//           {cartItems.length > 0 && (
//             <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs px-1.5 rounded-full">
//               {cartItems.reduce((acc, item) => acc + item.quantity, 0)}
//             </span>
//           )}
//         </button>

//         {/* Cart Dropdown */}
//         {cartOpen && (
//           <div className="absolute top-16 right-6 w-80 bg-white text-black p-4 rounded-lg shadow-lg z-50">
//             <h2 className="font-bold text-lg mb-3">Shopping Cart</h2>
//             {cartItems.length === 0 ? (
//               <p className="text-gray-500">Your cart is empty</p>
//             ) : (
//               <>
//                 <div className="space-y-3 max-h-64 overflow-y-auto">
//                   {cartItems.map((item) => (
//                     <div key={item.id} className="flex items-center gap-3">
//                       <img src={item.image} alt={item.name} className="w-12 h-12 object-contain" />
//                       <div className="flex-1">
//                         <p className="font-semibold">{item.name}</p>
//                         <p className="text-indigo-600">{item.price}</p>
//                         <div className="flex items-center gap-2 mt-1">
//                           <button onClick={() => updateQuantity(item.id, -1)} className="px-2 bg-gray-200 rounded">-</button>
//                           <span>{item.quantity}</span>
//                           <button onClick={() => updateQuantity(item.id, 1)} className="px-2 bg-gray-200 rounded">+</button>
//                           <button onClick={() => removeItem(item.id)} className="ml-2 text-red-500 font-bold">x</button>
//                         </div>
//                       </div>
//                     </div>
//                   ))}
//                 </div>
//                 <div className="mt-4 border-t pt-3">
//                   <p className="font-bold text-right">Total: ${totalAmount.toFixed(2)}</p>
//                   <button className="w-full mt-2 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700">Checkout</button>
//                 </div>
//               </>
//             )}
//           </div>
//         )}
//       </div>
//     </nav>
//   );
// };

// export default Navbar;


//         </div>

//         <div>top sellers 
//             import React from "react";
// import { motion } from "framer-motion";
// import { ShoppingBag } from "lucide-react";
// import img1 from "../assets/addtocart/product1.png";
// import img2 from "../assets/addtocart/product2.png";
// import img3 from "../assets/addtocart/product3.png";
// import img4 from "../assets/addtocart/product4.png";
// import img5 from "../assets/addtocart/product5.png";
// import img6 from "../assets/addtocart/product6.png";

// const sellers = [
//   { id: 1, name: "Hammer Strength", price: "$59", image: img1 },
//   { id: 2, name: "Multi Functional Trainers", price: "$39", image: img2 },
//   { id: 3, name: "Barbell - Kettlebell -Dumbbell", price: "$79", image: img3 },
//   { id: 4, name: "Afton SB200 Indoor Spin Bike", price: "$59", image: img4 },
//   { id: 5, name: "AF 2314 Olympic 3 in 1 Bench", price: "$39", image: img5 },
//   { id: 6, name: "AF 4303 - Leg Press", price: "$79", image: img6 },
// ];

// const fadeUp = { hidden: { opacity: 0, y: 40 }, show: (i = 1) => ({ opacity: 1, y: 0, transition: { delay: i * 0.2, duration: 0.6, ease: "easeOut" } }) };

// const TopSeller = ({ addToCart }) => {
//   return (
//     <section className="py-20 bg-gradient-to-b from-black via-gray-900 to-black text-white">
//       <div className="max-w-7xl mx-auto px-6 text-center">
//         <motion.h2 initial={{ opacity: 0, y: -30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="text-4xl sm:text-5xl font-bold mb-12">🛍️ Top Sellers</motion.h2>
//         <div className="grid gap-10 sm:grid-cols-2 md:grid-cols-3">
//           {sellers.map((item, i) => (
//             <motion.div key={item.id} custom={i} variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }} className="group bg-white/10 backdrop-blur-md border border-white/10 rounded-2xl overflow-hidden shadow-lg hover:shadow-indigo-500/30 transition-shadow duration-500">
//               <div className="relative flex items-center justify-center bg-gray-400 rounded-t-2xl overflow-hidden h-72">
//                 <motion.img src={item.image} alt={item.name} className="max-w-full max-h-full object-contain transform group-hover:scale-105 transition-transform duration-700" />
//               </div>
//               <div className="p-6">
//                 <h3 className="text-xl font-semibold text-white mb-1 group-hover:text-indigo-400 transition">{item.name}</h3>
//                 <p className="text-indigo-300 font-medium mb-4">{item.price}</p>
//                 <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} onClick={() => addToCart(item)} className="w-full flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2.5 rounded-full transition">
//                   <ShoppingBag className="w-5 h-5" /> Add to cart
//                 </motion.button>
//               </div>
//             </motion.div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// };

// export default TopSeller;

//         </div>
//     </div>
//   )
// }

// export default Nodes