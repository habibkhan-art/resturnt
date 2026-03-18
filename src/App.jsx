import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { OrderProvider } from "./context/OrderContext";

import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Menu from "./pages/Menu";
import Contact from "./pages/Contact";
import AdminDashboard from "./pages/AdminDashboard";

function App() {
  // ✅ Add search state
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <OrderProvider>
      <Router>
        <div className="flex flex-col min-h-screen bg-gray-900 text-white">

          {/* ✅ Pass setSearchQuery to Navbar */}
          <Navbar setSearchQuery={setSearchQuery} />

          <main className="flex-grow">
            <Routes>
              <Route path="/" element={<Home />} />
              
              {/* ✅ Pass searchQuery to Menu */}
              <Route path="/menu" element={<Menu searchQuery={searchQuery} />} />
              
              <Route path="/contact" element={<Contact />} />
              <Route path="/admin" element={<AdminDashboard />} />
            </Routes>
          </main>

          <Footer />

          {/* Toast Notifications */}
          <ToastContainer
            position="top-right"
            autoClose={2000}
            theme="dark"
          />
        </div>
      </Router>
    </OrderProvider>
  );
}

export default App;