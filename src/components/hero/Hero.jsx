import React from "react";
import "./Hero.css";
import arrow_icon from "../Assets/arrow.png";
import HeroCarousel from "../HeroCarousel";

// product images
import product_1 from "../Assets/product_1.png"; // Men's Shirt
import product_2 from "../Assets/product_2.png"; // Women's Dress
import product_4 from "../Assets/product_4.png"; // Girls Dress
import product_5 from "../Assets/product_5.png"; // Headphones

const Hero = () => {

  const products = [
    {
      id: 1,
      name: "Men's Casual Shirt",
      price: 999,
      image: product_1,
    },
    {
      id: 2,
      name: "Women's Summer Dress",
      price: 1499,
      image: product_2,
    },
    {
      id: 3,
      name: "Girls Party Dress",
      price: 1299,
      image: product_4,
    },
    {
      id: 4,
      name: "Wireless Headphones",
      price: 2499,
      image: product_5,
    },
  ];

  return (
    <>
      {/* HERO SECTION */}
      <section className="hero">
        <div className="hero-left">
          <span className="hero-badge">NEW ARRIVALS</span>

          <h1 className="hero-title">
            Discover the <br /> Latest Collections
          </h1>

          <p className="hero-description">
            Shop trending styles curated for everyone.
            Fresh looks, premium quality, unbeatable prices.
          </p>

          <button className="hero-btn">
            Shop Now
            <img src={arrow_icon} alt="arrow" />
          </button>
        </div>

        <div className="hero-right">
          <HeroCarousel />
        </div>
      </section>

      {/* CATEGORY SECTION */}
      <section className="categories">
        <h2>Shop by Category</h2>

        <div className="category-grid">
          <div className="category-card">Men</div>
          <div className="category-card">Women</div>
          <div className="category-card">Kids</div>
          <div className="category-card">Accessories</div>
        </div>
      </section>

      {/* FEATURED PRODUCTS */}
      <section className="featured">
        <h2>Featured Products</h2>

        <div className="product-grid">
          {products.map((product) => (
            <div key={product.id} className="product-card">
              <div className="product-img">
                <img src={product.image} alt={product.name} />
              </div>
              <h4>{product.name}</h4>
              <p>₹{product.price}</p>
              <button>Add to Cart</button>
            </div>
          ))}
        </div>
      </section>

      {/* BENEFITS */}
      <section className="benefits">
        <div className="benefit-card">🚚 Free Shipping</div>
        <div className="benefit-card">💳 Secure Payment</div>
        <div className="benefit-card">🔥 Trending Styles</div>
        <div className="benefit-card">📞 24/7 Support</div>
      </section>
    </>
  );
};

export default Hero;
