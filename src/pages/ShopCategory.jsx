import React from "react";
import "./ShopCategory.css";
import all_products from "../data/all_products";
import Item from "../components/Item/Item";

const ShopCategory = ({ category, cart, setCart }) => {
  return (
    <div className="shop-category">
      <div className="products">
        {all_products
          .filter((product) => product.category === category)
          .map((product) => (
            <Item
              key={product.id}
              product={product}
              cart={cart}
              setCart={setCart}
            />
          ))}
      </div>
    </div>
  );
};

export default ShopCategory;
