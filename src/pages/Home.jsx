import React, { useState } from "react";
import Hero from "../components/Hero";
import { motion } from "framer-motion";
import OrderForm from "../components/OrderForm";
import strek from "../assets/streek.jpg";
import clas from "../assets/clasic.jpg";
import truf from "../assets/truffie.jpg";



const featuredDishes = [
  {
    id: 1,
    name: "Wagyu Steak",
    price: 50,
    image: strek,
  },
  {
    id: 2,
    name: "Lobster Thermidor",
    price: 45,
    image: clas,
  },
  {
    id: 3,
    name: "Truffle Risotto",
    price: 25,
    image: truf,
  },
];

const Home = () => {
  const [selectedItem, setSelectedItem] = useState(null);

  return (
    <div className="bg-gray-900 text-white min-h-screen">
      <Hero />

      {/* About Us Section */}
      <motion.section
        initial={{ opacity: 0, y:500 }}
        whileInView={{ opacity: 1, y:0 }}
        transition={{ duration: 2 }}
        className="p-6 max-w-7xl mx-auto"
      >
        <h2 className="text-4xl font-bold mb-4 text-yellow-400">About Us</h2>
        <motion.p
        initial={{opacity:0,scale:0}}
        animate={{opacity:1,scale:1}}
        transition={{duration:2}}
        
        className="text-gray-300 mb-8 text-lg">
          Welcome to <span className="font-semibold text-yellow-400">MyRestaurant</span>!  
          We serve exquisite dishes crafted from premium ingredients to give you an unforgettable dining experience.
        </motion.p>

        {/* Featured Dishes */}
        <h2 className="text-4xl font-bold mb-6 text-yellow-400">Featured Dishes</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {featuredDishes.map((item) => (
            <div
              key={item.id}
              className="bg-gray-800 rounded-xl shadow-lg overflow-hidden transform hover:scale-105 transition duration-300 hover:shadow-2xl flex flex-col"
            >
              <img
                src={item.image}
                alt={item.name}
                className="w-full h-48 object-cover"
              />
              <div className="p-5 flex flex-col justify-between flex-grow">
                <div>
                  <h3 className="font-bold text-xl text-yellow-400 mb-2">{item.name}</h3>
                  <p className="text-gray-200 mb-3">Freshly prepared & delicious!</p>
                </div>
                <div className="flex justify-between items-center mt-auto">
                  <span className="text-yellow-400 font-semibold text-lg">${item.price}</span>
                  <button
                    onClick={() => setSelectedItem(item)}
                    className="bg-yellow-400 text-gray-900 px-4 py-2 rounded-lg font-semibold hover:bg-yellow-500 transition shadow-md"
                  >
                    Order
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </motion.section>

      {/* Order Form Modal */}
      {selectedItem && (
        <OrderForm
          itemName={selectedItem.name}
          price={selectedItem.price}
          onClose={() => setSelectedItem(null)}
        />
      )}
    </div>
  );
};

export default Home;