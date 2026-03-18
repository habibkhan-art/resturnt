// src/components/MenuCard.jsx
import React from "react";

const MenuCard = ({ item }) => {
  return (
    <div className="bg-gray-800 rounded-xl shadow-lg overflow-hidden transform hover:scale-105 transition duration-300 hover:shadow-2xl">
      <img
        src={item.image}
        alt={item.name}
        className="w-full h-48 object-cover"
      />
      <div className="p-5 flex flex-col justify-between h-full">
        <h3 className="font-bold text-xl text-yellow-400 mb-2">{item.name}</h3>
        <p className="text-gray-200 mb-3">Delicious food made fresh!</p>
        <div className="flex justify-between items-center">
          <span className="text-yellow-400 font-semibold text-lg">${item.price}</span>
          <button className="bg-yellow-400 text-gray-900 px-4 py-2 rounded-lg font-semibold hover:bg-yellow-500 transition shadow-md">
            Order
          </button>
        </div>
      </div>
    </div>
  );
};

export default MenuCard;