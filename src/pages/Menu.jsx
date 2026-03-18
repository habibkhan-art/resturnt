// src/pages/Menu.jsx
import React from "react";
import MenuItems from "../data/MenuItems";
import MenuCard from "../components/MenuCard";

const Menu = ({ searchQuery }) => {
  const query = searchQuery || "";
  const filteredItems = MenuItems.filter(
    (item) =>
      item.name &&
      item.name.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="bg-gray-900 min-h-screen p-6">
      <h1 className="text-4xl font-bold text-yellow-400 mb-6 text-center">
        Our Menu
      </h1>

      {filteredItems.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filteredItems.map((item, index) => (
            <MenuCard key={index} {...item} />
          ))}
        </div>
      ) : (
        <p className="text-gray-200 text-center mt-10 text-lg">
          No items found
        </p>
      )}
    </div>
  );
};

export default Menu;