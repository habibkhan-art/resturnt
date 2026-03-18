import React, { useState, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { GiKnifeFork } from "react-icons/gi";
import { OrderContext } from "../context/OrderContext";
import { motion } from "framer-motion";

const Navbar = ({ setSearchQuery }) => {
  const [query, setQuery] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();

  const { orderCount } = useContext(OrderContext);

  const handleSearch = (e) => {
    e.preventDefault();
    setSearchQuery(query);
    navigate("/menu");
    setIsOpen(false);
  };

  return (
    <motion.nav
    initial={{opacity:0,scale:0}}
    animate={{opacity:1,scale:1}}
    transition={{duration:0.5}}
    
    
    className="bg-gray-900 text-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">

          <Link to="/" className="flex items-center space-x-2">
            <GiKnifeFork className="text-3xl text-yellow-400" />
            <span className="font-bold text-xl">MyRestaurant</span>
          </Link>

          <div className="hidden md:flex items-center space-x-6">
            <Link to="/" className="hover:text-yellow-400 transition-colors hover:underline">Home</Link>
            <Link to="/menu" className="hover:text-yellow-400 transition-colors hover:underline">Menu</Link>
            <Link to="/contact" className="hover:text-yellow-400 transition-colors hover:underline">Contact</Link>
            <Link to="/admin" className="hover:text-yellow-400 transition-colors hover:underline">Admin</Link>

            <div className="bg-yellow-400 text-gray-900 px-3 py-1 rounded-lg font-semibold">
              🛒 {orderCount}
            </div>

            <form onSubmit={handleSearch} className="flex items-center">
              <input
                type="text"
                placeholder="Search food..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="rounded-l-md p-2 px-3 w-60 bg-gray-800 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-yellow-400 shadow"
              />
              <button
                type="submit"
                className="bg-yellow-400 text-gray-900 px-4 py-2 rounded-r-md font-semibold hover:bg-yellow-500 transition-colors shadow"
              >
                Search
              </button>
            </form>
          </div>

          <div className="md:hidden flex items-center">
            <button onClick={() => setIsOpen(!isOpen)} className="text-white focus:outline-none">
              {isOpen ? (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"/>
                </svg>
              ) : (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"/>
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden bg-gray-900 px-2 pt-2 pb-4 space-y-1">
          <Link to="/" onClick={() => setIsOpen(false)} className="block px-3 py-2 rounded hover:bg-gray-800">Home</Link>
          <Link to="/menu" onClick={() => setIsOpen(false)} className="block px-3 py-2 rounded hover:bg-gray-800">Menu</Link>
          <Link to="/contact" onClick={() => setIsOpen(false)} className="block px-3 py-2 rounded hover:bg-gray-800">Contact</Link>
          <Link to="/admin" onClick={() => setIsOpen(false)} className="block px-3 py-2 rounded hover:bg-gray-800">Admin</Link>

          <div className="px-3 py-2 text-yellow-400 font-semibold">
            🛒 Orders: {orderCount}
          </div>

          <form onSubmit={handleSearch} className="mt-2 flex">
            <input
              type="text"
              placeholder="Search food..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="flex-1 rounded-l-md p-2 px-3 bg-gray-800 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-yellow-400 shadow"
            />
            <button
              type="submit"
              className="bg-yellow-400 text-gray-900 px-4 py-2 rounded-r-md font-semibold hover:bg-yellow-500 transition-colors shadow"
            >
              Search
            </button>
          </form>
        </div>
      )}
    </motion.nav>
  );
};

export default Navbar;