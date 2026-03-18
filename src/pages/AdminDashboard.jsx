import React, { useContext } from "react";
import { OrderContext } from "../context/OrderContext";
import { motion } from "framer-motion";
const AdminDashboard = () => {
  const { orders, updateStatus } = useContext(OrderContext);

  return (
    <motion.div
    initial={{opacity:0,scale:0}}
    animate={{opacity:1,scale:1}}
    transition={{duration:1}}
    
    
    className="bg-gray-900 min-h-screen p-6 text-white">
      <h1 className="text-4xl font-bold text-yellow-400 mb-6 text-center">Admin Dashboard</h1>

      {orders.length > 0 ? (
        <div className="space-y-4">
          {orders.map((order) => (
            <div key={order.id} className="bg-gray-800 p-4 rounded-lg flex justify-between items-center">
              <div>
                <p className="font-semibold">{order.name}</p>
                <p className="text-sm text-gray-400">Table: {order.table} | x{order.quantity}</p>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-yellow-400 font-bold">${order.total}</span>
                <select
                  value={order.status}
                  onChange={(e) => updateStatus(order.id, e.target.value)}
                  className="bg-gray-700 text-white p-2 rounded"
                >
                  <option>Pending</option>
                  <option>Cooking</option>
                  <option>Ready</option>
                </select>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <p className="text-gray-300 text-center">No orders yet</p>
      )}
    </motion.div>
  );
};

export default AdminDashboard;