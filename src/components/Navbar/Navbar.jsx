import React from "react";
import "./Navbar.css";
import logo from "../Assets/logo.png";
import cart_icon from "../Assets/cart_icon.png";
import { NavLink, useNavigate } from "react-router-dom";

const Navbar = ({ cart }) => {
  const navigate = useNavigate();

  const isLoggedIn = localStorage.getItem("isLoggedIn") === "true";

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    navigate("/login", { replace: true });
  };

  // 🧮 TOTAL CART COUNT
  const cartCount = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  return (
    <div className="navbar">

      <div className="nav-logo">
        <img src={logo} alt="logo" />
        <p>SHOPPER</p>
      </div>

      <ul className="nav-menu">
        <li>
          <NavLink to="/" end>Shop</NavLink>
        </li>
        <li>
          <NavLink to="/men">Mens</NavLink>
        </li>
        <li>
          <NavLink to="/women">Women</NavLink>
        </li>
        <li>
          <NavLink to="/kid">Kids</NavLink>
        </li>
      </ul>

      <div className="navlogin-cart">
        {!isLoggedIn ? (
          <NavLink to="/login">
            <button>Login</button>
          </NavLink>
        ) : (
          <button onClick={handleLogout}>Logout</button>
        )}

        <NavLink to="/cart" className="cart-icon">
          <img src={cart_icon} alt="cart" />
          {cartCount > 0 && (
            <div className="navcount">{cartCount}</div>
          )}
        </NavLink>
      </div>

    </div>
  );
};

export default Navbar;
