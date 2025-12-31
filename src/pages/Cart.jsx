import React from "react";
import "./Cart.css";

const Cart = ({ cart, setCart }) => {

  // ➕ Increase quantity
  const increaseQty = (id) => {
    setCart(
      cart.map(item =>
        item.id === id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    );
  };

  // ➖ Decrease quantity
  const decreaseQty = (id) => {
    setCart(
      cart
        .map(item =>
          item.id === id
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter(item => item.quantity > 0)
    );
  };

  // ❌ Remove item
  const removeFromCart = (id) => {
    setCart(cart.filter(item => item.id !== id));
  };

  // 💰 Total cart amount
  const totalAmount = cart.reduce(
    (total, item) => total + item.new_price * item.quantity,
    0
  );

  return (
    <div className="cart-container">
      <h2 className="cart-title">My Cart</h2>

      {cart.length === 0 && (
        <p className="cart-empty">Your cart is empty</p>
      )}

      {cart.map(item => (
        <div className="cart-item" key={item.id}>

          {/* PRODUCT IMAGE */}
          <img src={item.image} alt={item.name} />

          {/* PRODUCT DETAILS */}
          <div className="cart-details">
            <h4>{item.name}</h4>
            <p>Price: ₹{item.new_price}</p>

            {/* QUANTITY */}
            <div className="cart-qty">
              <button onClick={() => decreaseQty(item.id)}>-</button>
              <span>{item.quantity}</span>
              <button onClick={() => increaseQty(item.id)}>+</button>
            </div>

            <p className="cart-item-total">
              Total: ₹{item.new_price * item.quantity}
            </p>

            <button
              className="remove-btn"
              onClick={() => removeFromCart(item.id)}
            >
              Remove
            </button>
          </div>
        </div>
      ))}

      {cart.length > 0 && (
        <div className="cart-summary">
          <h3>Total Amount: ₹{totalAmount}</h3>
        </div>
      )}
    </div>
  );
};

export default Cart;
