import React, { useState, useContext } from "react";
import { OrderContext } from "../context/OrderContext";
import { toast } from "react-toastify";
import { FaTimes } from "react-icons/fa";

const OrderForm = ({ itemName, price = 10, onClose }) => {
  const { addOrder, orders } = useContext(OrderContext);

  const [table, setTable] = useState("");
  const [quantity, setQuantity] = useState(1);

  const total = price * quantity;

  const increaseQty = () => setQuantity(prev => prev + 1);
  const decreaseQty = () => setQuantity(prev => (prev > 1 ? prev - 1 : 1));

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!table) {
      toast.warning("Please select a table ⚠");
      return;
    }

    addOrder({ name: itemName, table, quantity, total });
    toast.success(`Order for ${itemName} sent to kitchen 👨‍🍳`);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/60 flex justify-center items-center z-50 backdrop-blur-sm">
      <div className="bg-gray-900 w-11/12 sm:w-[420px] rounded-2xl shadow-2xl border border-gray-700 p-6 relative max-h-[90vh] overflow-y-auto">

        <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-red-400">
          <FaTimes size={20} />
        </button>

        <h2 className="text-3xl font-bold text-yellow-400 text-center mb-6">🍽 Order {itemName}</h2>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="text-gray-300 text-sm">Select Table</label>
            <select
              value={table}
              onChange={(e) => setTable(e.target.value)}
              required
              className="w-full mt-1 p-3 rounded-xl bg-gray-800 text-white border border-gray-600"
            >
              <option value="">Choose table</option>
              <option>Table 1</option>
              <option>Table 2</option>
              <option>Table 3</option>
              <option>Outdoor</option>
              <option>Take Away</option>
            </select>
          </div>

          <div>
            <label className="text-gray-300 text-sm">Quantity</label>
            <div className="flex items-center mt-2 gap-4">
              <button type="button" onClick={decreaseQty} className="bg-gray-700 px-4 py-2 rounded-lg">-</button>
              <span className="text-xl font-semibold">{quantity}</span>
              <button type="button" onClick={increaseQty} className="bg-gray-700 px-4 py-2 rounded-lg">+</button>
            </div>
          </div>

          <div className="bg-gray-800 p-3 rounded-xl text-center">
            <span className="text-gray-400">Total:</span>
            <span className="text-yellow-400 text-xl font-bold ml-2">${total}</span>
          </div>

          <div className="flex gap-4 pt-3">
            <button type="submit" className="flex-1 bg-yellow-400 text-gray-900 font-semibold py-3 rounded-xl hover:bg-yellow-500">
              Confirm Order
            </button>
            <button type="button" onClick={onClose} className="flex-1 bg-gray-700 text-white py-3 rounded-xl hover:bg-gray-600">
              Cancel
            </button>
          </div>
        </form>

        {orders.length > 0 && (
          <div className="mt-6 border-t border-gray-700 pt-4">
            <h3 className="text-lg font-semibold text-yellow-400 mb-2">🧾 Previous Orders</h3>
            {orders.map((order) => (
              <div key={order.id} className="flex justify-between items-center bg-gray-800 p-3 rounded mb-2">
                <div>
                  <p className="font-semibold">{order.name}</p>
                  <p className="text-sm text-gray-400">Table: {order.table} | x{order.quantity}</p>
                </div>
                <div className="text-right">
                  <p className="text-yellow-400 font-bold">${order.total}</p>
                  <p className="text-xs text-gray-400">{order.status}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default OrderForm;