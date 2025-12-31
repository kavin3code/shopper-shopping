import React from 'react'
import { useParams } from 'react-router-dom'
import all_products from '../data/all_products'
import './Product.css'

const Product = () => {

  // 1️⃣ Get productId from URL
  const { productId } = useParams()

  // 2️⃣ Find product using ID
  const product = all_products.find(
    (item) => item.id === Number(productId)
  )

  // 3️⃣ Safety check
  if (!product) {
    return <h2>Product not found</h2>
  }

  return (
    <div className="product-page">

      <div className="product-left">
        <img src={product.image} alt={product.name} />
      </div>

      <div className="product-right">
        <h1>{product.name}</h1>
        <p className="product-price">₹{product.price}</p>
        <p className="product-description">
          This is a premium quality product with best materials and comfort.
        </p>

        <button className="add-to-cart-btn">
          Add to Cart
        </button>
      </div>

    </div>
  )
}

export default Product
