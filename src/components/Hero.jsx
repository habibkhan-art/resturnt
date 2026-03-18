import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const Hero = () => {
  return (
    <motion.section 
    initial={{opacity: 0, scale: 0}}
    whileInView={{opacity: 1, scale: 1}}
    transition={{duration: 2}}
    
    
    className="bg-gray-900 text-white p-10 md:p-20 flex flex-col md:flex-row items-center justify-between">
      {/* Text Content */}
      <div className="md:w-1/2 text-center md:text-left space-y-6">
        <h1 className=" animate-pulse text-4xl md:text-6xl font-bold leading-tight text-yellow-400">
          Welcome to MyRestaurant
        </h1>
        <p className="text-gray-300 text-lg md:text-xl">
          Experience the finest dining with dishes made from the freshest ingredients.  
          Delicious food delivered fast & fresh, right to your table or doorstep.
        </p>
        <Link
          to="/menu"
          className=" animate-pulse inline-block bg-yellow-400 text-gray-900 px-8 py-3 font-bold rounded-lg shadow-lg hover:bg-yellow-500 transition-colors"
        >
          Order Now
        </Link>
      </div>

      {/* Hero Image */}
      <div className="md:w-1/2 mt-8 md:mt-0 flex justify-center">
        <img
          src="https://images.unsplash.com/photo-1600891964599-f61ba0e24092"
          alt="Delicious food"
          className="rounded-xl shadow-2xl w-full max-w-md object-cover transform hover:scale-105 transition-transform duration-300"
        />
      </div>
    </motion.section>
  );
};

export default Hero;