import React, { useState } from "react";
import { FaFacebookF, FaWhatsapp, FaInstagram, FaSearch } from "react-icons/fa";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const Footer = () => {
  const [query, setQuery] = useState("");
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    const lower = query.toLowerCase().trim();

    if (lower === "home") {
      navigate("/");
      toast.success("Navigating to Home ✅");
    } else if (lower === "contact") {
      navigate("/contact");
      toast.success("Navigating to Contact ✅");
    } else if (lower === "menu") {
      navigate("/menu");
      toast.success("Navigating to Menu ✅");
    } else if (lower === "admin") {
      navigate("/admin");
      toast.success("Navigating to Admin ✅");
    } else {
      toast.error("Page not found! Try: home, menu, contact, admin ❌");
    }

    setQuery("");
  };

  return (
    <motion.footer
      initial={{ opacity: 0, y:500 }}
      whileInView={{ opacity:1, y:0 }}
      transition={{ duration: 0.5 }}
      className="bg-gray-900 text-gray-300 pt-12 pb-6"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-8">

        {/* About Section */}
        <div>
          <h2 className="text-2xl font-bold text-yellow-400 mb-3">MyRestaurant</h2>
          <p className="text-gray-400">
            We serve delicious meals made with fresh ingredients. Enjoy fast delivery and a memorable dining experience at home or in our restaurant.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-xl font-semibold text-yellow-400 mb-3">Quick Links</h3>
          <ul className="space-y-2">
            <li><Link to="/" className="hover:text-yellow-400 transition-colors">Home</Link></li>
            <li><Link to="/menu" className="hover:text-yellow-400 transition-colors">Menu</Link></li>
            <li><Link to="/contact" className="hover:text-yellow-400 transition-colors">Contact</Link></li>
            <li><Link to="/admin" className="hover:text-yellow-400 transition-colors">Admin</Link></li>
          </ul>
        </div>

        {/* Contact & Social */}
        <div>
          <h3 className="text-xl font-semibold text-yellow-400 mb-3">Contact Us</h3>
          <p className="text-gray-400 mb-4">Phone: +92 3447084936</p>
          <p className="text-gray-400 mb-4">Email: hk7512809@gmail.com</p>
          <div className="flex space-x-3">
            <a href="https://www.facebook.com/" target="_blank" rel="noopener noreferrer" className="bg-gray-800 p-3 rounded-full hover:bg-yellow-400 hover:text-gray-900 transition-colors">
              <FaFacebookF size={20} />
            </a>
            <a href="https://wa.me/1234567890" target="_blank" rel="noopener noreferrer" className="bg-gray-800 p-3 rounded-full hover:bg-green-500 hover:text-white transition-colors">
              <FaWhatsapp size={20} />
            </a>
            <a href="https://www.instagram.com/" target="_blank" rel="noopener noreferrer" className="bg-gray-800 p-3 rounded-full hover:bg-pink-500 hover:text-white transition-colors">
              <FaInstagram size={20} />
            </a>
          </div>
        </div>

        {/* Navigation Search Box */}
        <div>
          <h3 className="text-xl font-semibold text-yellow-400 mb-3">Go To Page</h3>
          <form onSubmit={handleSearch} className="flex">
            <input
              type="text"
              placeholder="Type: home, menu, contact..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="flex-1 p-2 rounded-l-md text-white bg-gray-800 focus:outline-none focus:ring-2 focus:ring-yellow-400 shadow"
            />
            <button
              type="submit"
              className="bg-yellow-400 text-gray-900 px-4 py-2 rounded-r-md font-semibold hover:bg-yellow-500 transition-colors shadow flex items-center"
            >
              <FaSearch className="mr-2" /> Go
            </button>
          </form>
        </div>
      </div>

      {/* Divider */}
      <div className="border-t border-gray-700 mt-8"></div>

      {/* Copyright */}
      <div className="mt-6 text-center text-gray-500 text-sm">
        &copy; {new Date().getFullYear()} MyRestaurant. All rights reserved.
      </div>
    </motion.footer>
  );
};

export default Footer;