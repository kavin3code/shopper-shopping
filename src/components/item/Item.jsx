import React from "react";
import "./Item.css";

const Item = ({ product, cart, setCart }) => {

  // ✅ ADD TO CART LOGIC
  const addToCart = () => {
    const found = cart.find(item => item.id === product.id);

    if (found) {
      setCart(
        cart.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      );
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
    }
  };

  return (
    <div className="product-card">
      <div className="product-img">
        <img src={product.image} alt={product.name} />
      </div>

      <div className="product-info">
        <h3 className="product-name">{product.name}</h3>

        <p className="product-desc">
          Premium quality product with modern design and comfort.
        </p>

        <div className="product-prices">
          <span className="new-price">₹{product.new_price}</span>
          <span className="old-price">₹{product.old_price}</span>
        </div>

        <button className="add-cart-btn" onClick={addToCart}>
          Add to Cart
        </button>
      </div>
    </div>
  );
};

export default Item;
