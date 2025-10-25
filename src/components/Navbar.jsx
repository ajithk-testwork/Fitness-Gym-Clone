import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaBars, FaTimes, FaShoppingCart, FaDumbbell, FaUser, FaEye, FaEyeSlash } from "react-icons/fa";
import { CircleMinus, CirclePlus, CircleX } from "lucide-react";

const Navbar = ({ cartItems, updateQuantity, removeItem, setCartItems }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [showLogin, setShowLogin] = useState(false);
  const [showSignup, setShowSignup] = useState(false);
  const [user, setUser] = useState(null);
  const [alert, setAlert] = useState({ show: false, message: "", type: "success" });
  const [showPasswordLogin, setShowPasswordLogin] = useState(false);
  const [showPasswordSignup, setShowPasswordSignup] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);

  const navigate = useNavigate();

  const totalAmount = cartItems.reduce(
    (acc, item) => acc + parseFloat(item.price.slice(1)) * item.quantity,
    0
  );

  const [registeredUsers, setRegisteredUsers] = useState(() => {
    const saved = localStorage.getItem("registeredUsers");
    return saved ? JSON.parse(saved) : [];
  });

  const showAlert = (message, type = "success") => {
    setAlert({ show: true, message, type });
    setTimeout(() => setAlert({ show: false, message: "", type }), 3000);
  };

  const handleLogin = (e) => {
    e.preventDefault();
    const email = e.target.email.value.trim();
    const password = e.target.password.value.trim();
    const existingUser = registeredUsers.find(
      (u) => u.email === email && u.password === password
    );

    if (!existingUser) {
      showAlert("User not registered or incorrect password!", "error");
      return;
    }
    setUser(existingUser);
    showAlert(`Welcome back, ${existingUser.username}!`);
    setShowLogin(false);
    setMenuOpen(false);
  };

  const handleSignup = (e) => {
    e.preventDefault();
    const username = e.target.username.value.trim();
    const email = e.target.email.value.trim();
    const password = e.target.password.value.trim();
    const gender = e.target.gender.value;

    if (!username || !email || !password) {
      showAlert("All fields are required!", "error");
      return;
    }

    if (registeredUsers.some((u) => u.email === email)) {
      showAlert("User with this email already exists!", "error");
      return;
    }

    const newUser = { username, email, password, gender, avatar: null };
    const updatedUsers = [...registeredUsers, newUser];
    setRegisteredUsers(updatedUsers);
    localStorage.setItem("registeredUsers", JSON.stringify(updatedUsers));
    setUser(newUser);
    showAlert(`Account created! Welcome, ${username}`);
    setShowSignup(false);
    setMenuOpen(false);
  };

  const handleLogout = () => {
    setUser(null);
    showAlert("Logged out successfully");
    setMenuOpen(false);
  };

  const getProfileIcon = () => {
    if (user?.avatar)
      return (
        <img
          src={user.avatar}
          alt="profile"
          className="w-10 h-10 rounded-full border-2 border-indigo-500"
        />
      );
    if (user?.gender === "female")
      return <FaUser className="w-6 h-6 text-pink-500" />;
    return <FaUser className="w-6 h-6 text-blue-500" />;
  };

  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.async = true;
    document.body.appendChild(script);
  }, []);

  const handlePayment = () => {
    if (!user) {
      showAlert("⚠ Please login before making a payment!", "error");
      setShowLogin(true);
      return;
    }

    if (cartItems.length === 0) {
      showAlert("Your cart is empty!", "error");
      return;
    }

    if (!window.Razorpay) {
      showAlert("Razorpay SDK failed to load. Please refresh.", "error");
      return;
    }

    const options = {
      key: "rzp_test_VOuJbOZ56rRXtx",
      amount: totalAmount * 100,
      currency: "INR",
      name: "Fitness Factory",
      description: "Demo Payment",
      handler: function (response) {
        showAlert(`✅ Payment successful! ID: ${response.razorpay_payment_id}`, "success");
        navigate("/payment-success", {
          state: { cartItems, totalAmount, paymentId: response.razorpay_payment_id },
        });
        setCartItems([]);
      },
      prefill: {
        name: user?.username || "Guest User",
        email: user?.email || "guest@example.com",
        contact: "9999999999",
      },
      theme: { color: "#2563eb" },
    };

    const rzp = new window.Razorpay(options);
    rzp.open();
  };

  return (
    <>
      <nav className="fixed top-0 left-0 w-full bg-black text-white shadow-md z-50">
        <div className="container mx-auto flex justify-between items-center py-4 px-6">
          <div className="flex items-center gap-2">
            <FaDumbbell className="text-white text-3xl" />
            <h1 className="text-2xl font-bold">Fitness Factory</h1>
          </div>

          {/* ✅ Navbar Links */}
          <ul className="hidden md:flex space-x-8 text-gray-200 font-medium">
            {[
              { name: "Home", path: "/" },
              { name: "Features", path: "/features" },
              { name: "About", path: "/about" },
              { name: "Shop", path: "/shop" },
              { name: "Contact", path: "/contact" },
            ].map((item) => (
              <li key={item.name}>
                <Link
                  to={item.path}
                  className="font-semibold text-white hover:text-indigo-500 transition"
                >
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>

          <div className="hidden md:flex items-center gap-6">
            {/* Cart Icon */}
            <button
              onClick={() => setCartOpen(!cartOpen)}
              className="relative text-gray-300 hover:text-indigo-500"
            >
              <FaShoppingCart className="text-2xl" />
              {cartItems.length > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-xs px-1.5 rounded-full">
                  {cartItems.reduce((acc, item) => acc + item.quantity, 0)}
                </span>
              )}
            </button>

            {/* Auth buttons */}
            {user ? (
              <div className="flex items-center gap-2">
                {getProfileIcon()}
                <span className="font-semibold">{user.username}</span>
                <button
                  onClick={handleLogout}
                  className="bg-red-500 px-4 py-1 rounded hover:bg-red-600"
                >
                  Logout
                </button>
              </div>
            ) : (
              <>
                <button
                  onClick={() => setShowLogin(true)}
                  className="border border-indigo-500 px-4 py-1 rounded hover:bg-indigo-500 hover:text-white"
                >
                  Login
                </button>
                <button
                  onClick={() => setShowSignup(true)}
                  className="bg-indigo-600 px-4 py-1 rounded hover:bg-indigo-500"
                >
                  Sign Up
                </button>
              </>
            )}
          </div>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden text-indigo-400 text-2xl"
          >
            {menuOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </nav>

      {/* ✅ Alert */}
      {alert.show && (
        <div
          className={`fixed top-5 left-1/2 transform -translate-x-1/2 px-6 py-3 rounded-lg shadow-lg text-white font-semibold transition-all duration-500 ${
            alert.type === "success" ? "bg-green-500" : "bg-red-500"
          }`}
        >
          {alert.message}
        </div>
      )}
    </>
  );
};

export default Navbar;
