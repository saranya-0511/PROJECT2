import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "./Login";
import Welcome from "./Welcome";
import Women from "./Women";
import Men from "./Men";
import Kids from "./Kids";
import Cart from "./Cart";
import { CartProvider } from "./CartContext";   // ✅ import

export default function App() {
  return (
    <CartProvider>   {/* ✅ wrap entire app */}
      <Router>
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/welcome" element={<Welcome />} />
          <Route path="/women" element={<Women />} />
          <Route path="/men" element={<Men />} />
          <Route path="/kids" element={<Kids />} />
          <Route path="/cart" element={<Cart />} />
        </Routes>
      </Router>
    </CartProvider>
  );
}
