import React, { useState } from "react";
import { motion, scale } from "framer-motion";
import OrderForm from "./OrderForm";

const MenuCard = ({ name, price, image }) => {
  const [showForm, setShowForm] = useState(false);

  return (
    <>
      <motion.div

  
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 3 }}
        whileHover={{ scale: 1.05, y: -10 }}
        className="bg-gray-800 text-white rounded-2xl shadow-lg overflow-hidden border border-gray-700 flex flex-col"
      >
        <div className="relative">
          <motion.img
            src={image}
            alt={name}
            className="w-full h-56 object-cover"
            whileHover={{ scale: 1.1 }}
            transition={{ duration: 0.4 }}
          />

          <span className="absolute top-3 right-3 bg-yellow-400 text-gray-900 font-bold px-3 py-1 rounded-full shadow-md">
            ${price}
          </span>
        </div>

        <div className="p-5 flex flex-col flex-1 justify-between">
          <h3 className="font-extrabold text-2xl text-yellow-400 mb-2">
            {name}
          </h3>

          <p className="text-gray-300 mb-4 text-sm sm:text-base">
            Delicious food freshly prepared!
          </p>

          <motion.button
            onClick={() => setShowForm(true)}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="w-full bg-yellow-400 text-gray-900 font-semibold px-4 py-2 rounded-2xl shadow-lg hover:bg-yellow-500 hover:shadow-xl transition duration-300"
          >
            Order Now
          </motion.button>
        </div>
      </motion.div>

      {showForm && (
        <OrderForm itemName={name} onClose={() => setShowForm(false)} />
      )}
    </>
  );
};

export default MenuCard;