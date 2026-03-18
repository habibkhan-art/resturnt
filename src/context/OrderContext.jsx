import React, { createContext, useState } from "react";

export const OrderContext = createContext();

export const OrderProvider = ({ children }) => {
  const [orders, setOrders] = useState([]);

  const addOrder = (order) => {
    setOrders((prev) => [
      ...prev,
      { ...order, id: Date.now(), status: "Pending" }
    ]);
  };

  const updateStatus = (id, status) => {
    setOrders((prev) =>
      prev.map((o) => (o.id === id ? { ...o, status } : o))
    );
  };

  const orderCount = orders.length;

  return (
    <OrderContext.Provider value={{ orders, addOrder, updateStatus, orderCount }}>
      {children}
    </OrderContext.Provider>
  );
};