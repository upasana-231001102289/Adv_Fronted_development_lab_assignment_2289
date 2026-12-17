
import React from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";

import { addToCart } from "../features/cart/cartSlice";

function ProductCard({ product }) {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  return (
    <div className="product-card">
      <img
        src={product.image}
        alt={product.title}
        className="product-image"
      />

      <h3>{product.title}</h3>

      <p className="category">
        {product.category}
      </p>

      <p className="rating">
        ⭐ {product.rating.rate} ({product.rating.count})
      </p>

      <h3 className="price">
        ${product.price.toFixed(2)}
      </h3>

      <button
        className="details-btn"
        onClick={() => navigate(`/product/${product.id}`)}
      >
        View Details
      </button>

      <button
        className="add-btn"
        onClick={() => dispatch(addToCart(product))}
      >
        Add to Cart
      </button>
    </div>
  );
}

export default ProductCard;
