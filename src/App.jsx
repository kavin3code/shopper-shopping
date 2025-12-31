import React, { useState } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar/Navbar";
import Footer from "./components/Footer";
import Shop from "./pages/Shop";
import ShopCategory from "./pages/ShopCategory";
import Login from "./pages/LoginSign";
import Cart from "./pages/Cart";
import ProtectedRoute from "./components/ProtectedRoute";

const App = () => {
  const isLoggedIn = localStorage.getItem("isLoggedIn") === "true";

  // ✅ CART STATE
  const [cart, setCart] = useState([]);

  return (
    <BrowserRouter>
      {isLoggedIn && <Navbar cart={cart} />}

      <Routes>
        <Route path="/login" element={<Login />} />

        <Route
          path="/"
          element={
            <ProtectedRoute>
              <Shop />
            </ProtectedRoute>
          }
        />

        <Route
          path="/men"
          element={
            <ProtectedRoute>
              <ShopCategory category="men" cart={cart} setCart={setCart} />
            </ProtectedRoute>
          }
        />

        <Route
          path="/women"
          element={
            <ProtectedRoute>
              <ShopCategory category="women" cart={cart} setCart={setCart} />
            </ProtectedRoute>
          }
        />

        <Route
          path="/kid"
          element={
            <ProtectedRoute>
              <ShopCategory category="kid" cart={cart} setCart={setCart} />
            </ProtectedRoute>
          }
        />

        <Route
          path="/cart"
          element={
            <ProtectedRoute>
              <Cart cart={cart} setCart={setCart} />
            </ProtectedRoute>
          }
        />

        <Route path="*" element={<Navigate to="/login" />} />
      </Routes>

      {/* FOOTER */}
      {isLoggedIn && <Footer />}
    </BrowserRouter>
  );
};

export default App;
